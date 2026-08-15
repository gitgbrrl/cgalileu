/* =====================================================================
   Colégio Galileu — Lista de atividades
   ===================================================================== */
(function () {
    'use strict';

    var MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

    var SUBJECT_COLORS = {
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
            title: 'Crônica jornalística a partir de uma notícia',
            subject: 'Redação',
            emoji: '✍️',
            type: 'Produção textual',
            due: '2026-08-16',
            status: 'pendente',
            desc: 'Transforme um fato do cotidiano em crônica, com reflexão e linguagem leve.'
        },
        {
            title: 'Linha do tempo da Era Vargas',
            subject: 'História',
            emoji: '🏛️',
            type: 'Trabalho',
            due: '2026-08-17',
            status: 'pendente',
            desc: 'Organize Governo Provisório, Intentona, Plano Cohen e Estado Novo em uma linha do tempo.'
        },
        {
            title: 'Exercícios de evolução e filogenia',
            subject: 'Biologia',
            emoji: '🔬',
            type: 'Lista',
            due: '2026-08-18',
            status: 'pendente',
            desc: 'Resolva questões sobre Lamarck, Darwin, homologia e árvores filogenéticas.'
        },
        {
            title: 'Resenha: o caniço pensante',
            subject: 'Filosofia',
            emoji: '🧠',
            type: 'Resenha',
            due: '2026-08-21',
            status: 'andamento',
            desc: 'Comente a metáfora de Pascal e diferencie juízo de fato e juízo de valor.'
        },
        {
            title: 'Lista de óptica: espelhos e lentes',
            subject: 'Física',
            emoji: '🧲',
            type: 'Lista',
            due: '2026-08-25',
            status: 'pendente',
            desc: 'Classifique imagens em espelhos esféricos, lentes e ametropias.'
        },
        {
            title: 'Revisão da tabela periódica',
            subject: 'Química',
            emoji: '⚗️',
            type: 'Exercícios',
            due: '2026-08-27',
            status: 'pendente',
            desc: 'Compare raio atômico, energia de ionização e famílias da tabela.'
        },
        {
            title: 'Painel visual sobre Brasília',
            subject: 'Arte',
            emoji: '🎨',
            type: 'Painel',
            due: '2026-08-12',
            status: 'entregue',
            desc: 'Mostre o Plano Piloto de Lúcio Costa e os edifícios de Niemeyer.'
        },
        {
            title: 'Texto de casamento (~120 palavras)',
            subject: 'Inglês',
            emoji: '🌐',
            type: 'Produção textual',
            due: '2026-08-11',
            status: 'entregue',
            desc: 'Use vocabulário de wedding e pelo menos uma relative clause.'
        },
        {
            title: 'Lista de orações adverbiais',
            subject: 'Português',
            emoji: '📖',
            type: 'Lista',
            due: '2026-08-10',
            status: 'entregue',
            desc: 'Identifique o tipo de oração e o uso da vírgula em cada período.'
        },
        {
            title: 'Exercícios de trigonometria',
            subject: 'Matemática',
            emoji: '➕',
            type: 'Lista',
            due: '2026-08-09',
            status: 'entregue',
            desc: 'Aplique seno, cosseno e tangente nos triângulos da lista.'
        },
        {
            title: 'Mapa mental da União Europeia',
            subject: 'Geografia',
            emoji: '🌎',
            type: 'Mapa mental',
            due: '2026-08-08',
            status: 'entregue',
            desc: 'Relacione instituições, Zona do Euro e desafios atuais do bloco.'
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

    function getPendingTitles() {
        var now = new Date();
        return ATIVIDADES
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

            return '<article class="' + cls + '" style="--ativ-color:' + color + '">' +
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
                    '<span class="ativ-card__prazo">' +
                        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>' +
                        formatDue(date, now, status) +
                    '</span>' +
                '</div>' +
            '</article>';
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

    render();
})();
