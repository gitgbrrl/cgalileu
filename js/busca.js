/* Busca do início: páginas do site, provas, resumos e demais conteúdos. */
(function () {
    'use strict';

    var FILES = [
        'arte', 'biologia', 'filosofia', 'fisica', 'geografia', 'historia',
        'ingles', 'literatura', 'matematica', 'portugues', 'quimica', 'redacao'
    ];

    var SUBJECTS = {
        arte: 'Arte',
        biologia: 'Biologia',
        filosofia: 'Filosofia',
        fisica: 'Física',
        geografia: 'Geografia',
        historia: 'História',
        ingles: 'Inglês',
        literatura: 'Literatura',
        matematica: 'Matemática',
        portugues: 'Português',
        quimica: 'Química',
        redacao: 'Redação'
    };

    var VIEWS = [
        'inicio', 'horarios', 'provas', 'atividades', 'apostila', 'avisos',
        'calendario', 'biblioteca', 'frequencia', 'financeiro'
    ];

    var PAGES = [
        { kind: 'Página', title: 'Início', text: 'home página inicial estudante', view: 'inicio' },
        { kind: 'Página', title: 'Horários', text: 'grade de aulas da semana horário', view: 'horarios' },
        { kind: 'Página', title: 'Provas', text: 'provas resumos trimestre avaliação', view: 'provas' },
        { kind: 'Página', title: 'Atividades', text: 'deveres listas tarefas atividades', view: 'atividades' },
        { kind: 'Página', title: 'Apostila', text: 'apostila bernoulli resumo marca texto anotações matéria', view: 'apostila' },
        { kind: 'Página', title: 'Avisos', text: 'comunicados recados avisos da escola', view: 'avisos' },
        { kind: 'Página', title: 'Calendário', text: 'datas eventos feriados férias', view: 'calendario' },
        { kind: 'Página', title: 'Biblioteca', text: 'livros pdf leitura biblioteca', view: 'biblioteca' },
        { kind: 'Página', title: 'Frequência', text: 'presença faltas aulas frequência', view: 'frequencia' },
        { kind: 'Página', title: 'Financeiro', text: 'mensalidade pagamento boleto vencimento', view: 'financeiro' },
        { kind: 'Página', title: 'Dicionário', text: 'palavras significado vocabulário', util: 'dict' },
        { kind: 'Página', title: 'Notas', text: 'calculadora de notas média boletim', util: 'notas' },
        { kind: 'Página', title: 'Dicas de estudo', text: 'como estudar método revisão organização', dicas: 'dicas-tempo' },
        { kind: 'Página', title: 'Suporte', text: 'ajuda contato problema suporte', suporte: true },
        { kind: 'Página', title: 'Galileu AI', text: 'assistente chat inteligência artificial', chat: true }
    ];

    var summaries = {};
    var form = document.getElementById('siteSearch');
    var input = document.getElementById('siteSearchInput');
    var panel = document.getElementById('siteSearchPanel');
    var results = [];
    var active = -1;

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
        return String(value == null ? '' : value).replace(/[&<>]/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch];
        });
    }

    function tokensOf(term) {
        return norm(term).split(/\s+/).filter(function (token) { return token.length > 1; });
    }

    function plain(html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var titleEl = doc.querySelector('h1');
        var root = doc.querySelector('.resumo-content') || doc.body;
        root.querySelectorAll('script, style, .resumo-quiz, #discursivas').forEach(function (node) {
            node.remove();
        });
        return {
            title: titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim() : '',
            text: root.textContent.replace(/\s+/g, ' ').trim()
        };
    }

    var summariesState = 'idle';

    function loadSummaries() {
        if (summariesState !== 'idle') return;
        summariesState = 'loading';
        var base = siteBase();
        Promise.all(FILES.map(function (slug) {
            return fetch(base + 'content/' + slug + '.html')
                .then(function (res) { return res.ok ? res.text() : null; })
                .then(function (html) {
                    if (!html) return;
                    var parsed = plain(html);
                    summaries[slug] = {
                        title: parsed.title,
                        text: parsed.text,
                        titleNorm: norm(parsed.title),
                        textNorm: norm(parsed.text)
                    };
                })
                .catch(function () { return null; });
        })).then(function () {
            summariesState = 'ready';
            if (input && input.value.trim()) showResults(input.value);
        });
    }

    function locate(source, sourceNorm, token) {
        var at = sourceNorm.indexOf(token);
        if (at < 0) return null;
        var plainAt = 0;
        var normAt = 0;
        while (plainAt < source.length && normAt < at) {
            normAt += norm(source.charAt(plainAt)).length;
            plainAt += 1;
        }
        var endPlain = plainAt;
        var endNorm = normAt;
        while (endPlain < source.length && endNorm < at + token.length) {
            endNorm += norm(source.charAt(endPlain)).length;
            endPlain += 1;
        }
        return { start: plainAt, end: endPlain };
    }

    function snippet(source, token) {
        if (!source || !token) return '';
        var sourceNorm = norm(source);
        var spot = locate(source, sourceNorm, token);
        if (!spot) return '';
        var from = Math.max(0, spot.start - 46);
        if (from > 0) {
            var word = source.indexOf(' ', from);
            if (word !== -1 && word < spot.start) from = word + 1;
        }
        var to = Math.min(source.length, spot.end + 58);
        if (to < source.length) {
            var endWord = source.lastIndexOf(' ', to);
            if (endWord > spot.end) to = endWord;
        }
        var chunk = source.slice(from, to).replace(/\s+/g, ' ').trim();
        var local = locate(chunk, norm(chunk), token);
        var html = local
            ? esc(chunk.slice(0, local.start)) + '<mark>' + esc(chunk.slice(local.start, local.end)) + '</mark>' + esc(chunk.slice(local.end))
            : esc(chunk);
        return (from > 0 ? '…' : '') + html + (to < source.length ? '…' : '');
    }

    function scoreOf(item, tokens) {
        var title = norm(item.title);
        var meta = norm(item.meta);
        var text = norm(item.text);
        var blob = title + ' ' + meta + ' ' + text;
        var ok = tokens.every(function (token) { return blob.indexOf(token) !== -1; });
        if (!ok) return -1;
        var score = 0;
        tokens.forEach(function (token) {
            if (title === token) score += 12;
            else if (title.indexOf(token) === 0) score += 8;
            else if (title.indexOf(token) !== -1) score += 5;
            else if (meta.indexOf(token) !== -1) score += 3;
            else score += 1;
        });
        return score;
    }

    function catalog() {
        var items = PAGES.map(function (page) {
            return {
                kind: page.kind,
                title: page.title,
                meta: 'No site',
                text: page.text,
                run: function () { openPage(page); }
            };
        });

        document.querySelectorAll('.prova').forEach(function (prova) {
            var nameEl = prova.querySelector('.prova__name');
            var dayEl = prova.querySelector('.prova__day');
            var monthEl = prova.querySelector('.prova__month');
            var triEl = prova.querySelector('.prova__trimester');
            var name = nameEl ? nameEl.textContent.trim() : '';
            if (!name) return;
            var when = ((dayEl ? dayEl.textContent.trim() : '') + ' ' + (monthEl ? monthEl.textContent.trim() : '')).trim();
            items.push({
                kind: 'Prova',
                title: name,
                meta: when,
                text: (prova.dataset.subject || '') + ' ' + (triEl ? triEl.textContent : '') + ' prova',
                run: function () { openProva(prova); }
            });
        });

        FILES.forEach(function (slug) {
            var entry = summaries[slug];
            if (!entry) return;
            items.push({
                kind: 'Resumo',
                title: SUBJECTS[slug] || slug,
                meta: entry.title || 'Resumo',
                text: entry.title + ' ' + entry.text,
                run: function () {
                    window.location.href = siteBase() + 'provas/' + slug;
                }
            });
        });

        if (window.GalileuAtividades && typeof window.GalileuAtividades.searchItems === 'function') {
            window.GalileuAtividades.searchItems().forEach(function (item) {
                items.push({
                    kind: 'Atividade',
                    title: item.title,
                    meta: item.subject + (item.type ? ' · ' + item.type : ''),
                    text: (item.subject || '') + ' ' + (item.type || '') + ' ' + (item.text || ''),
                    run: function () { openActivity(item.id); }
                });
            });
        }

        if (window.GalileuHorarios && typeof window.GalileuHorarios.searchItems === 'function') {
            window.GalileuHorarios.searchItems().forEach(function (item) {
                items.push({
                    kind: 'Horário',
                    title: item.title,
                    meta: 'Grade de aulas',
                    text: item.text || '',
                    run: function () { openHorario(item.title); }
                });
            });
        }

        document.querySelectorAll('.aviso-card').forEach(function (card) {
            var titleEl = card.querySelector('.aviso-card__title');
            var textEl = card.querySelector('.aviso-card__text');
            var title = titleEl ? titleEl.textContent.trim() : '';
            if (!title) return;
            items.push({
                kind: 'Aviso',
                title: title,
                meta: 'Avisos',
                text: textEl ? textEl.textContent : '',
                run: function () { openAviso(card); }
            });
        });

        if (window.GalileuCalendario && typeof window.GalileuCalendario.searchItems === 'function') {
            window.GalileuCalendario.searchItems().forEach(function (item) {
                items.push({
                    kind: 'Calendário',
                    title: item.title,
                    meta: item.meta || 'Calendário',
                    text: (item.meta || '') + ' ' + (item.date || '') + ' ' + (item.type || ''),
                    run: function () { openCalendar(item.date); }
                });
            });
        }

        document.querySelectorAll('.dica-card').forEach(function (card) {
            var titleEl = card.querySelector('.dica-card__title');
            var textEl = card.querySelector('.dica-card__text');
            var group = card.closest('.dicas-group');
            var title = titleEl ? titleEl.textContent.trim() : '';
            if (!title) return;
            items.push({
                kind: 'Dica',
                title: title,
                meta: 'Dicas de estudo',
                text: textEl ? textEl.textContent : '',
                run: function () {
                    if (typeof window.openDicas === 'function') window.openDicas(group ? group.id : '');
                }
            });
        });

        if (window.GalileuApostila && typeof window.GalileuApostila.searchItems === 'function') {
            window.GalileuApostila.searchItems().forEach(function (item) {
                items.push({
                    kind: 'Apostila',
                    title: item.title,
                    meta: item.meta || 'Apostila',
                    text: item.text || '',
                    run: function () {
                        if (typeof window.showGalileuView === 'function') window.showGalileuView('apostila');
                        window.GalileuApostila.open(item.subjectId, item.chapterId, item.topicId);
                    }
                });
            });
        }

        if (window.GalileuBiblioteca && typeof window.GalileuBiblioteca.searchItems === 'function') {
            window.GalileuBiblioteca.searchItems().forEach(function (book) {
                items.push({
                    kind: 'Livro',
                    title: book.title,
                    meta: book.author || 'Biblioteca',
                    text: (book.author || '') + ' ' + (book.category || '') + ' ' + (book.grade || '') + ' livro',
                    run: function () { openBook(book.title); }
                });
            });
        }

        return items;
    }

    function openPage(page) {
        if (page.view && typeof window.showGalileuView === 'function') window.showGalileuView(page.view);
        if (page.util && typeof window.openUtils === 'function') window.openUtils(page.util);
        if (page.dicas && typeof window.openDicas === 'function') window.openDicas(page.dicas);
        if (page.suporte && typeof window.openSuporte === 'function') window.openSuporte();
        if (page.chat && typeof window.openChat === 'function') window.openChat();
    }

    function openProva(prova) {
        if (typeof window.showGalileuView === 'function') window.showGalileuView('provas');
        window.setTimeout(function () {
            prova.classList.add('prova--found');
            prova.scrollIntoView({ behavior: 'smooth', block: 'center' });
            window.setTimeout(function () { prova.classList.remove('prova--found'); }, 1600);
        }, 40);
    }

    function openActivity(id) {
        if (typeof window.showGalileuView === 'function') window.showGalileuView('atividades');
        if (window.GalileuAtividades && typeof window.GalileuAtividades.open === 'function') {
            window.GalileuAtividades.open(id);
        }
    }

    function openHorario(subject) {
        if (typeof window.showGalileuView === 'function') window.showGalileuView('horarios');
        if (window.GalileuHorarios && typeof window.GalileuHorarios.focusSubject === 'function') {
            window.GalileuHorarios.focusSubject(subject);
        }
    }

    function openAviso(card) {
        if (typeof window.showGalileuView === 'function') window.showGalileuView('avisos');
        window.setTimeout(function () {
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 40);
    }

    function openCalendar(date) {
        if (typeof window.showGalileuView === 'function') window.showGalileuView('calendario');
        if (date && window.GalileuCalendario && typeof window.GalileuCalendario.openDate === 'function') {
            window.GalileuCalendario.openDate(date);
        }
    }

    function openBook(title) {
        if (typeof window.showGalileuView === 'function') window.showGalileuView('biblioteca');
        if (window.GalileuBiblioteca && typeof window.GalileuBiblioteca.focus === 'function') {
            window.GalileuBiblioteca.focus(title);
        }
    }

    function search(term) {
        var tokens = tokensOf(term);
        if (!tokens.length) return [];
        return catalog().map(function (item) {
            var score = scoreOf(item, tokens);
            if (score < 0) return null;
            var inTitle = tokens.every(function (token) {
                return norm(item.title).indexOf(token) !== -1 || norm(item.meta).indexOf(token) !== -1;
            });
            var contentToken = tokens.find(function (token) {
                return norm(item.title).indexOf(token) === -1 && norm(item.text).indexOf(token) !== -1;
            }) || tokens[0];
            var preview = inTitle ? esc(item.meta || '') : (snippet(item.text, contentToken) || esc(item.meta || ''));
            return {
                kind: item.kind,
                title: item.title,
                meta: item.meta,
                preview: preview,
                score: score,
                run: item.run
            };
        }).filter(Boolean).sort(function (a, b) {
            return b.score - a.score || a.title.localeCompare(b.title, 'pt');
        }).slice(0, 8);
    }

    function closePanel() {
        if (!panel) return;
        panel.hidden = true;
        active = -1;
        if (input) input.setAttribute('aria-expanded', 'false');
    }

    function paintActive() {
        if (!panel) return;
        Array.prototype.forEach.call(panel.querySelectorAll('.site-search__item'), function (button, index) {
            button.classList.toggle('site-search__item--active', index === active);
            if (index === active) button.scrollIntoView({ block: 'nearest' });
        });
    }

    function choose(index) {
        var item = results[index];
        if (!item) return;
        closePanel();
        if (input) input.value = '';
        item.run();
    }

    function showResults(term) {
        if (!panel) return;
        results = search(term);
        active = results.length ? 0 : -1;
        if (!norm(term) || tokensOf(term).length === 0) {
            closePanel();
            return;
        }
        if (summariesState === 'idle') loadSummaries();
        if (!results.length) {
            panel.innerHTML = '<p class="site-search__empty">Nada encontrado para “' + esc(term.trim()) + '”.</p>';
        } else {
            panel.innerHTML = results.map(function (item, index) {
                return '<button type="button" class="site-search__item' + (index === active ? ' site-search__item--active' : '') + '" data-index="' + index + '">' +
                    '<span class="site-search__kind">' + esc(item.kind) + '</span>' +
                    '<span class="site-search__title">' + esc(item.title) + '</span>' +
                    '<span class="site-search__snippet">' + (item.preview || esc(item.meta || '')) + '</span>' +
                '</button>';
            }).join('');
        }
        panel.hidden = false;
        if (input) input.setAttribute('aria-expanded', 'true');
    }

    if (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            if (active >= 0) choose(active);
            else if (results[0]) choose(0);
        });
    }

    if (input) {
        input.addEventListener('input', function () {
            showResults(input.value);
        });
        input.addEventListener('keydown', function (event) {
            if (event.key === 'ArrowDown') {
                if (!results.length) return;
                event.preventDefault();
                active = Math.min(results.length - 1, active + 1);
                paintActive();
            } else if (event.key === 'ArrowUp') {
                if (!results.length) return;
                event.preventDefault();
                active = Math.max(0, active - 1);
                paintActive();
            } else if (event.key === 'Escape') {
                closePanel();
            }
        });
    }

    if (panel) {
        panel.addEventListener('click', function (event) {
            var button = event.target.closest('.site-search__item');
            if (!button) return;
            choose(parseInt(button.dataset.index, 10));
        });
    }

    document.addEventListener('click', function (event) {
        if (!form || form.contains(event.target)) return;
        closePanel();
    });

    var scheduleSummaries = function () { loadSummaries(); };
    if (typeof requestIdleCallback === 'function') requestIdleCallback(scheduleSummaries, { timeout: 1800 });
    else setTimeout(scheduleSummaries, 600);
})();
