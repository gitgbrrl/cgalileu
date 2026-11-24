/* =====================================================================
   Colégio Galileu — Página de Avisos
   ===================================================================== */
(function () {
    'use strict';

    var FIM_PROVAS = new Date(2026, 11, 3);

    var countdownNum = document.getElementById('avisoCountdownNum');
    var countdownLabel = document.getElementById('avisoCountdownLabel');
    var tabBar = document.getElementById('avisoTabs');
    var tabs = tabBar ? Array.from(tabBar.querySelectorAll('.tab')) : [];
    var cards = Array.from(document.querySelectorAll('#avisoList .aviso-card'));
    var emptyMsg = document.getElementById('avisoListEmpty');
    var tabPill = null;

    function moveTabPill(animate) {
        if (!tabBar || !tabPill) return;
        var tab = tabBar.querySelector('.tab--active');
        if (!tab || !tab.offsetWidth) return;
        var reduce = window.GalileuMotion && window.GalileuMotion.reduced;
        if (!animate || reduce) {
            tabPill.style.transition = 'none';
            tabPill.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
            tabPill.style.width = tab.offsetWidth + 'px';
            void tabPill.offsetWidth;
            tabPill.style.transition = '';
            return;
        }
        tabPill.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
        tabPill.style.width = tab.offsetWidth + 'px';
    }

    if (tabBar && tabs.length) {
        tabPill = document.createElement('span');
        tabPill.className = 'tabs__pill';
        tabPill.setAttribute('aria-hidden', 'true');
        tabBar.insertBefore(tabPill, tabBar.firstChild);
        if (window.ResizeObserver) {
            var tabObserver = new ResizeObserver(function () { moveTabPill(false); });
            tabObserver.observe(tabBar);
        }
        moveTabPill(false);
    }

    function updateCountdown() {
        if (!countdownNum) return;

        var now = new Date();
        var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        var diff = Math.round((FIM_PROVAS - today) / 86400000);

        if (diff > 0) {
            countdownNum.textContent = diff;
            countdownLabel.textContent = diff === 1 ? 'dia' : 'dias';
        } else if (diff === 0) {
            countdownNum.textContent = 'Hoje';
            countdownLabel.textContent = 'última prova';
        } else {
            countdownNum.textContent = '✓';
            countdownLabel.textContent = 'encerrado';
        }
    }

    function applyFilter(filter, animate) {
        var visible = 0;
        cards.forEach(function (card) {
            var show = filter === 'todos' || card.dataset.avtype === filter;
            card.hidden = !show;
            card.classList.remove('aviso-card--in');
            card.style.animationDelay = '';
            if (show) visible++;
        });
        if (emptyMsg) emptyMsg.hidden = visible !== 0;
        if (!animate || (window.GalileuMotion && window.GalileuMotion.reduced)) return;

        var shown = cards.filter(function (card) { return !card.hidden; });
        void document.getElementById('avisoList').offsetWidth;
        shown.forEach(function (card, index) {
            card.style.animationDelay = (Math.min(index, 6) * 0.04) + 's';
            card.classList.add('aviso-card--in');
        });
        window.setTimeout(function () {
            shown.forEach(function (card) {
                card.classList.remove('aviso-card--in');
                card.style.animationDelay = '';
            });
        }, 520);
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) { t.classList.remove('tab--active'); });
            tab.classList.add('tab--active');
            moveTabPill(true);
            applyFilter(tab.dataset.avfilter || 'todos', true);
        });
    });

    updateCountdown();
    setInterval(updateCountdown, 60000);
})();
