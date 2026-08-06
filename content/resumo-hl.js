/**

 * Ilustração do cabeçalho (lado direito), no estilo História: folha + selo temático + legenda.

 * Ative com <html data-header-art="biologia"> … (ver chaves em ARTS).

 * História e páginas sem o atributo não são alteradas.

 */

(function () {

    'use strict';



    function paper() {

        return (

            '<rect x="32" y="22" width="76" height="96" rx="8" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.25"/>' +

            '<path d="M48 42h36M48 52h48M48 62h42M48 72h38M48 82h44" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" opacity="0.32"/>' +

            '<circle cx="70" cy="108" r="18" fill="#ffffff" stroke="currentColor" stroke-width="2"/>' +

            '<path d="M118 54l14-8 8 26-36 44-42-42 36-42 20 22z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'

        );

    }



    var ARTS = {

        biologia: {

            caption: 'Biomoléculas: proteínas, DNA/RNA, energia no corpo.',

            glyph:

                '<path d="M62 104q4-5 8-3t8-3 8 3M62 112q4 5 8 3t8 3 8-3" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"/>' +

                '<path d="M64 100v16M76 100v16" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity="0.7"/>',

        },

        quimica: {

            caption: 'Estrutura atômica: modelos, partículas e semelhanças.',

            glyph:

                '<path d="M66 99h8v2h-8zM70 96v3" stroke="currentColor" stroke-width="1.8" fill="none"/>' +

                '<path d="M65 101c0 0-2 6-2 11h14c0-5-2-11-2-11" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/>' +

                '<path d="M65 112h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',

        },

        ingles: {

            caption: 'Língua inglesa: vocabulário, estruturas e leitura.',

            glyph:

                '<path d="M64 102h12v10H64zM64 105h12" stroke="currentColor" stroke-width="1.75" fill="none"/>' +

                '<path d="M68 100v-2h4v2" stroke="currentColor" stroke-width="1.5" fill="none"/>',

        },

        literatura: {

            caption: 'Leitura literária: obras, contexto e interpretação.',

            glyph:

                '<path d="M64 100c0-1 3-2 6-2s6 1 6 2v12c-3-1-4-1-6-1s-3 0-6 1V100z" stroke="currentColor" stroke-width="1.6" fill="currentColor" fill-opacity="0.08"/>' +

                '<path d="M76 100c0-1-3-2-6-2s-6 1-6 2v12c3-1 4-1 6-1s3 0 6 1V100z" stroke="currentColor" stroke-width="1.6" fill="currentColor" fill-opacity="0.08"/>',

        },

        geografia: {

            caption: 'Europa: regiões, climas, UE, Brexit e população envelhecida.',

            glyph:

                '<circle cx="70" cy="108" r="9" stroke="currentColor" stroke-width="1.7" fill="none"/>' +

                '<path d="M61 108h18M70 99v18" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>' +

                '<circle cx="70" cy="108" r="2.5" fill="currentColor"/>',

        },

        redacao: {

            caption: 'Produção de texto: tese, argumentos e revisão.',

            glyph:

                '<path d="M63 101h14v11H63zM65 118h10" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +

                '<path d="M63 104h14M63 107h10M63 110h12" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" opacity="0.45"/>',

        },

        fisica: {

            caption: 'Luz: espectro, fenômenos, cores RGB/CMYK e quiz.',

            glyph:

                '<path d="M62 112c2-8 6-14 8-14s6 6 8 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +

                '<path d="M66 100l8 6M74 100l-8 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>',

        },

        filosofia: {

            caption: 'Filosofia: conhecimento, verdade e modos de julgar.',

            glyph:

                '<path d="M65 100h10v12H65zM68 97v3M72 97v3" stroke="currentColor" stroke-width="1.65" fill="none"/>' +

                '<path d="M68 104h4M70 102v4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',

        },

        portugues: {

            caption: 'Língua portuguesa: norma, leitura e escrita.',

            glyph:

                '<path d="M63 100c3-2 7-2 10 0v12c-3-1.5-7-1.5-10 0V100z" stroke="currentColor" stroke-width="1.7" fill="currentColor" fill-opacity="0.07"/>' +

                '<path d="M66 104h7M66 107h5" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" opacity="0.5"/>',

        },

        matematica: {

            caption: 'Equações do 2º grau: Bhaskara, Girard e contas para treinar.',

            glyph:

                '<path d="M62 114L70 102l8 12" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>' +

                '<path d="M63 106h14M63 110h14" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" opacity="0.45"/>',

        },

    };



    function render(key) {

        var art = ARTS[key];

        if (!art) return;

        var mount = document.querySelector('.page-header-visual');

        if (!mount) return;



        var svgInner = paper() + art.glyph;

        mount.innerHTML =

            '<svg class="page-header-visual__svg" viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +

            svgInner +

            '</svg>' +

            '<p class="page-header-visual__caption">' +

            art.caption.replace(/</g, '&lt;').replace(/>/g, '&gt;') +

            '</p>';

        mount.setAttribute('aria-hidden', 'true');

    }



    var key = document.documentElement.getAttribute('data-header-art');

    if (!key || !ARTS[key]) return;



    if (document.readyState === 'loading') {

        document.addEventListener('DOMContentLoaded', function () {

            render(key);

        });

    } else {

        render(key);

    }

})();



