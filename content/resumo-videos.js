/* Painel de vídeos dos resumos — player + playlist */
(function () {
    'use strict';

    var panel = document.getElementById('videos');
    var toggle = document.getElementById('videoToggle');
    var body = document.getElementById('videoPanelBody');
    var player = document.getElementById('videoPlayer');
    var grid = document.getElementById('videoGrid');
    var nowEl = document.getElementById('videoNow');
    var hint = panel ? panel.querySelector('.video-panel__hint') : null;

    if (!panel || !toggle || !body || !player || !grid) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-video-id]'));
    var count = cards.length;
    var placeholderHtml =
        '<div class="video-player__placeholder" id="videoPlaceholder">' +
            '<span aria-hidden="true">▶</span>' +
            'Escolha um vídeo na playlist para assistir aqui' +
        '</div>';

    function hintText(open) {
        if (count === 1) return open ? '1 vídeo · toque para recolher' : '1 vídeo · toque para expandir';
        return (open ? count + ' vídeos · toque para recolher' : count + ' vídeos · toque para expandir');
    }

    function setOpen(open) {
        panel.classList.toggle('video-panel--open', open);
        body.hidden = !open;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (hint) hint.textContent = hintText(open);

        if (!open) {
            player.innerHTML = placeholderHtml;
            cards.forEach(function (item) {
                item.classList.remove('video-row--active', 'video-card--active');
            });
            if (nowEl) {
                nowEl.innerHTML = 'Nenhum vídeo selecionado<span>Toque em um item da playlist</span>';
            }
        }
    }

    function openVideos() {
        setOpen(true);
        if (typeof panel.scrollIntoView === 'function') {
            panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function playVideo(card) {
        var id = card.getAttribute('data-video-id');
        var title = card.getAttribute('data-video-title') || 'Vídeo de estudo';
        var topic = card.getAttribute('data-video-topic') || '';
        if (!id) return;

        setOpen(true);

        cards.forEach(function (item) {
            var on = item === card;
            item.classList.toggle('video-row--active', on);
            item.classList.toggle('video-card--active', on);
        });

        if (nowEl) {
            nowEl.innerHTML = title + (topic ? '<span>' + topic + '</span>' : '');
        }

        player.innerHTML =
            '<iframe src="https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0"' +
            ' title="' + title.replace(/"/g, '&quot;') + '"' +
            ' allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"' +
            ' allowfullscreen loading="lazy"></iframe>';

        if (typeof player.scrollIntoView === 'function') {
            player.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    toggle.addEventListener('click', function () {
        setOpen(body.hidden);
    });

    document.querySelectorAll('[data-open-videos]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            openVideos();
        });
    });

    document.querySelectorAll('a[href="#videos"]').forEach(function (link) {
        link.addEventListener('click', function () {
            setOpen(true);
        });
    });

    cards.forEach(function (card) {
        card.addEventListener('click', function () {
            playVideo(card);
        });
    });

    if (window.location.hash === '#videos') setOpen(true);
})();
