/* =====================================================================
   Colégio Galileu — Quiz interativo dos resumos
   Funciona em qualquer página de resumo que tenha #quizList
   ===================================================================== */
(function () {
    'use strict';

    var list = document.getElementById('quizList');
    if (!list) return;

    var questions = Array.prototype.slice.call(list.querySelectorAll('.quiz-q'));
    var checkBtn = document.getElementById('quizCheckBtn');
    var resetBtn = document.getElementById('quizResetBtn');
    var resultEl = document.getElementById('quizResult');
    var scoreNumEl = document.getElementById('quizScoreNum');
    var totalNumEl = document.getElementById('quizTotalNum');
    var graded = false;

    if (totalNumEl) totalNumEl.textContent = questions.length;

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

    function gradeQuiz() {
        var score = 0;

        questions.forEach(function (question) {
            var answer = question.dataset.answer;
            var selected = question.dataset.selected;
            var opts = Array.prototype.slice.call(question.querySelectorAll('.quiz-q__opt'));

            opts.forEach(function (opt) {
                opt.disabled = true;
                if (opt.dataset.opt === answer) {
                    opt.classList.add('quiz-q__opt--correct');
                } else if (selected && opt.dataset.opt === selected) {
                    opt.classList.add('quiz-q__opt--wrong');
                }
            });

            if (selected === answer) score++;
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

        if (resultEl) resultEl.hidden = true;
        if (checkBtn) checkBtn.hidden = false;
        if (resetBtn) resetBtn.hidden = true;
    }

    if (checkBtn) checkBtn.addEventListener('click', gradeQuiz);
    if (resetBtn) resetBtn.addEventListener('click', resetQuiz);
})();
