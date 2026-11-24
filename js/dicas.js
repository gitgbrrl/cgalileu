/* =====================================================================
   Colégio Galileu — Dicas de estudo (tela cheia)
   ===================================================================== */
(function () {
    'use strict';

    var overlay = document.getElementById('dicasOverlay');
    var backdrop = document.getElementById('dicasBackdrop');
    var closeBtn = document.getElementById('dicasClose');
    var body = document.getElementById('dicasBody');
    var nav = document.getElementById('dicasNav');
    var navItems = nav ? Array.prototype.slice.call(nav.querySelectorAll('.dicas-nav__item')) : [];
    var groups = Array.prototype.slice.call(document.querySelectorAll('.dicas-group[id]'));

    function offsetInBody(el) {
        return el.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop;
    }

    function setActiveNav(id) {
        navItems.forEach(function (item) {
            item.classList.toggle('dicas-nav__item--active', item.getAttribute('href') === '#' + id);
        });
    }

    function syncActiveNav() {
        if (!body || !groups.length) return;
        var active = groups[0].id;
        var marker = 140;

        groups.forEach(function (group) {
            if (offsetInBody(group) - marker <= body.scrollTop) active = group.id;
        });

        setActiveNav(active);
    }

    function openDicas(anchorId) {
        if (!overlay) return;
        if (typeof window.closeChat === 'function') window.closeChat();
        if (typeof window.closeUtils === 'function') window.closeUtils();

        overlay.classList.add('dicas-overlay--open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('dicas-open');

        var target = anchorId ? document.getElementById(anchorId) : null;
        if (body) body.scrollTop = 0;
        if (target) {
            setActiveNav(target.id);
            window.requestAnimationFrame(function () {
                if (body) body.scrollTop = Math.max(0, offsetInBody(target) - 12);
            });
        } else {
            setActiveNav('dicas-tempo');
        }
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
    if (body) body.addEventListener('scroll', syncActiveNav);

    if (nav) {
        nav.addEventListener('click', function (e) {
            var link = e.target.closest('a[href^="#"]');
            if (!link || !body) return;
            e.preventDefault();

            var target = document.querySelector(link.getAttribute('href'));
            if (!target) return;

            setActiveNav(target.id);
            body.scrollTo({
                top: Math.max(0, offsetInBody(target) - 12),
                behavior: 'smooth'
            });
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay && overlay.classList.contains('dicas-overlay--open')) {
            closeDicas();
        }
    });

    window.openDicas = openDicas;
    window.closeDicas = closeDicas;
})();
