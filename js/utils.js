/* =====================================================================
   Colégio Galileu — Utilitários (Calculadora de Notas + Dicionário)
   ===================================================================== */
(function () {
    'use strict';

    var NOTAS_SALVAS_KEY = 'galileu_notas_salvas';
    var WIKTIONARY_API = 'https://pt.wiktionary.org/w/api.php';
    var VIEW_TITLES = {
        calc: 'Calculadora de Notas',
        'add-nota': 'Adicionar Matéria',
        dict: 'Dicionário'
    };

    var panel = document.getElementById('utilsPanel');
    var overlay = document.getElementById('utilsOverlay');
    var panelTitle = document.getElementById('utilsPanelTitle');
    var panelClose = document.getElementById('utilsPanelClose');
    var toastEl = document.getElementById('utilsToast');
    var notasSalvas = JSON.parse(localStorage.getItem(NOTAS_SALVAS_KEY) || '[]');
    var toastTimer;

    function showToast(msg) {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.add('utils-toast--show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toastEl.classList.remove('utils-toast--show');
        }, 2800);
    }

    function showUtilsView(viewId) {
        document.querySelectorAll('.utils-view').forEach(function (view) {
            view.classList.toggle('utils-view--active', view.id === 'utils-view-' + viewId);
        });
        if (panelTitle) panelTitle.textContent = VIEW_TITLES[viewId] || 'Utilitários';

        if (viewId === 'calc') {
            switchCalculadoraTab('calculadora');
            renderNotasSalvas();
        } else if (viewId === 'add-nota') {
            document.getElementById('addNotaNome').value = '';
            document.getElementById('addNotaP1').value = '';
            document.getElementById('addNotaP2').value = '';
            document.getElementById('addNotaS').value = '';
        } else if (viewId === 'dict') {
            setTimeout(function () {
                document.getElementById('dictInput').focus();
            }, 120);
        }
    }

    function openUtils(tool) {
        if (typeof window.closeChat === 'function') window.closeChat();
        if (!panel || !overlay) return;

        var view = tool === 'dict' ? 'dict' : 'calc';
        showUtilsView(view);

        panel.classList.add('utils-panel--open');
        overlay.classList.add('utils-overlay--open');
        panel.setAttribute('aria-hidden', 'false');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('utils-open');
    }

    function closeUtils() {
        if (!panel || !overlay) return;
        panel.classList.remove('utils-panel--open');
        overlay.classList.remove('utils-overlay--open');
        panel.setAttribute('aria-hidden', 'true');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('utils-open');
    }

    function switchCalculadoraTab(tab) {
        var calcTab = document.getElementById('calcTabCalculadora');
        var salvasTab = document.getElementById('calcTabSalvas');
        if (calcTab) calcTab.hidden = tab !== 'calculadora';
        if (salvasTab) salvasTab.hidden = tab !== 'salvas';

        document.querySelectorAll('[data-calc-tab]').forEach(function (btn) {
            btn.classList.toggle('utils-tab--active', btn.dataset.calcTab === tab);
        });
    }

    function calculateMedia() {
        var p1 = parseFloat(document.getElementById('calcP1').value);
        var p2 = parseFloat(document.getElementById('calcP2').value);
        var s = parseFloat(document.getElementById('calcSomativa').value);
        var resEl = document.getElementById('calcResult');
        var feedEl = document.getElementById('calcFeedback');

        var vals = 0;
        var sum = 0;
        var missingName = '';

        if (!isNaN(p1)) { vals++; sum += p1; } else { missingName = 'Prova 1 (P1)'; }
        if (!isNaN(p2)) { vals++; sum += p2; } else { missingName = 'Prova 2 (P2)'; }
        if (!isNaN(s)) { vals++; sum += s; } else { missingName = 'Avaliação Somativa'; }

        if (vals === 3) {
            var media = sum / 3;
            resEl.textContent = media.toFixed(1);
            if (media >= 6) {
                resEl.style.color = '#10B981';
                feedEl.textContent = 'Parabéns! Você alcançou a média.';
            } else {
                resEl.style.color = '#EF4444';
                feedEl.textContent = 'Você ficou abaixo da média (6.0).';
            }
        } else if (vals === 2) {
            var needed = 18 - sum;
            resEl.style.color = '#3B82F6';
            if (needed <= 0) {
                resEl.textContent = 'Aprovado!';
                feedEl.textContent = 'Você já atingiu os pontos necessários! Pode tirar 0 na ' + missingName + '.';
            } else if (needed > 10) {
                resEl.textContent = needed.toFixed(1);
                resEl.style.color = '#EF4444';
                feedEl.textContent = 'Matematicamente impossível passar (você precisa de mais de 10 na ' + missingName + ').';
            } else {
                resEl.textContent = needed.toFixed(1);
                feedEl.textContent = 'Você precisa tirar exatamente esta nota na ' + missingName + ' para fechar o trimestre com média 6.0.';
            }
        } else {
            resEl.textContent = '--';
            resEl.style.color = '#3B82F6';
            feedEl.textContent = 'Digite pelo menos 2 notas para saber quanto precisa na avaliação que falta.';
        }
    }

    function renderNotasSalvas() {
        var container = document.getElementById('savedNotasContainer');
        if (!container) return;

        container.innerHTML = '';
        if (notasSalvas.length === 0) {
            container.innerHTML = '<p class="utils-saved-empty">Nenhuma matéria salva ainda.</p>';
            return;
        }

        notasSalvas.forEach(function (n, idx) {
            var sum = (n.p1 || 0) + (n.p2 || 0) + (n.s || 0);
            var media = (sum / 3).toFixed(1);
            var color = media >= 6 ? '#10B981' : '#EF4444';
            var card = document.createElement('div');
            card.className = 'utils-saved-card';
            card.innerHTML =
                '<button type="button" class="utils-saved-card__delete" data-delete-nota="' + idx + '" aria-label="Apagar">🗑️</button>' +
                '<h4 class="utils-saved-card__name">' + escapeHtml(n.nome) + '</h4>' +
                '<div class="utils-saved-card__grades">' +
                    '<span>P1: <b>' + (n.p1 || '-') + '</b></span>' +
                    '<span>P2: <b>' + (n.p2 || '-') + '</b></span>' +
                    '<span>Som: <b>' + (n.s || '-') + '</b></span>' +
                '</div>' +
                '<div class="utils-saved-card__media" style="color:' + color + '">Média: ' + media + '</div>';
            container.appendChild(card);
        });
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function saveNovaNota() {
        var nome = document.getElementById('addNotaNome').value.trim();
        var p1 = parseFloat(document.getElementById('addNotaP1').value);
        var p2 = parseFloat(document.getElementById('addNotaP2').value);
        var s = parseFloat(document.getElementById('addNotaS').value);

        if (!nome) {
            showToast('Digite o nome da matéria!');
            return;
        }

        notasSalvas.push({
            nome: nome,
            p1: isNaN(p1) ? 0 : p1,
            p2: isNaN(p2) ? 0 : p2,
            s: isNaN(s) ? 0 : s
        });
        localStorage.setItem(NOTAS_SALVAS_KEY, JSON.stringify(notasSalvas));
        showUtilsView('calc');
        switchCalculadoraTab('salvas');
        renderNotasSalvas();
        showToast('Notas salvas com sucesso!');
    }

    function deleteNota(idx) {
        if (!confirm('Apagar notas desta matéria?')) return;
        notasSalvas.splice(idx, 1);
        localStorage.setItem(NOTAS_SALVAS_KEY, JSON.stringify(notasSalvas));
        renderNotasSalvas();
    }

    async function searchDict(e) {
        if (e) e.preventDefault();

        var input = document.getElementById('dictInput').value.trim();
        var valMsg = document.getElementById('dictValidationMsg');
        var resContainer = document.getElementById('dictResult');
        var loadMsg = document.getElementById('dictLoading');
        var skel = document.getElementById('dictSkel');
        var errMsg = document.getElementById('dictErrorMsg');

        if (!input) {
            valMsg.classList.add('utils-dict-validation--show');
            resContainer.hidden = true;
            if (skel) skel.classList.remove('utils-dict-skel--show');
            return;
        }

        valMsg.classList.remove('utils-dict-validation--show');
        errMsg.hidden = true;
        resContainer.hidden = true;
        loadMsg.hidden = true;
        if (skel) skel.classList.add('utils-dict-skel--show');

        try {
            var response = await fetch(WIKTIONARY_API + '?action=parse&page=' + encodeURIComponent(input) + '&format=json&prop=text&origin=*');
            var data = await response.json();
            if (skel) skel.classList.remove('utils-dict-skel--show');

            if (data.error) {
                errMsg.textContent = 'Palavra não encontrada no dicionário.';
                errMsg.hidden = false;
                return;
            }

            renderDictResult(data.parse);
        } catch (error) {
            if (skel) skel.classList.remove('utils-dict-skel--show');
            errMsg.textContent = 'Erro de conexão. Tente novamente.';
            errMsg.hidden = false;
        }
    }

    function renderDictResult(parseData) {
        var word = parseData.title || '';
        var html = parseData.text && parseData.text['*'] ? parseData.text['*'] : '';

        document.getElementById('dictWordTitle').textContent = word;

        var container = document.getElementById('dictMeaningsContainer');
        container.innerHTML = html;

        var phoneticsSpan = container.querySelector('.IPA');
        document.getElementById('dictPhonetic').textContent = phoneticsSpan ? phoneticsSpan.textContent : '';

        container.querySelectorAll('.navbox, .sistersitebox').forEach(function (el) {
            el.style.display = 'none';
        });

        document.getElementById('dictSourceLink').href = 'https://pt.wiktionary.org/wiki/' + encodeURIComponent(word).replace(/%20/g, '_');
        var resultEl = document.getElementById('dictResult');
        resultEl.hidden = false;
        resultEl.classList.remove('motion-swap');
        void resultEl.offsetWidth;
        resultEl.classList.add('motion-swap');
    }

    document.addEventListener('click', function (e) {
        var openBtn = e.target.closest('[data-open-utils]');
        if (openBtn) {
            e.preventDefault();
            e.stopImmediatePropagation();
            openUtils(openBtn.dataset.openUtils);
            return;
        }

        var viewBtn = e.target.closest('[data-utils-view]');
        if (viewBtn) {
            e.preventDefault();
            showUtilsView(viewBtn.dataset.utilsView);
            return;
        }

        var calcTabBtn = e.target.closest('[data-calc-tab]');
        if (calcTabBtn) {
            switchCalculadoraTab(calcTabBtn.dataset.calcTab);
            return;
        }

        var deleteBtn = e.target.closest('[data-delete-nota]');
        if (deleteBtn) {
            deleteNota(Number(deleteBtn.dataset.deleteNota));
            return;
        }
    }, true);

    if (panelClose) panelClose.addEventListener('click', closeUtils);
    if (overlay) overlay.addEventListener('click', closeUtils);

    document.getElementById('utilsAddNotaBtn')?.addEventListener('click', function () {
        showUtilsView('add-nota');
    });

    document.getElementById('utilsSaveNotaBtn')?.addEventListener('click', saveNovaNota);

    ['calcP1', 'calcP2', 'calcSomativa'].forEach(function (id) {
        document.getElementById(id)?.addEventListener('input', calculateMedia);
    });

    document.getElementById('dictSearchForm')?.addEventListener('submit', searchDict);

    document.getElementById('dictMeaningsContainer')?.addEventListener('click', function (e) {
        var link = e.target.closest('a[href^="/wiki/"]');
        if (!link) return;
        e.preventDefault();
        var match = link.getAttribute('href').match(/^\/wiki\/([^#?]+)/);
        if (match) {
            document.getElementById('dictInput').value = decodeURIComponent(match[1].replace(/_/g, ' ')).trim();
            searchDict();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && panel && panel.classList.contains('utils-panel--open')) {
            closeUtils();
        }
    });

    window.openUtils = openUtils;
    window.closeUtils = closeUtils;
})();
