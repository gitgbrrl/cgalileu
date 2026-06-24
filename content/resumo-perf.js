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

    window.galileuWhenQuizVisible = whenQuizVisible;
})();
