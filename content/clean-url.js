/* URLs limpas dos resumos: /provas/matematica (assets em /content/) */
(function () {
    'use strict';

    var path = window.location.pathname;
    var segments = path.split('/').filter(Boolean);
    var githubIo = /\.github\.io$/i.test(window.location.hostname);
    var siteRoot = githubIo && segments.length ? '/' + segments[0] : '';

    var subject = null;
    var contentIdx = segments.lastIndexOf('content');
    var provasIdx = segments.lastIndexOf('provas');

    if (contentIdx !== -1 && segments[contentIdx + 1]) {
        subject = segments[contentIdx + 1].replace(/\.html$/i, '');
    } else if (provasIdx !== -1 && segments[provasIdx + 1]) {
        var maybe = segments[provasIdx + 1].replace(/\.html$/i, '');
        if (maybe && maybe.indexOf('.') === -1) subject = maybe;
    }

    if (!subject) {
        if (/\.html$/i.test(path)) {
            history.replaceState(null, '', path.replace(/\.html$/i, '') + window.location.search + window.location.hash);
        }
        return;
    }

    var pretty = siteRoot + '/provas/' + subject;
    var currentPretty = path.replace(/\/$/, '').replace(/\.html$/i, '');
    if (currentPretty !== pretty) {
        history.replaceState(null, '', pretty + window.location.search + window.location.hash);
    }

    var contentBase = siteRoot + '/content/';
    var base = document.querySelector('base');
    if (!base) {
        base = document.createElement('base');
        document.head.insertBefore(base, document.head.firstChild);
    }
    base.href = contentBase;

    document.addEventListener('click', function (e) {
        var link = e.target.closest('a[href^="#"]');
        if (!link) return;

        var hash = link.getAttribute('href');
        if (!hash || hash === '#') return;

        e.preventDefault();
        var id = hash.slice(1);
        var target = document.getElementById(id);
        history.pushState(null, '', pretty + hash);
        if (target && typeof target.scrollIntoView === 'function') {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
})();
