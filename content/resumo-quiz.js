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
})();