/**

 * Grifos persistidos por página (localStorage). Requer #hl-toolbar, #hl-root, #exercicios-section opcional.

 */

(function () {

    'use strict';



    var PAGE_MATCH = location.pathname.match(/\/(?:provas|content)\/([^/]+?)(?:\.html)?\/?$/i)
        || location.pathname.match(/\/([^/]+?)(?:\.html)?\/?$/i);

    var PAGE_KEY = (PAGE_MATCH ? PAGE_MATCH[1] : 'pagina').toLowerCase();
    if (PAGE_KEY === 'content' || PAGE_KEY === 'provas') PAGE_KEY = 'pagina';

    var LS_KEY = 'galileu_resumo_highlights_v1_' + PAGE_KEY;



    function hlRoot() {

        return document.getElementById('hl-root');

    }



    function assignParagraphIds() {

        var root = hlRoot();

        if (!root) return;

        var sel = [

            'article.topic p',

            'article.topic li',

            'article.topic h2',

            'article.topic h3',

            'article.topic h4',

            'article.topic .callout.callout--note',

            'article.topic .panel p',

            'article.topic .info-box',

            'article.topic .tip-box',

            'article.topic .step-box'

        ].join(', ');

        var i = 0;

        root.querySelectorAll(sel).forEach(function (el) {

            el.setAttribute('data-pid', 'h-' + (i++));

        });

    }



    function rgbToHex(rgb) {

        if (!rgb || typeof rgb !== 'string') return '#fff59d';

        rgb = rgb.trim();

        if (rgb.charAt(0) === '#') {

            if (rgb.length === 9) return rgb.slice(0, 7);

            return rgb;

        }

        var m = rgb.match(/rgba?\s*\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);

        if (!m) return '#fff59d';

        var hex = function (x) {

            return Math.round(Number(x)).toString(16).padStart(2, '0');

        };

        return '#' + hex(m[1]) + hex(m[2]) + hex(m[3]);

    }



    function offsetOfSpanInBlock(block, targetSpan) {

        var offset = 0;

        var startPos = null;

        var endPos = 0;

        var walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null);

        var n;

        while ((n = walker.nextNode())) {

            var len = n.length;

            if (targetSpan.contains(n)) {

                if (startPos === null) startPos = offset;

                endPos = offset + len;

            }

            offset += len;

        }

        return { start: startPos !== null ? startPos : 0, end: endPos };

    }



    function collectHighlights() {

        var root = hlRoot();

        var items = [];

        if (!root) return { v: 1, items: items };

        root.querySelectorAll('[data-pid]').forEach(function (block) {

            block.querySelectorAll('span.hl-user').forEach(function (span) {

                var o = offsetOfSpanInBlock(block, span);

                var c = span.style.backgroundColor;

                items.push({

                    pid: block.getAttribute('data-pid'),

                    start: o.start,

                    end: o.end,

                    color: rgbToHex(c || '#fff59d')

                });

            });

        });

        return { v: 1, items: items };

    }



    function saveHighlights() {

        try {

            localStorage.setItem(LS_KEY, JSON.stringify(collectHighlights()));

        } catch (e) { /* quota */ }

    }



    function unwrapAllHighlights() {

        var root = hlRoot();

        if (!root) return;

        root.querySelectorAll('span.hl-user').forEach(function (span) {

            var p = span.parentNode;

            if (!p) return;

            while (span.firstChild) p.insertBefore(span.firstChild, span);

            p.removeChild(span);

        });

    }



    function wrapFlatRange(block, absStart, absEnd, color) {

        if (absStart >= absEnd) return;

        var maxLen = block.textContent.length;

        if (absEnd > maxLen) absEnd = maxLen;



        var pos = 0;

        var startNode = null;

        var startOff = 0;

        var endNode = null;

        var endOff = 0;

        var walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null);

        var tn;

        while ((tn = walker.nextNode())) {

            if (tn.parentElement && tn.parentElement.closest('span.hl-user')) {

                pos += tn.length;

                continue;

            }

            var len = tn.length;

            var nextPos = pos + len;

            if (!startNode && absStart < nextPos) {

                startNode = tn;

                startOff = absStart - pos;

            }

            if (startNode && absEnd <= nextPos) {

                endNode = tn;

                endOff = absEnd - pos;

                break;

            }

            pos = nextPos;

        }

        if (!startNode || !endNode) return;



        var range = document.createRange();

        try {

            range.setStart(startNode, startOff);

            range.setEnd(endNode, endOff);

            var span = document.createElement('span');

            span.className = 'hl-user';

            span.style.backgroundColor = color;

            span.style.borderRadius = '4px';

            span.style.padding = '0 0.06em';

            range.surroundContents(span);

        } catch (err) {

            try {

                var range2 = document.createRange();

                range2.setStart(startNode, startOff);

                range2.setEnd(endNode, endOff);

                var frag = range2.extractContents();

                var span2 = document.createElement('span');

                span2.className = 'hl-user';

                span2.style.backgroundColor = color;

                span2.style.borderRadius = '4px';

                span2.style.padding = '0 0.06em';

                span2.appendChild(frag);

                range2.insertNode(span2);

            } catch (e2) { /* ignore */ }

        }

    }



    function loadHighlights() {

        var raw;

        try {

            raw = localStorage.getItem(LS_KEY);

        } catch (e) {

            return;

        }

        if (!raw) return;

        var data;

        try {

            data = JSON.parse(raw);

        } catch (ex) {

            return;

        }

        if (!data || data.v !== 1 || !Array.isArray(data.items)) return;



        unwrapAllHighlights();

        var root = hlRoot();

        if (!root) return;

        var byPid = {};

        data.items.forEach(function (it) {

            if (!it.pid || typeof it.start !== 'number' || typeof it.end !== 'number') return;

            if (!byPid[it.pid]) byPid[it.pid] = [];

            byPid[it.pid].push(it);

        });

        Object.keys(byPid).forEach(function (pid) {

            var cssSel = '[data-pid="' + pid.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"]';

            var block = root.querySelector(cssSel);

            if (!block) return;

            byPid[pid].sort(function (a, b) {

                return b.start - a.start;

            });

            byPid[pid].forEach(function (it) {

                wrapFlatRange(block, it.start, it.end, it.color || '#fff59d');

            });

        });

    }



    function initHlUi() {

        var bar = document.getElementById('hl-toolbar');

        var hlClose = document.getElementById('hl-close');

        var hlCustom = document.getElementById('hl-color-custom');

        var hlApply = document.getElementById('hl-apply');

        var hlRemove = document.getElementById('hl-remove');

        var hlClearPageBtn = document.getElementById('hl-clear-page');

        if (!bar || !hlRoot()) return;



        var selectedHlColor = '#fff59d';

        var selectionTimer;



        function selectionInHlRoot(sel) {

            var root = hlRoot();

            if (!root || !sel || !sel.rangeCount) return false;

            var range = sel.getRangeAt(0);

            var n = range.commonAncestorContainer;

            if (n.nodeType === Node.TEXT_NODE) n = n.parentElement;

            var quiz = document.getElementById('exercicios-section');

            if (quiz && quiz.contains(n)) return false;

            return root.contains(n);

        }



        function getHighlightBlock(sel) {

            if (!sel.rangeCount) return null;

            var range = sel.getRangeAt(0);

            var start = range.startContainer;

            if (start.nodeType === Node.TEXT_NODE) start = start.parentElement;

            return start ? start.closest('[data-pid]') : null;

        }



        function hideToolbar() {

            bar.classList.remove('is-visible');

            bar.setAttribute('aria-hidden', 'true');

        }



        function showToolbar(sel) {

            if (!sel.rangeCount) return;

            var range = sel.getRangeAt(0);

            bar.classList.add('is-visible');

            bar.setAttribute('aria-hidden', 'false');



            requestAnimationFrame(function () {

                var rect = range.getBoundingClientRect();

                var pad = 8;

                if (window.innerWidth < 600 || rect.top < 120) {

                    bar.style.left = pad + 'px';

                    bar.style.right = pad + 'px';

                    bar.style.top = 'auto';

                    bar.style.bottom = 'calc(' + pad + 'px + env(safe-area-inset-bottom, 0px))';

                } else {

                    bar.style.right = 'auto';

                    bar.style.bottom = 'auto';

                    var leftPx = rect.left + rect.width / 2 - bar.offsetWidth / 2;

                    var topPx = rect.top - bar.offsetHeight - pad;

                    if (topPx < pad) topPx = rect.bottom + pad;

                    leftPx = Math.max(pad, Math.min(leftPx, window.innerWidth - bar.offsetWidth - pad));

                    bar.style.left = leftPx + 'px';

                    bar.style.top = topPx + 'px';

                }

            });

        }



        document.addEventListener('selectionchange', function () {

            clearTimeout(selectionTimer);

            selectionTimer = setTimeout(function () {

                var sel = window.getSelection();

                if (!sel || sel.isCollapsed) {

                    hideToolbar();

                    return;

                }

                if (!selectionInHlRoot(sel)) {

                    hideToolbar();

                    return;

                }

                var range = sel.getRangeAt(0);

                var blk = getHighlightBlock(sel);

                if (!blk || !range.startContainer || !range.endContainer) {

                    hideToolbar();

                    return;

                }

                if (!blk.contains(range.startContainer) || !blk.contains(range.endContainer)) {

                    hideToolbar();

                    return;

                }

                if (!range.toString().replace(/\s/g, '').length) {

                    hideToolbar();

                    return;

                }

                showToolbar(sel);

            }, 280);

        });



        if (hlClose) {

            hlClose.addEventListener('click', function () {

                hideToolbar();

                var s = window.getSelection();

                if (s) s.removeAllRanges();

            });

        }



        document.querySelectorAll('button.hl-swatch').forEach(function (btn) {

            btn.addEventListener('click', function () {

                selectedHlColor = btn.getAttribute('data-color') || '#fff59d';

                document.querySelectorAll('button.hl-swatch').forEach(function (b) {

                    b.setAttribute('aria-checked', b === btn ? 'true' : 'false');

                });

                var cp = document.getElementById('hl-color-custom');

                if (cp) cp.value = rgbToHex(selectedHlColor).slice(0, 7);

            });

        });



        if (hlCustom) {

            hlCustom.addEventListener('input', function (ev) {

                selectedHlColor = ev.target.value;

                document.querySelectorAll('button.hl-swatch').forEach(function (b) {

                    b.setAttribute('aria-checked', 'false');

                });

            });

        }



        if (hlApply) {

            hlApply.addEventListener('click', function () {

                var sel = window.getSelection();

                if (!sel || !sel.rangeCount) return;

                var range = sel.getRangeAt(0);

                if (range.collapsed) return;

                var blk = getHighlightBlock(sel);

                var rootEl = hlRoot();

                if (!blk || !rootEl || !rootEl.contains(blk)) return;

                if (!blk.contains(range.startContainer) || !blk.contains(range.endContainer)) {

                    alert(

                        'Selecione o texto apenas dentro do mesmo bloco (um parágrafo ou um item por vez).'

                    );

                    return;

                }

                var span = document.createElement('span');

                span.className = 'hl-user';

                span.style.backgroundColor = selectedHlColor;

                span.style.borderRadius = '4px';

                span.style.padding = '0 0.06em';

                try {

                    range.surroundContents(span);

                    sel.removeAllRanges();

                    saveHighlights();

                    hideToolbar();

                } catch (err) {

                    alert('Este trecho cruza marcações ou blocos diferentes. Experimente menos texto.');

                }

            });

        }



        if (hlRemove) {

            hlRemove.addEventListener('click', function () {

                var sel = window.getSelection();

                var n = sel && sel.anchorNode;

                if (!n) return;

                if (n.nodeType === Node.TEXT_NODE) n = n.parentElement;

                var hl = n && n.closest('span.hl-user');

                var rootEl = hlRoot();

                if (!hl || !rootEl || !rootEl.contains(hl)) {

                    hideToolbar();

                    return;

                }

                var p = hl.parentNode;

                while (hl.firstChild) p.insertBefore(hl.firstChild, hl);

                p.removeChild(hl);

                saveHighlights();

                hideToolbar();

                if (sel) sel.removeAllRanges();

            });

        }



        function clearAllHighlights() {

            if (!confirm('Remover todos os grifos salvos nesta página?')) return;

            unwrapAllHighlights();

            try {

                localStorage.removeItem(LS_KEY);

            } catch (e2) {}

            hideToolbar();

        }



        if (hlClearPageBtn) {

            hlClearPageBtn.addEventListener('click', clearAllHighlights);

        }



        assignParagraphIds();

        loadHighlights();

    }



    function scheduleHlInit() {
        var run = function () { initHlUi(); };
        if ('requestIdleCallback' in window) {
            requestIdleCallback(run, { timeout: 2500 });
        } else {
            setTimeout(run, 1);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', scheduleHlInit);
    } else {
        scheduleHlInit();
    }

})();
