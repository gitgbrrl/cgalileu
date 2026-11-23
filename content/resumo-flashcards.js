/* Modo de estudo: cartões feitos com o texto do próprio resumo. */
(function () {
    'use strict';

    var hero = document.querySelector('.resumo-hero__content');
    var layout = document.querySelector('.resumo-layout');
    if (!hero || !layout || document.getElementById('resumoFlashBtn')) return;

    var actions = hero.querySelector('.resumo-hero__actions');
    if (!actions) {
        actions = document.createElement('div');
        actions.className = 'resumo-hero__actions';
        hero.appendChild(actions);
    }

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'resumo-btn';
    toggle.id = 'resumoFlashBtn';
    toggle.setAttribute('aria-pressed', 'false');
    toggle.title = 'Estudar este resumo em flashcards';
    toggle.innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/></svg>' +
        '<span>Flashcards</span>';
    var pdfBtn = document.getElementById('resumoPdfBtn');
    if (pdfBtn) actions.insertBefore(toggle, pdfBtn);
    else actions.appendChild(toggle);

    var study = document.createElement('section');
    study.className = 'flash-study';
    study.id = 'flashStudy';
    study.hidden = true;
    study.innerHTML =
        '<div class="flash-study__bar">' +
            '<p class="flash-study__count" id="flashCount"></p>' +
            '<div class="flash-study__track" aria-hidden="true"><span class="flash-study__fill" id="flashFill"></span></div>' +
            '<p class="flash-study__score" id="flashScore"></p>' +
            '<button type="button" class="flash-study__restart" id="flashRestart">Recomeçar</button>' +
            '<p class="flash-study__saved" id="flashSaved" hidden></p>' +
        '</div>' +
        '<button type="button" class="flash-card" id="flashCard">' +
            '<span class="flash-card__inner">' +
                '<span class="flash-card__face flash-card__face--front">' +
                    '<span class="flash-card__kicker">Frente</span>' +
                    '<span class="flash-card__text" id="flashFront"></span>' +
                    '<span class="flash-card__hint">Toque para virar</span>' +
                '</span>' +
                '<span class="flash-card__face flash-card__face--back">' +
                    '<span class="flash-card__kicker">Verso</span>' +
                    '<span class="flash-card__text" id="flashBack"></span>' +
                '</span>' +
            '</span>' +
        '</button>' +
        '<div class="flash-study__actions" id="flashActions">' +
            '<button type="button" class="resumo-btn resumo-btn--ghost" id="flashAgain">Ainda não</button>' +
            '<button type="button" class="resumo-btn" id="flashKnew">Sabia</button>' +
        '</div>' +
        '<p class="flash-study__keys">Espaço vira o cartão. Seta esquerda: ainda não. Seta direita: sabia.</p>' +
        '<div class="flash-done" id="flashDone" hidden>' +
            '<h2 class="flash-done__title">Rodada concluída</h2>' +
            '<p id="flashDoneText"></p>' +
            '<div class="flash-study__actions">' +
                '<button type="button" class="resumo-btn resumo-btn--ghost" id="flashMissed" hidden>Rever as que errei</button>' +
                '<button type="button" class="resumo-btn" id="flashAgainRound">Estudar de novo</button>' +
            '</div>' +
        '</div>' +
        '<p class="flash-study__empty" id="flashEmpty" hidden>Este resumo ainda não tem cartões para estudar.</p>';
    layout.parentNode.insertBefore(study, layout);

    var deck = [];
    var queue = [];
    var index = 0;
    var knew = 0;
    var missed = [];
    var flipped = false;
    var finished = false;
    var open = false;

    var cardBtn = document.getElementById('flashCard');
    var frontEl = document.getElementById('flashFront');
    var backEl = document.getElementById('flashBack');
    var countEl = document.getElementById('flashCount');
    var scoreEl = document.getElementById('flashScore');
    var fillEl = document.getElementById('flashFill');
    var doneEl = document.getElementById('flashDone');
    var doneText = document.getElementById('flashDoneText');
    var missedBtn = document.getElementById('flashMissed');
    var emptyEl = document.getElementById('flashEmpty');
    var actionsEl = document.getElementById('flashActions');
    var keysEl = study.querySelector('.flash-study__keys');
    var barEl = study.querySelector('.flash-study__bar');
    var savedEl = document.getElementById('flashSaved');

    var STORE_KEY = 'galileu-flashcards';
    var subject = document.documentElement.getAttribute('data-subject') || '';

    function readStore() {
        try {
            var data = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
            return data && typeof data === 'object' ? data : {};
        } catch (err) {
            return {};
        }
    }

    function writeStore(map) {
        try {
            localStorage.setItem(STORE_KEY, JSON.stringify(map));
        } catch (err) { /* memória local cheia ou bloqueada */ }
    }

    function subjectLabel() {
        var chips = document.querySelectorAll('.resumo-meta-chip');
        for (var i = 0; i < chips.length; i++) {
            var text = plain(chips[i]);
            var match = text.match(/mat[eé]ria:\s*(.+)/i);
            if (match && match[1]) return match[1].trim();
        }
        return subject ? subject.charAt(0).toUpperCase() + subject.slice(1) : 'Matéria';
    }

    function subjectEmoji() {
        var el = document.querySelector('.resumo-hero__emoji');
        return el ? plain(el) : '';
    }

    function cardKey(front) {
        return norm(front);
    }

    function blankEntry() {
        return { label: subjectLabel(), emoji: subjectEmoji(), total: 0, known: {} };
    }

    function readEntry() {
        if (!subject) return blankEntry();
        var stored = readStore()[subject];
        if (!stored || typeof stored !== 'object') return blankEntry();
        return {
            label: stored.label || subjectLabel(),
            emoji: stored.emoji || subjectEmoji(),
            total: stored.total || 0,
            known: stored.known && typeof stored.known === 'object' ? stored.known : {}
        };
    }

    function countKnown(known) {
        var total = 0;
        Object.keys(known || {}).forEach(function (key) {
            if (known[key]) total += 1;
        });
        return total;
    }

    function saveEntry(entry) {
        if (!subject) return;
        var map = readStore();
        map[subject] = {
            label: entry.label || subjectLabel(),
            emoji: entry.emoji || subjectEmoji(),
            total: entry.total || 0,
            known: entry.known || {}
        };
        writeStore(map);
    }

    function knownInDeck(known) {
        var alive = {};
        deck.forEach(function (card) { alive[cardKey(card.front)] = true; });
        var next = {};
        Object.keys(known || {}).forEach(function (key) {
            if (alive[key] && known[key]) next[key] = true;
        });
        return next;
    }

    function alignSaved() {
        var entry = readEntry();
        if (!entry.total && !countKnown(entry.known)) return entry;
        entry.known = knownInDeck(entry.known);
        entry.total = deck.length;
        entry.label = subjectLabel();
        entry.emoji = subjectEmoji();
        saveEntry(entry);
        return entry;
    }

    function remember(card, ok) {
        var entry = readEntry();
        entry.known = knownInDeck(entry.known);
        entry.total = deck.length;
        entry.label = subjectLabel();
        entry.emoji = subjectEmoji();
        var key = cardKey(card.front);
        if (ok) entry.known[key] = true;
        else delete entry.known[key];
        saveEntry(entry);
        return entry;
    }

    function paintSaved(entry) {
        entry = entry || readEntry();
        var known = countKnown(entry.known);
        if (!entry.total) {
            savedEl.hidden = true;
            savedEl.textContent = '';
            return;
        }
        savedEl.hidden = false;
        savedEl.textContent = 'Progresso salvo: ' + known + ' de ' + entry.total;
    }

    function plain(el) {
        if (!el) return '';
        return (el.innerText || el.textContent || '')
            .replace(/\u00a0/g, ' ')
            .replace(/[ \t]+\n/g, '\n')
            .replace(/\n{3,}/g, '\n\n')
            .replace(/[ \t]{2,}/g, ' ')
            .trim();
    }

    function norm(value) {
        return String(value || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function skipZone(el) {
        return !el || !!el.closest('.resumo-quiz, #gabarito, #discursivas, .resumo-placeholder');
    }

    var seen = {};

    function add(front, back) {
        front = String(front || '').replace(/\s+/g, ' ').trim();
        back = String(back || '').replace(/[ \t]+\n/g, '\n').replace(/[ \t]{2,}/g, ' ').trim();
        if (!front || !back) return;
        if (front.length > 280 || back.length > 900 || back.length < 2) return;
        if (norm(front) === norm(back)) return;
        if (/conteudo em breve|conteúdo em breve|quiz em breve/i.test(front + ' ' + back)) return;
        var key = norm(front);
        if (Object.prototype.hasOwnProperty.call(seen, key)) {
            var card = deck[seen[key]];
            if (norm(card.back).indexOf(norm(back)) === -1) card.back += '\n' + back;
            return;
        }
        seen[key] = deck.length;
        deck.push({ front: front, back: back });
    }

    function labelOf(strong) {
        return plain(strong).replace(/:\s*$/, '').trim();
    }

    function lowerFirst(text) {
        var value = String(text || '').trim();
        if (!value) return '';
        return value.charAt(0).toLowerCase() + value.slice(1);
    }

    function isPlural(text) {
        var clean = String(text || '').replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
        if (/\s+e\s+/i.test(clean)) return true;
        return clean.split(/\s+/).some(function (word) {
            return /(oes|aes|ais|eis|ies|ores|antes|entes|icos|icas|iveis|aveis|coes|arios|arias)$/.test(norm(word));
        });
    }

    function asQuestion(label) {
        var text = String(label || '').replace(/[:.\s]+$/g, '').trim();
        if (!text) return '';
        if (/\?\s*$/.test(text)) return text.replace(/\s+$/, '');
        var key = norm(text);
        if (key === 'aviso' || key === 'exemplo' || key === 'exemplos') return '';
        if (key === 'importancia') return '';
        if (key === 'ordem crescente') return 'Qual é a ordem crescente?';
        if (key === 'duracao') return 'Qual é a duração?';
        if (/^(o que|qual|quais|como|por que|quando|onde|quem)\b/.test(key)) {
            return /\?$/.test(text) ? text : text + '?';
        }
        if (text.length > 110) return text;
        return 'O que ' + (isPlural(text) ? 'são' : 'é') + ' ' + lowerFirst(text) + '?';
    }

    function formulaQuestion(label) {
        var text = String(label || '').replace(/[:.\s]+$/g, '').trim();
        if (!text) return '';
        return 'Qual é a fórmula de ' + lowerFirst(text) + '?';
    }

    function restOf(el, strong) {
        var clone = el.cloneNode(true);
        var target = clone.querySelector('strong');
        if (target) target.remove();
        return plain(clone).replace(/^:\s*/, '').trim();
    }

    function collectFormulas() {
        document.querySelectorAll('.resumo-formula').forEach(function (formula) {
            if (skipZone(formula)) return;
            var node = formula.previousElementSibling;
            var bits = [];
            var consumed = [];
            if (node && node.matches('p') && !node.classList.contains('resumo-formula')) {
                bits.push(plain(node));
                consumed.push(node);
                node = node.previousElementSibling;
            }
            var label = '';
            if (node && (node.matches('ul') || node.matches('ol'))) {
                var items = node.querySelectorAll(':scope > li');
                var li = items[items.length - 1];
                var strong = li && li.querySelector('strong');
                label = strong ? labelOf(strong) : plain(li).replace(/:\s*$/, '');
                if (strong) {
                    var extra = restOf(li, strong);
                    if (extra) bits.unshift(extra);
                }
                if (li) consumed.push(li);
            } else if (node && (node.matches('h2') || node.matches('h3'))) {
                label = plain(node);
            }
            if (!label) return;
            bits.push(plain(formula));
            add(formulaQuestion(label), bits.filter(Boolean).join('\n'));
            consumed.forEach(function (el) { el.dataset.flashUsed = '1'; });
        });
    }

    function collectLabeled() {
        layout.querySelectorAll('.resumo-section__body li, .resumo-section__body > p').forEach(function (el) {
            if (skipZone(el) || el.dataset.flashUsed === '1') return;
            if (el.closest('[data-flash-used="1"]')) return;
            var strong = el.firstElementChild;
            if (!strong || strong.tagName !== 'STRONG') return;
            var first = el.firstChild;
            while (first && first.nodeType === 3 && !first.textContent.trim()) first = first.nextSibling;
            if (first !== strong) return;
            var label = labelOf(strong);
            if (!label || label.length > 80) return;
            var rest = restOf(el, strong);
            if (rest.length < 8) return;
            var question = asQuestion(label);
            if (!question) return;
            add(question, /:\s*$/.test(plain(strong)) ? rest : plain(el));
        });
    }

    function collectRules() {
        layout.querySelectorAll('.rule-item').forEach(function (item) {
            if (skipZone(item)) return;
            var title = item.querySelector('.rule-item__title');
            var desc = item.querySelector('.rule-item__desc');
            var example = item.querySelector('.rule-item__example');
            if (!title || !desc) return;
            var back = plain(desc);
            if (example) back += '\n' + plain(example);
            var question = asQuestion(plain(title));
            if (question) add(question, back);
        });
        layout.querySelectorAll('.topic-card').forEach(function (card) {
            if (skipZone(card)) return;
            var title = card.querySelector('h3, .topic-card__title');
            var body = card.querySelector('p');
            if (!title || !body) return;
            var question = asQuestion(plain(title));
            if (question) add(question, plain(body));
        });
    }

    function collectCallouts() {
        layout.querySelectorAll('.resumo-callout').forEach(function (box) {
            if (skipZone(box)) return;
            var strong = box.querySelector('strong');
            if (!strong) return;
            var label = labelOf(strong);
            if (!label || /^aviso$/i.test(norm(label))) return;
            var rest = restOf(box, strong);
            if (rest.length < 12) return;
            var question = asQuestion(label);
            if (!question) return;
            add(question, rest);
        });
    }

    function collectQuotes() {
        layout.querySelectorAll('.resumo-quote').forEach(function (quote) {
            var cite = quote.querySelector('cite');
            if (!cite) return;
            var clone = quote.cloneNode(true);
            var citeClone = clone.querySelector('cite');
            if (citeClone) citeClone.remove();
            add('Qual é a citação de ' + plain(cite) + '?', plain(clone));
        });
    }

    function collectTables() {
        layout.querySelectorAll('.resumo-section table').forEach(function (table) {
            if (skipZone(table)) return;
            var section = table.closest('.resumo-section');
            var heading = section && section.querySelector('.resumo-section__title');
            var topic = heading ? plain(heading) : '';
            var headers = Array.prototype.map.call(table.querySelectorAll('thead th'), plain);
            Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), function (row) {
                var cells = Array.prototype.map.call(row.cells, plain).filter(function (cell) {
                    return cell.length > 0;
                });
                if (cells.length < 2) return;
                var name = cells[0];
                var phrase = name;
                var topicAt = topic ? topic.toLowerCase().indexOf(name.toLowerCase()) : -1;
                if (topic && topicAt !== -1) {
                    var words = topic.slice(0, topicAt).trim().split(/\s+/);
                    var lead = words.filter(Boolean).pop() || '';
                    if (/^(e|ou)$/i.test(lead)) lead = words[0] || '';
                    if (/^(de|da|do|das|dos)$/i.test(lead) && words.length > 1) {
                        lead = words[words.length - 2] + ' ' + lead;
                    }
                    if (lead && !/^(e|ou|de|da|do|das|dos)$/i.test(lead)) {
                        phrase = lead + ' ' + lowerFirst(name);
                    }
                }
                var lines = cells.slice(1).map(function (cell, i) {
                    var head = headers[i + 1];
                    return head ? head + ': ' + cell : cell;
                });
                var question = asQuestion(phrase);
                if (question) add(question, lines.join('\n'));
            });
        });
    }

    function collectSections() {
        layout.querySelectorAll('.resumo-section').forEach(function (section) {
            if (section.id === 'gabarito' || section.id === 'discursivas' || section.classList.contains('resumo-quiz')) return;
            var heading = section.querySelector('.resumo-section__title');
            var body = section.querySelector('.resumo-section__body');
            if (!heading || !body) return;
            var title = plain(heading);
            if (/^introdu/i.test(norm(title))) return;
            var lines = [];
            body.querySelectorAll('table tbody tr').forEach(function (row) {
                var cells = Array.prototype.map.call(row.cells, plain).filter(Boolean);
                if (cells.length < 2) return;
                lines.push(cells[0] + ': ' + cells.slice(1).join('. '));
            });
            body.querySelectorAll('li, p, .resumo-callout, .resumo-formula').forEach(function (el) {
                if (el.closest('table, .disc-q, .quiz-q, .resumo-figure')) return;
                var text = plain(el);
                if (text.length < 12) return;
                if (lines.some(function (line) { return line.indexOf(text) !== -1; })) return;
                lines.push(text);
            });
            var back = lines.join('\n');
            if (back.length > 850) back = back.slice(0, 850).replace(/\s+\S*$/, '') + '…';
            var question = asQuestion(title);
            if (question && back) add(question, back);
        });
    }

    function buildDeck() {
        if (deck.length) return deck;
        collectSections();
        collectFormulas();
        collectLabeled();
        collectRules();
        collectCallouts();
        collectQuotes();
        collectTables();
        return deck;
    }

    function shuffle(list) {
        for (var i = list.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = list[i];
            list[i] = list[j];
            list[j] = tmp;
        }
        return list;
    }

    function begin(list) {
        queue = shuffle(list.slice());
        index = 0;
        knew = 0;
        missed = [];
        flipped = false;
        finished = false;
        render();
    }

    function setText(el, value) {
        el.textContent = value;
    }

    function render() {
        var hasCards = queue.length > 0;
        emptyEl.hidden = hasCards;
        barEl.hidden = !hasCards;
        cardBtn.hidden = !hasCards || finished;
        actionsEl.hidden = !hasCards || finished;
        keysEl.hidden = !hasCards || finished;
        doneEl.hidden = !finished;
        if (!hasCards || finished) return;

        var card = queue[index];
        setText(frontEl, card.front);
        setText(backEl, card.back);
        cardBtn.classList.toggle('is-flipped', flipped);
        cardBtn.classList.toggle('is-long', card.front.length > 180 || card.back.length > 220);
        cardBtn.querySelector('.flash-card__face--front').setAttribute('aria-hidden', flipped ? 'true' : 'false');
        cardBtn.querySelector('.flash-card__face--back').setAttribute('aria-hidden', flipped ? 'false' : 'true');
        setText(countEl, 'Cartão ' + (index + 1) + ' de ' + queue.length);
        setText(scoreEl, 'Sabia ' + knew + ' · Ainda não ' + missed.length);
        fillEl.style.width = (index / queue.length * 100) + '%';
        paintSaved();
    }

    function renderDone() {
        finished = true;
        var total = queue.length;
        setText(countEl, 'Cartão ' + total + ' de ' + total);
        setText(scoreEl, 'Sabia ' + knew + ' · Ainda não ' + missed.length);
        fillEl.style.width = '100%';
        var entry = readEntry();
        var saved = countKnown(entry.known);
        var savedLine = entry.total
            ? ' No total, você sabe ' + saved + ' de ' + entry.total + '.'
            : '';
        setText(doneText, (knew === total
            ? 'Você sabia os ' + total + ' cartões desta rodada.'
            : 'Você sabia ' + knew + ' de ' + total + ' cartões desta rodada.') + savedLine);
        paintSaved(entry);
        missedBtn.hidden = missed.length === 0;
        if (!missedBtn.hidden) missedBtn.textContent = 'Rever as que errei (' + missed.length + ')';
        render();
    }

    function flip() {
        if (finished || !queue.length) return;
        flipped = !flipped;
        cardBtn.classList.toggle('is-flipped', flipped);
    }

    function grade(ok) {
        if (finished || !queue.length) return;
        var card = queue[index];
        if (ok) knew += 1;
        else missed.push(card);
        remember(card, ok);
        index += 1;
        flipped = false;
        if (index >= queue.length) renderDone();
        else render();
    }

    function openMode() {
        buildDeck();
        alignSaved();
        paintSaved();
        if (!queue.length) begin(deck);
        open = true;
        document.body.classList.add('is-cards');
        study.hidden = false;
        toggle.setAttribute('aria-pressed', 'true');
        toggle.querySelector('span').textContent = 'Ver resumo';
        study.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function closeMode() {
        open = false;
        document.body.classList.remove('is-cards');
        study.hidden = true;
        toggle.setAttribute('aria-pressed', 'false');
        toggle.querySelector('span').textContent = 'Flashcards';
    }

    toggle.addEventListener('click', function () {
        if (open) closeMode();
        else openMode();
    });

    cardBtn.addEventListener('click', flip);
    document.getElementById('flashAgain').addEventListener('click', function () { grade(false); });
    document.getElementById('flashKnew').addEventListener('click', function () { grade(true); });
    document.getElementById('flashRestart').addEventListener('click', function () { begin(deck); });
    document.getElementById('flashAgainRound').addEventListener('click', function () { begin(deck); });
    missedBtn.addEventListener('click', function () { begin(missed); });

    document.addEventListener('keydown', function (event) {
        if (!open) return;
        if (event.key === 'Escape') {
            closeMode();
            return;
        }
        if (finished) return;
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            grade(true);
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            grade(false);
        } else if (event.key === ' ' && event.target !== cardBtn) {
            event.preventDefault();
            flip();
        }
    });
})();
