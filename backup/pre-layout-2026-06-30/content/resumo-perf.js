(function () {
    'use strict';

    function whenQuizVisible(fn) {
        var el = document.getElementById('exercicios-section');
        if (!el) {
            fn();
            return;
        }
        if (!('IntersectionObserver' in window)) {
            fn();
            return;
        }
        var done = false;
        var obs = new IntersectionObserver(function (entries) {
            if (done || !entries[0].isIntersecting) return;
            done = true;
            obs.disconnect();
            fn();
        }, { rootMargin: '320px 0px', threshold: 0 });
        obs.observe(el);
    }

    function initScrollMotion() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        var nodes = document.querySelectorAll(
            'article.topic, .page-header-inner, .toc-chips a, .back-link, .exercise-card, .quiz-question, .quiz-card'
        );
        if (!nodes.length) return;

        if (!('IntersectionObserver' in window)) {
            nodes.forEach(function (el) { el.classList.add('gal-motion-revealed'); });
            return;
        }

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.remove('gal-motion-pending');
                entry.target.classList.add('gal-motion-revealed');
                io.unobserve(entry.target);
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

        nodes.forEach(function (el) {
            el.classList.add('gal-motion-pending');
            io.observe(el);
        });
    }

    window.galileuWhenQuizVisible = whenQuizVisible;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollMotion);
    } else {
        initScrollMotion();
    }
})();
