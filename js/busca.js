/* Busca das provas pelo nome da matéria, pelo título e pelo texto do resumo. */
(function () {
    'use strict';

    var FILES = [
        'arte', 'biologia', 'filosofia', 'fisica', 'geografia', 'historia',
        'ingles', 'literatura', 'matematica', 'portugues', 'quimica', 'redacao'
    ];

    var VIEWS = [
        'inicio', 'horarios', 'provas', 'atividades', 'avisos',
        'calendario', 'biblioteca', 'frequencia', 'financeiro'
    ];

    var index = {};
    var ready = false;

    function siteBase() {
        var path = window.location.pathname.replace(/\/index\.html$/i, '');
        var parts = path.split('/').filter(Boolean);
        if (parts.length && VIEWS.indexOf(parts[0]) === -1 && parts[0] !== 'content') {
            return '/' + parts[0] + '/';
        }
        return '/';
    }

    function norm(value) {
        return String(value || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
    }

    function esc(value) {
        return String(value).replace(/[&<>]/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch];
        });
    }

    function slugOf(prova) {
        var tokens = norm(prova.dataset.subject || '').split(/\s+/).filter(Boolean);
        if (tokens.indexOf('arte') !== -1 || tokens.indexOf('artes') !== -1) return 'arte';
        for (var i = 0; i < tokens.length; i++) {
            if (FILES.indexOf(tokens[i]) !== -1) return tokens[i];
        }
        return '';
    }

    function plain(html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var titleEl = doc.querySelector('h1');
        var root = doc.querySelector('.resumo-content') || doc.body;
        root.querySelectorAll('script, style').forEach(function (node) {
            node.remove();
        });
        return {
            title: titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : '',
            text: root.textContent.replace(/\s+/g, ' ').trim()
        };
    }

    function loadIndex() {
        var base = siteBase();
        return Promise.all(FILES.map(function (slug) {
            return fetch(base + 'content/' + slug + '.html')
                .then(function (res) {
                    if (!res.ok) return null;
                    return res.text();
                })
                .then(function (html) {
                    if (!html) return;
                    var parsed = plain(html);
                    index[slug] = {
                        title: parsed.title,
                        text: parsed.text,
                        titleNorm: norm(parsed.title),
                        textNorm: norm(parsed.text)
                    };
                })
                .catch(function () { return null; });
        })).then(function () {
            ready = true;
            document.dispatchEvent(new CustomEvent('galileu:busca-ready'));
        });
    }

    function tokensOf(term) {
        return norm(term).split(/\s+/).filter(Boolean);
    }

    function hayOf(prova) {
        var name = prova.querySelector('.prova__name');
        return norm((prova.dataset.subject || '') + ' ' + (name ? name.textContent : ''));
    }

    function locate(source, sourceNorm, token) {
        var at = sourceNorm.indexOf(token);
        if (at < 0) return null;
        var plainAt = 0;
        var normAt = 0;
        while (plainAt < source.length && normAt < at) {
            var piece = norm(source.charAt(plainAt));
            normAt += piece.length;
            plainAt += 1;
        }
        var endPlain = plainAt;
        var endNorm = normAt;
        while (endPlain < source.length && endNorm < at + token.length) {
            var next = norm(source.charAt(endPlain));
            endNorm += next.length;
            endPlain += 1;
        }
        return { start: plainAt, end: endPlain };
    }

    function snippetFor(entry, token) {
        if (!entry) return '';
        var spot = locate(entry.title, entry.titleNorm, token) || locate(entry.text, entry.textNorm, token);
        var source = entry.titleNorm.indexOf(token) !== -1 ? entry.title : entry.text;
        if (entry.titleNorm.indexOf(token) === -1 && entry.textNorm.indexOf(token) === -1) return '';
        if (!spot) return '';
        var from = Math.max(0, spot.start - 42);
        var to = Math.min(source.length, spot.end + 42);
        var chunk = source.slice(from, to).trim();
        var local = locate(chunk, norm(chunk), token);
        if (!local) return esc(chunk);
        var html = esc(chunk.slice(0, local.start)) +
            '<mark>' + esc(chunk.slice(local.start, local.end)) + '</mark>' +
            esc(chunk.slice(local.end));
        return (from > 0 ? '…' : '') + html + (to < source.length ? '…' : '');
    }

    function match(prova, term) {
        var tokens = tokensOf(term);
        if (!tokens.length) return { ok: true, snippet: '' };

        var card = hayOf(prova);
        var entry = index[slugOf(prova)];
        var blob = card;
        if (entry) blob += ' ' + entry.titleNorm + ' ' + entry.textNorm;

        var ok = tokens.every(function (token) {
            return blob.indexOf(token) !== -1;
        });
        if (!ok) return { ok: false, snippet: '' };

        var contentToken = tokens.find(function (token) {
            return card.indexOf(token) === -1 && entry &&
                (entry.titleNorm.indexOf(token) !== -1 || entry.textNorm.indexOf(token) !== -1);
        });
        if (!contentToken && entry) {
            contentToken = tokens.find(function (token) {
                return entry.titleNorm.indexOf(token) !== -1 || entry.textNorm.indexOf(token) !== -1;
            });
        }
        return {
            ok: true,
            snippet: contentToken ? snippetFor(entry, contentToken) : ''
        };
    }

    function showHit(prova, snippet) {
        var hit = prova.querySelector(':scope > .prova__hit');
        if (!snippet) {
            if (hit) hit.remove();
            return;
        }
        if (!hit) {
            hit = document.createElement('p');
            hit.className = 'prova__hit';
            prova.appendChild(hit);
        }
        hit.innerHTML = snippet;
    }

    window.GalileuBusca = {
        match: match,
        showHit: showHit,
        ready: function () { return ready; }
    };

    loadIndex();
})();
