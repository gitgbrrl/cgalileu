/* =====================================================================
   Colégio Galileu — Quiz interativo dos resumos
   O gabarito não aparece escrito. Na verificação, a alternativa
   escolhida fica certa ou errada. A discursiva mostra a resposta
   certa só quando a caixa de texto não confere.
   ===================================================================== */
(function () {
    'use strict';

    var list = document.getElementById('quizList');
    var questions = list ? Array.prototype.slice.call(list.querySelectorAll('.quiz-q')) : [];
    var written = Array.prototype.slice.call(document.querySelectorAll('.disc-q'));
    if (!questions.length && !written.length) return;

    var checkBtn = document.getElementById('quizCheckBtn');
    var resetBtn = document.getElementById('quizResetBtn');
    var resultEl = document.getElementById('quizResult');
    var scoreNumEl = document.getElementById('quizScoreNum');
    var totalNumEl = document.getElementById('quizTotalNum');
    var graded = false;

    if (totalNumEl) totalNumEl.textContent = questions.length + written.length;

    questions.forEach(function (question) {
        var opts = Array.prototype.slice.call(question.querySelectorAll('.quiz-q__opt'));
        opts.forEach(function (opt) {
            opt.addEventListener('click', function () {
                if (graded) return;
                opts.forEach(function (o) { o.classList.remove('quiz-q__opt--selected'); });
                opt.classList.add('quiz-q__opt--selected');
                question.dataset.selected = opt.dataset.opt;
            });
        });
    });

    function norm(value) {
        return String(value || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function writtenIsRight(question, text) {
        var hay = norm(text);
        if (!hay) return false;
        var groups = String(question.dataset.accept || '').split('+').filter(Boolean);
        if (!groups.length) return false;
        return groups.every(function (group) {
            return group.split('|').some(function (alt) {
                var needle = norm(alt);
                return needle && hay.indexOf(needle) !== -1;
            });
        });
    }

    function gradeQuiz() {
        var score = 0;

        questions.forEach(function (question) {
            var answer = question.dataset.answer;
            var selected = question.dataset.selected;
            var opts = Array.prototype.slice.call(question.querySelectorAll('.quiz-q__opt'));

            opts.forEach(function (opt) {
                opt.disabled = true;
                opt.classList.remove('quiz-q__opt--correct', 'quiz-q__opt--wrong');
                if (!selected || opt.dataset.opt !== selected) return;
                opt.classList.add(selected === answer ? 'quiz-q__opt--correct' : 'quiz-q__opt--wrong');
            });

            if (selected === answer) score++;
        });

        written.forEach(function (question) {
            var input = question.querySelector('.disc-q__input');
            var feedback = question.querySelector('.disc-q__feedback');
            var text = input ? input.value : '';
            var right = writtenIsRight(question, text);
            if (input) input.disabled = true;
            if (right) score++;
            if (!feedback) return;
            feedback.hidden = false;
            feedback.classList.toggle('disc-q__feedback--ok', right);
            feedback.classList.toggle('disc-q__feedback--bad', !right);
            feedback.textContent = '';
            var title = document.createElement('strong');
            title.textContent = right ? 'Certa.' : 'Ainda não.';
            feedback.appendChild(title);
            if (!right && question.dataset.solution) {
                var solution = document.createElement('span');
                solution.className = 'disc-q__solution';
                solution.textContent = question.dataset.solution;
                feedback.appendChild(solution);
            }
        });

        graded = true;
        if (scoreNumEl) scoreNumEl.textContent = score;
        if (resultEl) resultEl.hidden = false;
        if (checkBtn) checkBtn.hidden = true;
        if (resetBtn) resetBtn.hidden = false;

        if (resultEl && typeof resultEl.scrollIntoView === 'function') {
            resultEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    function resetQuiz() {
        graded = false;

        questions.forEach(function (question) {
            delete question.dataset.selected;
            var opts = Array.prototype.slice.call(question.querySelectorAll('.quiz-q__opt'));
            opts.forEach(function (opt) {
                opt.disabled = false;
                opt.classList.remove('quiz-q__opt--selected', 'quiz-q__opt--correct', 'quiz-q__opt--wrong');
            });
        });

        written.forEach(function (question) {
            var input = question.querySelector('.disc-q__input');
            var feedback = question.querySelector('.disc-q__feedback');
            if (input) input.disabled = false;
            if (feedback) {
                feedback.hidden = true;
                feedback.textContent = '';
                feedback.classList.remove('disc-q__feedback--ok', 'disc-q__feedback--bad');
            }
        });

        if (resultEl) resultEl.hidden = true;
        if (checkBtn) checkBtn.hidden = false;
        if (resetBtn) resetBtn.hidden = true;
    }

    if (checkBtn) checkBtn.addEventListener('click', gradeQuiz);
    if (resetBtn) resetBtn.addEventListener('click', resetQuiz);

    var quizSection = document.getElementById('quiz');
    var writtenSection = document.getElementById('discursivas');
    var nav = document.querySelector('.resumo-nav');
    var sections = Array.prototype.slice.call(document.querySelectorAll('.resumo-section')).filter(function (section) {
        return section.id !== 'discursivas' && section.id !== 'gabarito';
    });

    var STOP = {
        que: 1, como: 1, para: 1, uma: 1, uns: 1, umas: 1, dos: 1, das: 1, com: 1, por: 1,
        nao: 1, mais: 1, sobre: 1, qual: 1, quais: 1, entre: 1, quando: 1, onde: 1,
        esse: 1, essa: 1, este: 1, esta: 1, isso: 1, sao: 1, foi: 1, ser: 1, tem: 1,
        sua: 1, seu: 1, suas: 1, seus: 1, nos: 1, nas: 1, pelo: 1, pela: 1, cada: 1,
        muito: 1, pode: 1, podem: 1, deve: 1, devem: 1, the: 1, and: 1, with: 1, that: 1,
        this: 1, from: 1, what: 1, which: 1, correta: 1, correto: 1, alternativa: 1,
        opcao: 1, opcoes: 1, assinale: 1, marque: 1, complete: 1, seguinte: 1, sobre: 1
    };

    function plain(el) {
        return String(el ? (el.textContent || '') : '').replace(/\s+/g, ' ').trim();
    }

    function words(text) {
        var seen = {};
        return norm(text).split(' ').filter(function (word) {
            if (word.length < 4 || STOP[word] || seen[word]) return false;
            seen[word] = true;
            return true;
        });
    }

    function overlap(needles, text) {
        var hay = norm(text);
        var hit = 0;
        needles.forEach(function (word) {
            if (hay.indexOf(word) !== -1) hit += 1;
        });
        return hit;
    }

    function sentencesOf(text) {
        return String(text || '').split(/(?<=[.!?])\s+/).map(function (part) {
            return part.replace(/\s+/g, ' ').trim();
        }).filter(function (part) {
            return part.length > 35;
        });
    }

    function answerText(question) {
        var opt = question.querySelector('.quiz-q__opt[data-opt="' + question.dataset.answer + '"]');
        return norm(plain(opt).replace(/^[a-d]\)\s*/i, ''));
    }

    function hintFor(question) {
        if (question.dataset.hint) return question.dataset.hint;
        var title = question.querySelector('.quiz-q__title, .disc-q__title');
        var asked = plain(title).replace(/^\d+\.\s*(\([^)]*\)\s*)?/, '');
        var needles = words(asked);
        var banned = answerText(question);
        var bestSection = null;
        var bestScore = 0;
        sections.forEach(function (section) {
            var score = overlap(needles, plain(section));
            if (score > bestScore) {
                bestScore = score;
                bestSection = section;
            }
        });
        if (!bestSection || bestScore < 1) {
            return 'Releia o resumo com calma. A ideia desta questão está no texto.';
        }
        var heading = bestSection.querySelector('.resumo-section__title');
        var name = plain(heading) || 'resumo';
        var chosen = '';
        sentencesOf(plain(bestSection.querySelector('.resumo-section__body') || bestSection)).forEach(function (sentence) {
            if (chosen) return;
            var clean = norm(sentence);
            if (banned && banned.length > 12 && clean.indexOf(banned) !== -1) return;
            if (overlap(needles, sentence) > 0) chosen = sentence;
        });
        if (!chosen) return 'Releia “' + name + '”. A dica está nesse trecho do resumo.';
        if (chosen.length > 220) chosen = chosen.slice(0, 217).replace(/\s+\S*$/, '') + '…';
        return chosen + ' — em “' + name + '”.';
    }

    function infoIcon() {
        return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>';
    }

    function addHelp(question) {
        if (question.querySelector('.quiz-help')) return;
        var title = question.querySelector('.quiz-q__title, .disc-q__title');
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'quiz-help';
        button.setAttribute('aria-label', 'Ajuda nesta questão');
        button.setAttribute('aria-expanded', 'false');
        button.innerHTML = infoIcon();
        var panel = document.createElement('div');
        panel.className = 'quiz-help__panel';
        panel.hidden = true;
        var label = document.createElement('p');
        label.className = 'quiz-help__label';
        label.textContent = 'Dica';
        var text = document.createElement('p');
        text.className = 'quiz-help__text';
        panel.appendChild(label);
        panel.appendChild(text);
        button.addEventListener('click', function (event) {
            event.stopPropagation();
            var open = panel.hidden;
            panel.hidden = !open;
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
            if (open && !text.textContent) text.textContent = hintFor(question);
        });
        if (title) question.insertBefore(button, title);
        else question.insertBefore(button, question.firstChild);
        if (title && title.nextSibling) question.insertBefore(panel, title.nextSibling);
        else question.appendChild(panel);
    }

    questions.forEach(addHelp);
    written.forEach(addHelp);

    function park(on) {
        if (quizSection) quizSection.classList.toggle('is-parked', on);
        if (writtenSection) writtenSection.classList.toggle('is-parked', on);
    }

    var enterBtn = null;

    function enterQuiz(anchor) {
        document.body.classList.add('is-quiz');
        park(false);
        if (enterBtn) enterBtn.setAttribute('aria-pressed', 'true');
        var target = anchor ? document.getElementById(anchor) : quizSection;
        if (target && typeof target.scrollIntoView === 'function') {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function leaveQuiz() {
        document.body.classList.remove('is-quiz');
        park(true);
        if (enterBtn) enterBtn.setAttribute('aria-pressed', 'false');
    }

    if (nav && (quizSection || writtenSection)) {
        var oldQuiz = nav.querySelector('a[href="#quiz"]');
        var oldWritten = nav.querySelector('a[href="#discursivas"]');
        if (oldQuiz && oldQuiz.parentElement) oldQuiz.parentElement.hidden = true;
        if (oldWritten && oldWritten.parentElement) oldWritten.parentElement.hidden = true;

        enterBtn = document.createElement('button');
        enterBtn.type = 'button';
        enterBtn.className = 'resumo-nav__enter';
        enterBtn.id = 'resumoQuizEnter';
        enterBtn.setAttribute('aria-pressed', 'false');
        enterBtn.innerHTML =
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>' +
            '<span>Quiz</span>';
        nav.appendChild(enterBtn);
        enterBtn.addEventListener('click', function () {
            enterQuiz(quizSection ? 'quiz' : 'discursivas');
        });

        Array.prototype.forEach.call(nav.querySelectorAll('a[href^="#"]'), function (link) {
            var href = link.getAttribute('href');
            if (href === '#quiz' || href === '#discursivas') return;
            link.addEventListener('click', leaveQuiz);
        });

        if (quizSection) {
            var bar = document.createElement('div');
            bar.className = 'quiz-modebar';
            var back = document.createElement('button');
            back.type = 'button';
            back.className = 'quiz-back';
            back.textContent = 'Voltar ao resumo';
            back.addEventListener('click', function () {
                leaveQuiz();
                if (nav && typeof nav.scrollIntoView === 'function') {
                    nav.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
            bar.appendChild(back);
            quizSection.insertBefore(bar, quizSection.firstChild);
        }

        park(true);
        if (location.hash === '#quiz' || location.hash === '#discursivas') {
            enterQuiz(location.hash.slice(1));
        }
    }
})();
