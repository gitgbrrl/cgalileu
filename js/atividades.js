/* =====================================================================
   Colégio Galileu — Deveres e listas (com respostas)
   ===================================================================== */
(function () {
    'use strict';

    var MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

    var SUBJECT_COLORS = {
        'Geral': '#3F4FF3',
        'Redação': '#7C3AED',
        'História': '#F5A623',
        'Biologia': '#10B981',
        'Filosofia': '#64748B',
        'Física': '#8B5CF6',
        'Química': '#06B6D4',
        'Arte': '#D946EF',
        'Inglês': '#6366F1',
        'Português': '#F472B6',
        'Matemática': '#22C55E',
        'Geografia': '#E84C8A'
    };

    var ATIVIDADES = [
        {
            id: 'teste',
            title: 'Atividade de teste',
            subject: 'Geral',
            emoji: '📝',
            type: 'Dever',
            due: null,
            status: 'pendente',
            demo: true,
            desc: 'Exemplo de dever. Clique para abrir as respostas.',
            questions: [
                {
                    prompt: 'Qual é o objetivo desta página?',
                    answer: 'Guardar deveres e listas, com as respostas já abertas ao clicar no card.'
                },
                {
                    prompt: 'O que aparece ao abrir um dever?',
                    answer: 'O enunciado de cada questão e a resposta logo abaixo, pronta para consultar.'
                },
                {
                    prompt: 'Como novos deveres entram aqui?',
                    answer: 'Cada atividade vira um card na lista. Ao clicar, esta mesma tela mostra as questões e o gabarito.'
                }
            ]
        }
    ];

    function parseDate(str) {
        var parts = String(str || '').split('-');
        if (parts.length < 3) return null;
        return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    }

    function startOfDay(date) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
    }

    function dayDiff(target, now) {
        return Math.round((startOfDay(target) - startOfDay(now)) / 86400000);
    }

    function formatDue(date, now, status) {
        if (!date) return '';
        var label = date.getDate() + ' ' + MONTHS[date.getMonth()];
        if (status === 'entregue') return 'Entregue em ' + label;

        var diff = dayDiff(date, now);
        if (diff < 0) return 'Atrasada · ' + label;
        if (diff === 0) return 'Entrega hoje';
        if (diff === 1) return 'Entrega amanhã';
        return 'Prazo ' + label;
    }

    function resolveStatus(item, now) {
        var date = parseDate(item.due);
        if (item.status !== 'entregue' && date && dayDiff(date, now) < 0) {
            return 'atrasada';
        }
        return item.status;
    }

    function badgeClass(status) {
        if (status === 'entregue') return 'badge badge--entregue';
        if (status === 'andamento') return 'badge badge--andamento';
        if (status === 'atrasada') return 'badge badge--atrasada';
        return 'badge badge--pendente';
    }

    function badgeText(status) {
        if (status === 'entregue') return 'Entregue';
        if (status === 'andamento') return 'Em andamento';
        if (status === 'atrasada') return 'Atrasada';
        return 'Pendente';
    }

    function isPending(status) {
        return status === 'pendente' || status === 'andamento' || status === 'atrasada';
    }

    function findById(id) {
        return ATIVIDADES.find(function (item) { return item.id === id; }) || null;
    }

    function getPendingTitles() {
        var now = new Date();
        return ATIVIDADES
            .filter(function (item) { return !item.demo; })
            .map(function (item) {
                var date = parseDate(item.due);
                return {
                    title: item.title,
                    subject: item.subject,
                    status: resolveStatus(item, now),
                    date: date
                };
            })
            .filter(function (item) { return isPending(item.status); })
            .sort(function (a, b) { return (a.date || 0) - (b.date || 0); })
            .map(function (item) { return item.subject + ': ' + item.title; });
    }

    window.GalileuAtividades = {
        getPendingTitles: getPendingTitles
    };

    var list = document.getElementById('ativList');
    if (!list) return;

    var browse = document.getElementById('ativBrowse');
    var detail = document.getElementById('ativDetail');
    var detailTitle = document.getElementById('ativDetailTitle');
    var detailSub = document.getElementById('ativDetailSub');
    var detailBody = document.getElementById('ativDetailBody');
    var pageHead = document.querySelector('[data-view="atividades"] > .main-col > .page-head');
    var tabs = Array.prototype.slice.call(document.querySelectorAll('#ativTabs .tab'));
    var search = document.getElementById('ativSearch');
    var empty = document.getElementById('ativEmpty');
    var activeFilter = 'todos';

    function matchesFilter(status) {
        if (activeFilter === 'todos') return true;
        if (activeFilter === 'pendentes') return isPending(status);
        if (activeFilter === 'entregues') return status === 'entregue';
        return true;
    }

    function renderAnswers(item) {
        var questions = item.questions || [];
        if (!questions.length) {
            return '<p class="ativ-empty">Este dever ainda não tem respostas.</p>';
        }

        return questions.map(function (q, index) {
            return '<article class="ativ-q">' +
                '<span class="ativ-q__num">' + (index + 1) + '</span>' +
                '<div class="ativ-q__body">' +
                    '<h3 class="ativ-q__prompt">' + q.prompt + '</h3>' +
                    '<div class="ativ-q__answer">' +
                        '<span class="ativ-q__answer-label">Resposta</span>' +
                        '<p>' + q.answer + '</p>' +
                    '</div>' +
                '</div>' +
            '</article>';
        }).join('');
    }

    function openDetail(id) {
        var item = findById(id);
        if (!item || !detail) return;

        if (detailTitle) detailTitle.textContent = item.emoji + ' ' + item.title;
        if (detailSub) detailSub.textContent = item.subject + ' · ' + item.type;
        if (detailBody) detailBody.innerHTML = renderAnswers(item);

        if (browse) browse.hidden = true;
        if (pageHead) pageHead.hidden = true;
        detail.hidden = false;
        window.scrollTo(0, 0);
    }

    function closeDetail() {
        if (!detail || detail.hidden) return;
        detail.hidden = true;
        if (browse) browse.hidden = false;
        if (pageHead) pageHead.hidden = false;
        window.scrollTo(0, 0);
    }

    function render() {
        var now = new Date();
        var term = (search ? search.value : '').trim().toLowerCase();
        var visible = 0;
        var counts = { total: ATIVIDADES.length, pendentes: 0, andamento: 0, entregues: 0 };

        var html = ATIVIDADES.map(function (item) {
            var date = parseDate(item.due);
            var status = resolveStatus(item, now);
            if (isPending(status)) counts.pendentes++;
            if (item.status === 'andamento') counts.andamento++;
            if (status === 'entregue') counts.entregues++;

            var hay = (item.subject + ' ' + item.title + ' ' + item.type).toLowerCase();
            var show = matchesFilter(status) && (!term || hay.indexOf(term) !== -1);
            if (!show) return '';
            visible++;

            var urgent = status !== 'entregue' && date && dayDiff(date, now) <= 1;
            var color = SUBJECT_COLORS[item.subject] || '#3F4FF3';
            var cls = 'ativ-card';
            if (status === 'entregue') cls += ' ativ-card--entregue';
            if (urgent) cls += ' ativ-card--urgente';

            var prazo = formatDue(date, now, status);

            return '<button type="button" class="' + cls + '" style="--ativ-color:' + color + '" data-ativ-id="' + item.id + '">' +
                '<div class="ativ-card__top">' +
                    '<div class="ativ-card__subject">' +
                        '<span class="ativ-card__emoji" aria-hidden="true">' + item.emoji + '</span>' +
                        '<span class="ativ-card__meta">' +
                            '<span class="ativ-card__disciplina">' + item.subject + '</span>' +
                            '<span class="ativ-card__tipo">' + item.type + '</span>' +
                        '</span>' +
                    '</div>' +
                    '<span class="' + badgeClass(status) + '">' + badgeText(status) + '</span>' +
                '</div>' +
                '<h3 class="ativ-card__title">' + item.title + '</h3>' +
                '<p class="ativ-card__desc">' + item.desc + '</p>' +
                '<div class="ativ-card__foot">' +
                    (prazo
                        ? '<span class="ativ-card__prazo">' +
                            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>' +
                            prazo +
                          '</span>'
                        : '<span class="ativ-card__prazo">Sem prazo</span>') +
                    '<span class="ativ-card__go">Ver respostas <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' +
                '</div>' +
            '</button>';
        }).join('');

        list.innerHTML = html;
        if (empty) empty.hidden = visible !== 0;

        var nums = document.querySelectorAll('[data-view="atividades"] .stats .stat__num');
        if (nums[0]) nums[0].textContent = counts.total;
        if (nums[1]) nums[1].textContent = counts.pendentes;
        if (nums[2]) nums[2].textContent = counts.andamento;
        if (nums[3]) nums[3].textContent = counts.entregues;
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) { t.classList.remove('tab--active'); });
            tab.classList.add('tab--active');
            activeFilter = tab.dataset.filter || 'todos';
            render();
        });
    });

    if (search) search.addEventListener('input', render);

    list.addEventListener('click', function (e) {
        var card = e.target.closest('[data-ativ-id]');
        if (!card) return;
        openDetail(card.getAttribute('data-ativ-id'));
    });

    document.addEventListener('click', function (e) {
        var back = e.target.closest('[data-ativ-back]');
        if (!back) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        closeDetail();
    }, true);

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (!detail || detail.hidden) return;
        e.stopImmediatePropagation();
        closeDetail();
    }, true);

    document.querySelectorAll('[data-page="atividades"], [data-goto="atividades"]').forEach(function (el) {
        el.addEventListener('click', function () {
            closeDetail();
        });
    });

    render();
})();
