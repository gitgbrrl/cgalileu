/* =====================================================================
   Colégio Galileu — Navegação SPA + comportamentos gerais
   Tudo em um único index.html com views ocultas/visíveis.
   ===================================================================== */
(function () {
    'use strict';

    const views = document.querySelectorAll('.view');
    const navItems = document.querySelectorAll('.nav__item');
    const chatOverlay = document.getElementById('chatOverlay');
    const chatBackdrop = document.getElementById('chatBackdrop');
    const chatClose = document.getElementById('chatClose');
    const chatInput = document.getElementById('chatInput');

    function showView(name) {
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
        document.title = 'Colégio Galileu — ' + (name.charAt(0).toUpperCase() + name.slice(1));
        if (window.GalileuMotion) window.GalileuMotion.onViewChange(name);
    }

    function openChat() {
        if (!chatOverlay) return;
        chatOverlay.classList.add('chat-overlay--open');
        chatOverlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('chat-open');
        if (chatInput) chatInput.focus();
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
        const term = (search ? search.value : '').trim().toLowerCase();
        let visibleCount = 0;

        provas.forEach(function (prova) {
            const status = prova.dataset.status || '';
            const subject = prova.dataset.subject || '';
            const matchStatus = activeFilter === 'todos' || status === activeFilter;
            const matchSearch = term === '' || subject.indexOf(term) !== -1;
            const show = matchStatus && matchSearch;
            prova.hidden = !show;
            if (show) visibleCount++;
        });

        groups.forEach(function (group) {
            group.hidden = !group.querySelector('.prova:not([hidden])');
        });

        if (empty) empty.hidden = visibleCount !== 0;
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
})();
