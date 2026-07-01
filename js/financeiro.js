/* =====================================================================
   Colégio Galileu — Financeiro (mensalidades)
   ===================================================================== */
(function () {
    'use strict';

    var MESES = [
        { label: 'Janeiro', ano: 2026, valor: 850, vencimento: '05/01/2026', status: 'pago' },
        { label: 'Fevereiro', ano: 2026, valor: 850, vencimento: '05/02/2026', status: 'pago' },
        { label: 'Março', ano: 2026, valor: 850, vencimento: '05/03/2026', status: 'pago' },
        { label: 'Abril', ano: 2026, valor: 850, vencimento: '05/04/2026', status: 'pago' },
        { label: 'Maio', ano: 2026, valor: 850, vencimento: '05/05/2026', status: 'pago' },
        { label: 'Junho', ano: 2026, valor: 850, vencimento: '05/06/2026', status: 'pago' },
        { label: 'Julho', ano: 2026, valor: 850, vencimento: '05/07/2026', status: 'pendente' },
        { label: 'Agosto', ano: 2026, valor: 850, vencimento: '05/08/2026', status: 'pendente' },
        { label: 'Setembro', ano: 2026, valor: 850, vencimento: '05/09/2026', status: 'pendente' },
        { label: 'Outubro', ano: 2026, valor: 850, vencimento: '05/10/2026', status: 'pendente' },
        { label: 'Novembro', ano: 2026, valor: 850, vencimento: '05/11/2026', status: 'pendente' },
        { label: 'Dezembro', ano: 2026, valor: 850, vencimento: '05/12/2026', status: 'pendente' }
    ];

    var list = document.getElementById('finList');
    var tabs = document.querySelectorAll('#finTabs .tab');
    var activeFilter = 'todos';

    function formatMoney(value) {
        return 'R$ ' + value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }

    function renderList() {
        if (!list) return;

        var filtered = MESES.filter(function (m) {
            return activeFilter === 'todos' || m.status === activeFilter;
        });

        list.innerHTML = filtered.map(function (m) {
            var statusLabel = m.status === 'pago' ? 'Pago' : 'Pendente';
            var action = m.status === 'pago'
                ? '<a class="btn-resumo" href="#">Baixar recibo <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg></a>'
                : '<span class="btn-lock">Boleto em breve</span>';

            return '<article class="fin-row fin-row--' + m.status + '">' +
                '<div class="fin-row__month">' +
                    '<div class="fin-row__label">' + m.label + '</div>' +
                    '<div class="fin-row__year">' + m.ano + '</div>' +
                '</div>' +
                '<div class="fin-row__value">' + formatMoney(m.valor) + '</div>' +
                '<div class="fin-row__due">Vence em ' + m.vencimento + '</div>' +
                '<span class="badge fin-row__badge fin-row__badge--' + m.status + '">' + statusLabel + '</span>' +
                '<div class="fin-row__action">' + action + '</div>' +
            '</article>';
        }).join('');
    }

    function renderStats() {
        var pagos = MESES.filter(function (m) { return m.status === 'pago'; });
        var pendentes = MESES.filter(function (m) { return m.status === 'pendente'; });
        var totalPago = pagos.reduce(function (sum, m) { return sum + m.valor; }, 0);

        var pagoNum = document.getElementById('finPagoNum');
        var pagoSub = document.getElementById('finPagoSub');
        var pendenteNum = document.getElementById('finPendenteNum');
        var vencimentoNum = document.getElementById('finVencimentoNum');
        var vencimentoSub = document.getElementById('finVencimentoSub');

        if (pagoNum) pagoNum.textContent = formatMoney(totalPago);
        if (pagoSub) pagoSub.textContent = pagos.length + (pagos.length === 1 ? ' mensalidade' : ' mensalidades');
        if (pendenteNum) pendenteNum.textContent = pendentes.length;

        if (pendentes.length) {
            var next = pendentes[0];
            if (vencimentoNum) vencimentoNum.textContent = next.vencimento.slice(0, 5);
            if (vencimentoSub) vencimentoSub.textContent = next.label + '/' + next.ano;
        } else {
            if (vencimentoNum) vencimentoNum.textContent = '—';
            if (vencimentoSub) vencimentoSub.textContent = 'Tudo pago';
        }
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) { t.classList.remove('tab--active'); });
            tab.classList.add('tab--active');
            activeFilter = tab.dataset.finfilter || 'todos';
            renderList();
        });
    });

    renderStats();
    renderList();
})();
