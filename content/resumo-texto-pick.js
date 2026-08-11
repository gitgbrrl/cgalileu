/* =====================================================================
   Colégio Galileu — Seletor de textos de exemplo nos resumos
   ===================================================================== */
(function () {
    'use strict';

    var root = document.getElementById('textoPick');
    if (!root) return;

    var tabs = Array.prototype.slice.call(root.querySelectorAll('.texto-pick__tab'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[data-texto-panel]'));

    function showText(id) {
        tabs.forEach(function (tab) {
            var active = tab.getAttribute('data-texto') === id;
            tab.classList.toggle('texto-pick__tab--active', active);
            tab.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        panels.forEach(function (panel) {
            var match = panel.getAttribute('data-texto-panel') === id;
            if (match) {
                panel.removeAttribute('hidden');
            } else {
                panel.setAttribute('hidden', '');
            }
        });
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            showText(tab.getAttribute('data-texto'));
        });
    });
})();
