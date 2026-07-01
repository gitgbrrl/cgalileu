/* =====================================================================
   Colégio Galileu — Animações e skeleton helpers
   ===================================================================== */
(function () {
    'use strict';

    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function playViewEnter(viewEl) {
        if (!viewEl || reducedMotion) return;
        viewEl.classList.remove('view--enter');
        void viewEl.offsetWidth;
        viewEl.classList.add('view--enter');
    }

    function onViewChange(viewName) {
        var view = document.querySelector('.view[data-view="' + viewName + '"]');
        playViewEnter(view);
    }

    function pulse(el, className) {
        if (!el || reducedMotion) return;
        el.classList.remove(className);
        void el.offsetWidth;
        el.classList.add(className);
    }

    window.GalileuMotion = {
        playViewEnter: playViewEnter,
        onViewChange: onViewChange,
        pulse: pulse,
        reduced: reducedMotion
    };

    document.addEventListener('DOMContentLoaded', function () {
        var active = document.querySelector('.view.view--active');
        if (active) {
            requestAnimationFrame(function () {
                playViewEnter(active);
            });
        }
    });
})();
