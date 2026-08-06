/* Remove .html da URL dos resumos (URLs limpas) */
(function () {
    'use strict';

    var path = window.location.pathname;
    if (!/\.html$/i.test(path)) return;

    var clean = path.replace(/\.html$/i, '');
    if (!clean) clean = '/';
    history.replaceState(null, '', clean + window.location.search + window.location.hash);
})();
