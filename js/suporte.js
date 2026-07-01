/* =====================================================================
   Colégio Galileu — Suporte via WhatsApp
   ===================================================================== */
(function () {
    'use strict';

    var WHATSAPP_URL = 'https://wa.me/5535998432218';

    var overlay = document.getElementById('suporteOverlay');
    var backdrop = document.getElementById('suporteBackdrop');
    var closeBtn = document.getElementById('suporteClose');
    var whatsappBtn = document.getElementById('suporteWhatsappBtn');

    function openSuporte() {
        if (!overlay) return;
        if (typeof window.closeChat === 'function') window.closeChat();
        if (typeof window.closeUtils === 'function') window.closeUtils();
        if (typeof window.closeDicas === 'function') window.closeDicas();

        overlay.classList.add('suporte-overlay--open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('suporte-open');

        if (closeBtn) closeBtn.focus();
    }

    function closeSuporte() {
        if (!overlay) return;
        overlay.classList.remove('suporte-overlay--open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('suporte-open');
    }

    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-open-suporte]')) {
            e.preventDefault();
            e.stopImmediatePropagation();
            openSuporte();
        }
    }, true);

    if (closeBtn) closeBtn.addEventListener('click', closeSuporte);
    if (backdrop) backdrop.addEventListener('click', closeSuporte);

    if (whatsappBtn) {
        whatsappBtn.href = WHATSAPP_URL;
        whatsappBtn.addEventListener('click', function () {
            closeSuporte();
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay && overlay.classList.contains('suporte-overlay--open')) {
            closeSuporte();
        }
    });

    window.openSuporte = openSuporte;
    window.closeSuporte = closeSuporte;
})();
