/* =====================================================================
   Colégio Galileu — Dicas de estudo (tela cheia)
   ===================================================================== */
(function () {
    'use strict';

    var overlay = document.getElementById('dicasOverlay');
    var backdrop = document.getElementById('dicasBackdrop');
    var closeBtn = document.getElementById('dicasClose');
    var body = document.getElementById('dicasBody');

    function openDicas() {
        if (!overlay) return;
        if (typeof window.closeChat === 'function') window.closeChat();
        if (typeof window.closeUtils === 'function') window.closeUtils();

        overlay.classList.add('dicas-overlay--open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('dicas-open');

        if (body) body.scrollTop = 0;
        if (closeBtn) closeBtn.focus();
    }

    function closeDicas() {
        if (!overlay) return;
        overlay.classList.remove('dicas-overlay--open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('dicas-open');
    }

    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-open-dicas]')) {
            e.preventDefault();
            e.stopImmediatePropagation();
            openDicas();
        }
    }, true);

    if (closeBtn) closeBtn.addEventListener('click', closeDicas);
    if (backdrop) backdrop.addEventListener('click', closeDicas);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay && overlay.classList.contains('dicas-overlay--open')) {
            closeDicas();
        }
    });

    window.openDicas = openDicas;
    window.closeDicas = closeDicas;
})();
