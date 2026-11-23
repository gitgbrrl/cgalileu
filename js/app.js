/* =====================================================================
   Colégio Galileu — Navegação SPA + comportamentos gerais
   Tudo em um único index.html com views ocultas/visíveis.
   ===================================================================== */
(function () {
    'use strict';

    var VIEW_IDS = [
        'inicio', 'horarios', 'provas', 'atividades', 'avisos',
        'calendario', 'biblioteca', 'frequencia', 'financeiro'
    ];

    var VIEW_TITLES = {
        inicio: 'Início',
        horarios: 'Horários',
        provas: 'Provas',
        atividades: 'Atividades',
        avisos: 'Avisos',
        calendario: 'Calendário',
        biblioteca: 'Biblioteca',
        frequencia: 'Frequência',
        financeiro: 'Financeiro'
    };

    function recoverGhPagesRoute() {
        var loc = window.location;
        if (loc.search.length <= 1 || loc.search.charAt(1) !== '/') return;

        var decoded = loc.search.slice(1).split('&').map(function (part) {
            return part.replace(/~and~/g, '&');
        }).join('?');

        var path = loc.pathname.replace(/\/$/, '') + decoded + loc.hash;
        history.replaceState(null, '', path);
    }

    function stripIndexHtmlFromUrl() {
        if (!/\/index\.html$/i.test(window.location.pathname)) return;

        var path = window.location.pathname.replace(/\/index\.html$/i, '') || '/';
        history.replaceState(null, '', path + window.location.search + window.location.hash);
    }

    function normalizePathname(pathname) {
        var path = pathname.replace(/\/index\.html$/i, '');
        if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
        return path || '/';
    }

    function getSiteRootSegments(segments) {
        /* Em GitHub Pages (projeto), o 1º segmento é o nome do repo */
        if (segments.length && VIEW_IDS.indexOf(segments[0]) === -1 && segments[0] !== 'content') {
            return [segments[0]];
        }
        return [];
    }

    function getRouteContext() {
        var segments = normalizePathname(window.location.pathname).split('/').filter(Boolean);
        var rootSegments = getSiteRootSegments(segments);
        var routeSegments = segments.slice(rootSegments.length);
        var view = 'inicio';

        if (routeSegments[0] && VIEW_IDS.indexOf(routeSegments[0]) !== -1) {
            view = routeSegments[0];
        }

        return {
            view: view,
            base: rootSegments.length ? '/' + rootSegments.join('/') + '/' : '/'
        };
    }

    var routeContext = getRouteContext();

    function buildUrl(view) {
        if (view === 'inicio') {
            return routeContext.base === '/' ? '/' : routeContext.base.replace(/\/$/, '') + '/';
        }

        if (routeContext.base === '/') return '/' + view;
        return routeContext.base.replace(/\/$/, '') + '/' + view;
    }

    function pathsMatch(view) {
        return normalizePathname(window.location.pathname) === normalizePathname(buildUrl(view));
    }

    const views = document.querySelectorAll('.view');
    const navItems = document.querySelectorAll('.nav__item');
    const chatOverlay = document.getElementById('chatOverlay');
    const chatBackdrop = document.getElementById('chatBackdrop');
    const chatClose = document.getElementById('chatClose');
    const chatInput = document.getElementById('chatInput');

    function showView(name, options) {
        options = options || {};
        if (VIEW_IDS.indexOf(name) === -1) name = 'inicio';

        closeChat();
        if (typeof window.closeUtils === 'function') window.closeUtils();
        if (typeof window.closeDicas === 'function') window.closeDicas();
        if (typeof window.closeSuporte === 'function') window.closeSuporte();
        views.forEach(function (v) {
            v.classList.toggle('view--active', v.dataset.view === name);
        });
        navItems.forEach(function (item) {
            item.classList.toggle('nav__item--active', item.dataset.page === name);
        });
        window.scrollTo(0, 0);
        document.title = 'Colégio Galileu — ' + (VIEW_TITLES[name] || name);
        if (window.GalileuMotion) window.GalileuMotion.onViewChange(name);

        if (!options.skipHistory && !pathsMatch(name)) {
            var method = options.replace ? 'replaceState' : 'pushState';
            history[method]({ view: name }, '', buildUrl(name));
        }
    }

    window.showGalileuView = showView;

    function openChat() {
        if (!chatOverlay) return;
        chatOverlay.classList.add('chat-overlay--open');
        chatOverlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('chat-open');
        if (chatInput && !chatOverlay.classList.contains('chat-overlay--maintenance')) {
            chatInput.focus();
        }
    }

    function closeChat() {
        if (!chatOverlay) return;
        chatOverlay.classList.remove('chat-overlay--open');
        chatOverlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('chat-open');
    }

    window.openChat = openChat;
    window.closeChat = closeChat;

    /* Navegação pela sidebar */
    navItems.forEach(function (item) {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            showView(item.dataset.page);
        });
    });

    /* Toast genérico (funcionalidades ainda não disponíveis) */
    var globalToast = document.getElementById('globalToast');
    var globalToastTimer;

    function showGlobalToast(msg) {
        if (!globalToast) return;
        globalToast.textContent = msg;
        globalToast.classList.add('utils-toast--show');
        clearTimeout(globalToastTimer);
        globalToastTimer = setTimeout(function () {
            globalToast.classList.remove('utils-toast--show');
        }, 2800);
    }

    /* Delegação global de cliques */
    document.addEventListener('click', function (e) {
        /* 0) Funcionalidades ainda não disponíveis */
        var unavailable = e.target.closest('[data-unavailable]');
        if (unavailable) {
            e.preventDefault();
            e.stopImmediatePropagation();
            showGlobalToast(unavailable.dataset.unavailable + ' está indisponível no momento.');
            return;
        }

        /* 1) Abrir chat (overlay — não troca de página) */
        var openChatBtn = e.target.closest('[data-goto="chat"]');
        if (openChatBtn) {
            e.preventDefault();
            e.stopImmediatePropagation();
            openChat();
            return;
        }

        /* 2) Links com data-goto (navega para outra view) */
        var goto = e.target.closest('[data-goto]');
        if (goto) {
            e.preventDefault();
            e.stopImmediatePropagation();
            showView(goto.dataset.goto);
            return;
        }

        /* 3) Botão voltar (retorna para início) */
        var back = e.target.closest('.page-head__back');
        if (back) {
            e.preventDefault();
            showView('inicio');
            return;
        }

        /* 4) Links fantasma (sem destino) */
        var phantom = e.target.closest('a[href="#"]');
        if (phantom) {
            e.preventDefault();
        }
    });

    if (chatClose) chatClose.addEventListener('click', closeChat);
    if (chatBackdrop) chatBackdrop.addEventListener('click', closeChat);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeChat();
            if (typeof window.closeUtils === 'function') window.closeUtils();
            if (typeof window.closeDicas === 'function') window.closeDicas();
            if (typeof window.closeSuporte === 'function') window.closeSuporte();
            if (window.GalileuProvas && typeof window.GalileuProvas.closeResumoPick === 'function') {
                window.GalileuProvas.closeResumoPick();
            }
        }
    });

    /* ---- Filtros e busca de provas ---- */
    const tabs = document.querySelectorAll('#provaTabs .tab');
    const search = document.getElementById('provaSearch');
    const provas = Array.from(document.querySelectorAll('.prova'));
    const groups = Array.from(document.querySelectorAll('.tl-group'));
    const empty = document.getElementById('timelineEmpty');
    let activeFilter = 'todos';

    function applyFilters() {
        const term = search ? search.value.trim() : '';
        let visibleCount = 0;

        provas.forEach(function (prova) {
            const status = prova.dataset.status || '';
            const matchStatus = activeFilter === 'todos' || status === activeFilter;
            const found = window.GalileuBusca
                ? window.GalileuBusca.match(prova, term)
                : { ok: term === '' || (prova.dataset.subject || '').toLowerCase().indexOf(term.toLowerCase()) !== -1, snippet: '' };
            const show = matchStatus && found.ok;
            prova.hidden = !show;
            if (window.GalileuBusca) window.GalileuBusca.showHit(prova, show ? found.snippet : '');
            if (show) visibleCount++;
        });

        groups.forEach(function (group) {
            group.hidden = !group.querySelector('.prova:not([hidden])');
        });

        if (empty) {
            empty.hidden = visibleCount !== 0;
            empty.textContent = term
                ? 'Nenhuma prova encontrada para “' + term + '”.'
                : 'Nenhuma prova encontrada.';
        }
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) { t.classList.remove('tab--active'); });
            tab.classList.add('tab--active');
            activeFilter = tab.dataset.filter || 'todos';
            applyFilters();
        });
    });

    if (search) search.addEventListener('input', applyFilters);

    document.addEventListener('galileu:provas-updated', applyFilters);
    document.addEventListener('galileu:busca-ready', applyFilters);

    recoverGhPagesRoute();
    stripIndexHtmlFromUrl();

    /* /provas/matematica ou /content/matematica → arquivo do resumo */
    (function redirectSubjectRoute() {
        var segments = window.location.pathname.split('/').filter(Boolean);
        var rootSegments = getSiteRootSegments(segments);
        var routeSegments = segments.slice(rootSegments.length);
        var subject = null;

        if (routeSegments[0] === 'provas' && routeSegments[1] && VIEW_IDS.indexOf(routeSegments[1]) === -1) {
            subject = routeSegments[1].replace(/\.html$/i, '');
        } else if (routeSegments[0] === 'content' && routeSegments[1]) {
            subject = routeSegments[1].replace(/\.html$/i, '');
        }

        if (!subject || subject.indexOf('.') !== -1) return;

        var prefix = rootSegments.length ? '/' + rootSegments.join('/') : '';
        window.location.replace(prefix + '/content/' + subject + '.html');
    })();

    routeContext = getRouteContext();
    showView(routeContext.view, { replace: true, skipHistory: true });

    navItems.forEach(function (item) {
        if (item.dataset.page) item.setAttribute('href', buildUrl(item.dataset.page));
    });

    window.addEventListener('popstate', function () {
        routeContext = getRouteContext();
        showView(routeContext.view, { skipHistory: true });
    });
})();
