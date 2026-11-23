/* Baixar o resumo em PDF, com o visual da página. */
(function () {
    'use strict';

    var hero = document.querySelector('.resumo-hero__content');
    if (!hero || document.getElementById('resumoPdfBtn')) return;

    var actions = hero.querySelector('.resumo-hero__actions');
    if (!actions) {
        actions = document.createElement('div');
        actions.className = 'resumo-hero__actions';
        hero.appendChild(actions);
    }

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'resumo-btn';
    button.id = 'resumoPdfBtn';
    button.title = 'Salvar este resumo em PDF';
    button.innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M5 21h14"/></svg>' +
        '<span>Baixar PDF</span>';

    actions.appendChild(button);

    var busy = false;
    var previousTitle = '';

    function fileTitle() {
        var heading = document.querySelector('h1');
        var name = heading ? heading.textContent.replace(/\s+/g, ' ').trim() : 'Resumo';
        name = name
            .replace(/:/g, ' - ')
            .replace(/[\\/*?"<>|]+/g, ' ')
            .replace(/\s+/g, ' ')
            .replace(/( - )+/g, ' - ')
            .trim();
        return 'Colégio Galileu - ' + name;
    }

    function warmImages() {
        var images = Array.prototype.slice.call(document.images);
        return Promise.all(images.map(function (img) {
            img.loading = 'eager';
            if (typeof img.decode === 'function') {
                return img.decode().catch(function () {});
            }
            if (img.complete) return Promise.resolve();
            return new Promise(function (done) {
                img.addEventListener('load', done, { once: true });
                img.addEventListener('error', done, { once: true });
            });
        }));
    }

    function restore() {
        busy = false;
        button.disabled = false;
        button.removeAttribute('aria-busy');
        var label = button.querySelector('span');
        if (label) label.textContent = 'Baixar PDF';
        if (previousTitle) document.title = previousTitle;
        window.removeEventListener('afterprint', restore);
    }

    button.addEventListener('click', function () {
        if (busy) return;
        busy = true;
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
        var label = button.querySelector('span');
        if (label) label.textContent = 'Preparando…';
        previousTitle = document.title;
        document.title = fileTitle();

        var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
        Promise.all([warmImages(), fonts]).then(function () {
            window.addEventListener('afterprint', restore);
            window.print();
        }).catch(restore);
    });
})();
