/* =====================================================================
   Colégio Galileu — Frequência (presença por matéria)
   ===================================================================== */
(function () {
    'use strict';

    var SUBJECTS = [
        { name: 'Matemática', emoji: '➕', presencas: 42, total: 45 },
        { name: 'Português', emoji: '📖', presencas: 40, total: 45 },
        { name: 'Física', emoji: '🧲', presencas: 38, total: 42 },
        { name: 'Química', emoji: '⚗️', presencas: 39, total: 42 },
        { name: 'Biologia', emoji: '🔬', presencas: 41, total: 42 },
        { name: 'História', emoji: '🏛️', presencas: 36, total: 40 },
        { name: 'Geografia', emoji: '🌎', presencas: 37, total: 40 },
        { name: 'Inglês', emoji: '🌐', presencas: 35, total: 38 },
        { name: 'Filosofia', emoji: '🧠', presencas: 30, total: 36 },
        { name: 'Educação Física', emoji: '🏃', presencas: 33, total: 40 }
    ];

    function classify(percent) {
        if (percent >= 85) return { label: 'Boa', className: 'freq-row--boa' };
        if (percent >= 75) return { label: 'Atenção', className: 'freq-row--atencao' };
        return { label: 'Crítica', className: 'freq-row--critica' };
    }

    function renderList() {
        var list = document.getElementById('freqList');
        if (!list) return;

        var totalAulas = 0;
        var totalPresencas = 0;

        var rows = SUBJECTS.map(function (subject) {
            totalAulas += subject.total;
            totalPresencas += subject.presencas;

            var percent = Math.round((subject.presencas / subject.total) * 100);
            var status = classify(percent);

            return '<article class="freq-row ' + status.className + '">' +
                '<div class="freq-row__subject">' +
                    '<span class="freq-row__emoji">' + subject.emoji + '</span>' +
                    '<span class="freq-row__name">' + subject.name + '</span>' +
                '</div>' +
                '<div class="freq-row__bar"><span class="freq-row__bar-fill" style="width:' + percent + '%"></span></div>' +
                '<div class="freq-row__count">' + subject.presencas + '/' + subject.total + '</div>' +
                '<div class="freq-row__percent">' + percent + '%</div>' +
                '<span class="freq-row__badge">' + status.label + '</span>' +
            '</article>';
        });

        list.innerHTML = rows.join('');

        var totalFaltas = totalAulas - totalPresencas;
        var totalPercent = totalAulas ? Math.round((totalPresencas / totalAulas) * 100) : 0;

        var totalNum = document.getElementById('freqTotalNum');
        var presencasNum = document.getElementById('freqPresencasNum');
        var faltasNum = document.getElementById('freqFaltasNum');
        var percentNum = document.getElementById('freqPercentNum');

        if (totalNum) totalNum.textContent = totalAulas;
        if (presencasNum) presencasNum.textContent = totalPresencas;
        if (faltasNum) faltasNum.textContent = totalFaltas;
        if (percentNum) percentNum.textContent = totalPercent + '%';
    }

    renderList();
})();
