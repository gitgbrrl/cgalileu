/* =====================================================================
   Colégio Galileu — Página de Avisos
   ===================================================================== */
(function () {
    'use strict';

    var NR_START = new Date(2026, 7, 19);

    var countdownNum = document.getElementById('avisoCountdownNum');
    var countdownLabel = document.getElementById('avisoCountdownLabel');
    var tabs = document.querySelectorAll('#avisoTabs .tab');
    var cards = Array.from(document.querySelectorAll('#avisoList .aviso-card'));
    var emptyMsg = document.getElementById('avisoListEmpty');

    function updateCountdown() {
        if (!countdownNum) return;

        var now = new Date();
        var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        var diff = Math.round((NR_START - today) / 86400000);

        if (diff > 0) {
            countdownNum.textContent = diff;
            countdownLabel.textContent = diff === 1 ? 'dia' : 'dias';
        } else if (diff === 0) {
            countdownNum.textContent = 'Hoje';
            countdownLabel.textContent = 'começa';
        } else {
            countdownNum.textContent = '✓';
            countdownLabel.textContent = 'concluído';
        }
    }

    function applyFilter(filter) {
        var visible = 0;
        cards.forEach(function (card) {
            var show = filter === 'todos' || card.dataset.avtype === filter;
            card.hidden = !show;
            if (show) visible++;
        });
        if (emptyMsg) emptyMsg.hidden = visible !== 0;
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) { t.classList.remove('tab--active'); });
            tab.classList.add('tab--active');
            applyFilter(tab.dataset.avfilter || 'todos');
        });
    });

    updateCountdown();
    setInterval(updateCountdown, 60000);
})();
