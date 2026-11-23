/* Fonte, cópia, anotações e modo de revisão do resumo. */
(function () {
    'use strict';

    var hero = document.querySelector('.resumo-hero__content');
    var layout = document.querySelector('.resumo-layout');
    var content = document.querySelector('.resumo-content');
    if (!hero || !layout || !content || document.getElementById('resumoReviewBtn')) return;

    var actions = hero.querySelector('.resumo-hero__actions');
    if (!actions) {
        actions = document.createElement('div');
        actions.className = 'resumo-hero__actions';
        hero.appendChild(actions);
    }

    var subject = document.documentElement.getAttribute('data-subject') || location.pathname;
    var FONT_KEY = 'galileu-resumo-fonte';
    var NOTES_KEY = 'galileu-resumo-notas';
    var REVIEW_KEY = 'galileu-resumo-revisao';
    var STEPS = [0.9, 1, 1.1, 1.25, 1.4];
    var fontIndex = 1;

    var tools = document.createElement('div');
    tools.className = 'resumo-tools';
    tools.setAttribute('role', 'toolbar');
    tools.setAttribute('aria-label', 'Ferramentas do resumo');
    tools.innerHTML =
        '<div class="resumo-font" role="group" aria-label="Tamanho da fonte">' +
            '<button type="button" id="resumoFontDown" aria-label="Diminuir a fonte">A−</button>' +
            '<span id="resumoFontValue" aria-live="polite">100%</span>' +
            '<button type="button" id="resumoFontUp" aria-label="Aumentar a fonte">A+</button>' +
        '</div>' +
        '<button type="button" class="resumo-btn" id="resumoCopyBtn">Copiar</button>' +
        '<button type="button" class="resumo-btn" id="resumoNotesBtn" aria-pressed="false">Anotações</button>' +
        '<button type="button" class="resumo-btn" id="resumoReviewBtn" aria-pressed="false" title="Mostra conceitos, fórmulas e questões.">Revisão</button>';
    actions.insertBefore(tools, actions.firstChild);

    var notes = document.createElement('section');
    notes.className = 'resumo-notes';
    notes.id = 'resumoNotes';
    notes.hidden = true;
    notes.innerHTML =
        '<div class="resumo-notes__card">' +
            '<label for="resumoNotesText">Anotações pessoais</label>' +
            '<p>Salvas só neste navegador, nesta matéria.</p>' +
            '<textarea id="resumoNotesText" rows="6" placeholder="Escreva o que quiser lembrar deste resumo."></textarea>' +
        '</div>';

    var reviewNote = document.createElement('p');
    reviewNote.className = 'resumo-review-note';
    reviewNote.id = 'resumoReviewNote';
    reviewNote.hidden = true;
    reviewNote.textContent = 'Modo de revisão: conceitos, fórmulas e questões.';

    layout.parentNode.insertBefore(notes, layout);
    layout.parentNode.insertBefore(reviewNote, layout);

    var fontDown = document.getElementById('resumoFontDown');
    var fontUp = document.getElementById('resumoFontUp');
    var fontValue = document.getElementById('resumoFontValue');
    var copyBtn = document.getElementById('resumoCopyBtn');
    var notesBtn = document.getElementById('resumoNotesBtn');
    var reviewBtn = document.getElementById('resumoReviewBtn');
    var notesText = document.getElementById('resumoNotesText');

    function readMap(key) {
        try {
            var data = JSON.parse(localStorage.getItem(key) || '{}');
            return data && typeof data === 'object' ? data : {};
        } catch (err) {
            return {};
        }
    }

    function writeMap(key, map) {
        try {
            localStorage.setItem(key, JSON.stringify(map));
            return true;
        } catch (err) {
            return false;
        }
    }

    function norm(value) {
        return String(value || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[:.\s]+/g, ' ')
            .trim();
    }

    function applyFont() {
        var zoom = STEPS[fontIndex];
        document.documentElement.style.setProperty('--resumo-zoom', String(zoom));
        fontValue.textContent = Math.round(zoom * 100) + '%';
        fontDown.disabled = fontIndex === 0;
        fontUp.disabled = fontIndex === STEPS.length - 1;
    }

    function loadFont() {
        var saved = parseInt(localStorage.getItem(FONT_KEY), 10);
        if (!isNaN(saved) && saved >= 0 && saved < STEPS.length) fontIndex = saved;
        applyFont();
    }

    fontDown.addEventListener('click', function () {
        if (fontIndex === 0) return;
        fontIndex -= 1;
        applyFont();
        try { localStorage.setItem(FONT_KEY, String(fontIndex)); } catch (err) {}
    });

    fontUp.addEventListener('click', function () {
        if (fontIndex === STEPS.length - 1) return;
        fontIndex += 1;
        applyFont();
        try { localStorage.setItem(FONT_KEY, String(fontIndex)); } catch (err) {}
    });

    function noteMap() {
        return readMap(NOTES_KEY);
    }

    function savedNote() {
        var map = noteMap();
        return typeof map[subject] === 'string' ? map[subject] : '';
    }

    function paintNotesButton() {
        var has = notesText.value.trim().length > 0;
        notesBtn.classList.toggle('resumo-btn--saved', has);
    }

    notesText.value = savedNote();
    paintNotesButton();

    var saveTimer = 0;
    notesText.addEventListener('input', function () {
        paintNotesButton();
        clearTimeout(saveTimer);
        saveTimer = setTimeout(function () {
            var map = noteMap();
            if (notesText.value.trim()) map[subject] = notesText.value;
            else delete map[subject];
            writeMap(NOTES_KEY, map);
        }, 250);
    });

    notesBtn.addEventListener('click', function () {
        var open = notes.hidden;
        notes.hidden = !open;
        notesBtn.setAttribute('aria-pressed', open ? 'true' : 'false');
        if (open) notesText.focus();
    });

    function markAviso() {
        Array.prototype.forEach.call(document.querySelectorAll('.resumo-callout'), function (el) {
            var label = el.querySelector('strong');
            var name = norm(label ? label.textContent : '');
            if (name === 'aviso' || name.indexOf('aviso ') === 0) el.classList.add('is-review-skip');
        });
    }

    function sectionHasReview(section) {
        if (section.id === 'gabarito' || section.id === 'discursivas' || section.classList.contains('resumo-quiz')) {
            return true;
        }
        var body = section.querySelector('.resumo-section__body') || section;
        return !!body.querySelector(
            '.resumo-formula, .resumo-callout:not(.is-review-skip), table, figure, .rule-item, blockquote, ul, ol, p strong, p mark, .quiz-q'
        );
    }

    function paintReview(on) {
        document.body.classList.toggle('is-review', on);
        reviewBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        reviewBtn.textContent = on ? 'Resumo completo' : 'Revisão';
        reviewNote.hidden = !on;
        if (!on) return;

        markAviso();
        Array.prototype.forEach.call(document.querySelectorAll('.resumo-section'), function (section) {
            var empty = !sectionHasReview(section);
            section.classList.toggle('is-review-empty', empty);
        });
        Array.prototype.forEach.call(document.querySelectorAll('.resumo-nav a'), function (link) {
            var id = link.getAttribute('href') || '';
            var target = id.charAt(0) === '#' ? document.getElementById(id.slice(1)) : null;
            if (link.parentElement) {
                link.parentElement.classList.toggle('is-review-empty', !!(target && target.classList.contains('is-review-empty')));
            }
        });
    }

    reviewBtn.addEventListener('click', function () {
        var on = !document.body.classList.contains('is-review');
        paintReview(on);
        try {
            if (on) sessionStorage.setItem(REVIEW_KEY, subject);
            else sessionStorage.removeItem(REVIEW_KEY);
        } catch (err) {}
    });

    function copyPayload() {
        var title = document.querySelector('h1');
        var body = (content.innerText || content.textContent || '').replace(/\n{3,}/g, '\n\n').trim();
        var text = (title ? title.textContent.replace(/\s+/g, ' ').trim() + '\n\n' : '') + body;
        var note = notesText.value.trim();
        if (note) text += '\n\nAnotações pessoais\n' + note;
        return text.trim();
    }

    function fallbackCopy(text) {
        var ok = false;
        function onCopy(event) {
            event.preventDefault();
            event.clipboardData.setData('text/plain', text);
            ok = true;
        }
        document.addEventListener('copy', onCopy);
        try { ok = document.execCommand('copy') || ok; } catch (err) { ok = false; }
        document.removeEventListener('copy', onCopy);
        if (ok) return true;

        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('aria-hidden', 'true');
        area.style.position = 'fixed';
        area.style.top = '0';
        area.style.left = '0';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.focus();
        area.select();
        try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
        area.remove();
        return ok;
    }

    var copyTimer = 0;
    function showCopy(ok) {
        copyBtn.textContent = ok ? 'Copiado' : 'Não copiou';
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
            copyBtn.textContent = 'Copiar';
        }, 1600);
    }

    copyBtn.addEventListener('click', function () {
        var text = copyPayload();
        if (!text) {
            showCopy(false);
            return;
        }
        if (fallbackCopy(text)) {
            showCopy(true);
            return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                showCopy(true);
            }).catch(function () {
                showCopy(false);
            });
            return;
        }
        showCopy(false);
    });

    loadFont();
    try {
        if (sessionStorage.getItem(REVIEW_KEY) === subject) paintReview(true);
    } catch (err) {}
})();
