/* =====================================================================
   Colégio Galileu — Calendário interativo
   ===================================================================== */
(function () {
    'use strict';

    var MONTHS_PT = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];

    var FERIAS_START = new Date(2026, 6, 15);
    var FERIAS_END = new Date(2026, 7, 3);
    var VOLTA_AULAS = new Date(2026, 7, 3);

    function localFromKey(key) {
        var parts = key.split('-');
        return new Date(
            parseInt(parts[0], 10),
            parseInt(parts[1], 10) - 1,
            parseInt(parts[2], 10)
        );
    }

    function tri3Meta(subject, date) {
        var meta = '3º Trimestre';
        if (window.GalileuHorarios && typeof window.GalileuHorarios.getExamTimesForSubjects === 'function') {
            var items = window.GalileuHorarios.getExamTimesForSubjects([subject], localFromKey(date));
            if (items && items[0]) {
                meta += ' · ' + items[0].period + 'º horário · ' + items[0].time;
            }
        }
        return meta;
    }

    function prova3(date, subject, title) {
        return {
            date: date,
            type: 'prova',
            title: title || ('Prova de ' + subject),
            meta: tri3Meta(subject, date)
        };
    }

    var EVENTS = [
        // Eventos escolares (Junho/Julho)
        { date: '2026-06-20', type: 'evento', title: 'Festa Junina', meta: 'Evento escolar' },
        { date: '2026-07-07', type: 'evento', title: 'Atividades Gingalileu', meta: 'Programação especial' },
        { date: '2026-07-08', type: 'evento', title: 'Atividades Gingalileu', meta: 'Programação especial' },
        { date: '2026-07-09', type: 'evento', title: 'Atividades Gingalileu', meta: 'Programação especial' },
        { date: '2026-07-10', type: 'evento', title: 'Atividades Gingalileu', meta: 'Programação especial' },
        { date: '2026-07-11', type: 'evento', title: 'Gingalileu', meta: 'Evento escolar' },
        // Período de NR (Notas de Recuperação)
        { date: '2026-08-19', type: 'evento', title: 'Período de NR', meta: 'Notas de Recuperação' },
        { date: '2026-08-20', type: 'evento', title: 'Período de NR', meta: 'Notas de Recuperação' },
        { date: '2026-08-21', type: 'evento', title: 'Período de NR', meta: 'Notas de Recuperação' },
        { date: '2026-08-22', type: 'evento', title: 'Período de NR', meta: 'Notas de Recuperação' },
        { date: '2026-08-23', type: 'evento', title: 'Período de NR', meta: 'Notas de Recuperação' },
        // Feriados
        { date: '2026-09-07', type: 'feriado', title: 'Independência do Brasil', meta: 'Feriado nacional' },
        { date: '2026-10-12', type: 'feriado', title: 'Nossa Senhora Aparecida', meta: 'Feriado nacional' },
        { date: '2026-10-15', type: 'feriado', title: 'Dia do Professor', meta: 'Feriado escolar' },
        { date: '2026-10-25', type: 'feriado', title: 'Feriado', meta: 'Sem aulas' },
        { date: '2026-11-02', type: 'feriado', title: 'Finados', meta: 'Feriado nacional' },
        { date: '2026-11-15', type: 'feriado', title: 'Proclamação da República', meta: 'Feriado nacional' },
        { date: '2026-11-20', type: 'feriado', title: 'Consciência Negra', meta: 'Feriado nacional' },
        // Recesso de outubro
        { date: '2026-10-13', type: 'evento', title: 'Recesso', meta: 'Sem aulas' },
        { date: '2026-10-14', type: 'evento', title: 'Recesso', meta: 'Sem aulas' },
        { date: '2026-10-16', type: 'evento', title: 'Recesso', meta: 'Sem aulas' },
        // Avaliações processuais e proficiência
        { date: '2026-10-21', type: 'prova', title: 'Processual', meta: '3º Trimestre' },
        { date: '2026-10-26', type: 'prova', title: 'Processual', meta: '3º Trimestre' },
        { date: '2026-11-12', type: 'prova', title: 'Prova de Proficiência', meta: '3º Trimestre' },
        // Provas do 3º trimestre (novembro e dezembro)
        prova3('2026-11-13', 'Filosofia'),
        prova3('2026-11-18', 'História'),
        prova3('2026-11-19', 'Redação'),
        prova3('2026-11-23', 'Matemática'),
        prova3('2026-11-24', 'Biologia'),
        prova3('2026-11-25', 'Literatura'),
        prova3('2026-11-26', 'Inglês'),
        prova3('2026-11-27', 'Química'),
        prova3('2026-11-30', 'Geografia'),
        prova3('2026-12-01', 'Português'),
        prova3('2026-12-02', 'Física'),
        prova3('2026-12-03', 'Arte')
    ];

    var grid = document.getElementById('calGrid');
    var title = document.getElementById('calTitle');
    var prevBtn = document.getElementById('calPrev');
    var nextBtn = document.getElementById('calNext');
    var eventsTitle = document.getElementById('calEventsTitle');
    var eventsList = document.getElementById('calEventsList');
    var detail = document.getElementById('calDetail');
    var WEEKDAYS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
    var vacationBanner = document.getElementById('calVacationBanner');
    var vacationTitle = document.getElementById('calVacationTitle');
    var vacationSub = document.getElementById('calVacationSub');

    if (!grid) return;

    var currentMonth = new Date().getMonth();
    var currentYear = new Date().getFullYear();
    var selectedDate = null;
    var slideDir = null;
    var labelRotateTimer = null;
    var resizeTimer = null;

    function pad2(n) {
        return n < 10 ? '0' + n : String(n);
    }

    function dateKey(y, m, d) {
        return y + '-' + pad2(m + 1) + '-' + pad2(d);
    }

    function getEventsForDate(key) {
        return EVENTS.filter(function (ev) { return ev.date === key; });
    }

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function displayTitle(title) {
        return String(title || '').replace(/^Prova de /i, '');
    }

    function getCellEvents(key, includeFerias) {
        var evs = getEventsForDate(key).slice();
        if (includeFerias) {
            evs.push({ date: key, type: 'ferias', title: 'Férias' });
        }
        return evs;
    }

    function renderCellLabels(evs) {
        if (!evs.length) return '';

        var rotate = evs.length > 1 ? ' cal-cell__labels--rotate' : '';
        var labels = evs.map(function (ev, index) {
            var type = ev.type === 'ferias' ? 'feriado' : ev.type;
            var active = index === 0 ? ' is-active' : '';
            return '<span class="cal-cell__label cal-cell__label--' + type + active + '">' +
                '<span class="cal-cell__label-track">' +
                    '<span class="cal-cell__label-text">' + escapeHtml(displayTitle(ev.title)) + '</span>' +
                '</span>' +
            '</span>';
        }).join('');

        return '<div class="cal-cell__labels' + rotate + '">' + labels + '</div>';
    }

    function isToday(y, m, d) {
        var now = new Date();
        return now.getFullYear() === y && now.getMonth() === m && now.getDate() === d;
    }

    function isFerias(y, m, d) {
        var date = new Date(y, m, d);
        return date >= FERIAS_START && date <= FERIAS_END;
    }

    function updateVacationBanner() {
        var now = new Date();
        var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        if (today < FERIAS_START) {
            var diff = Math.ceil((FERIAS_START - today) / 86400000);
            vacationBanner.hidden = false;
            vacationTitle.textContent = 'Férias em ' + diff + (diff === 1 ? ' dia' : ' dias') + '!';
            vacationSub.textContent = '15/Jul – 03/Ago · Aulas voltam dia 03/Ago (segunda)';
        } else if (today <= FERIAS_END) {
            var remaining = Math.ceil((FERIAS_END - today) / 86400000) + 1;
            vacationBanner.hidden = false;
            vacationTitle.textContent = 'Estamos de férias! 🎉';
            vacationSub.textContent = remaining + (remaining === 1 ? ' dia restante' : ' dias restantes') + ' · Volta dia 03/Ago (segunda)';
        } else {
            vacationBanner.hidden = true;
        }
    }

    function renderCalendar() {
        title.textContent = MONTHS_PT[currentMonth] + ' ' + currentYear;

        grid.classList.remove('cal-grid--ready', 'cal-grid--loading', 'cal-grid--next', 'cal-grid--prev');

        var firstDay = new Date(currentYear, currentMonth, 1).getDay();
        var daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        var daysInPrev = new Date(currentYear, currentMonth, 0).getDate();

        var cells = [];

        for (var p = firstDay - 1; p >= 0; p--) {
            cells.push({ day: daysInPrev - p, other: true, month: currentMonth - 1, year: currentYear });
        }

        for (var d = 1; d <= daysInMonth; d++) {
            cells.push({ day: d, other: false, month: currentMonth, year: currentYear });
        }

        var remaining = 7 - (cells.length % 7);
        if (remaining < 7) {
            for (var n = 1; n <= remaining; n++) {
                cells.push({ day: n, other: true, month: currentMonth + 1, year: currentYear });
            }
        }

        grid.innerHTML = cells.map(function (cell) {
            var actualMonth = cell.month;
            var actualYear = cell.year;
            if (actualMonth < 0) { actualMonth = 11; actualYear--; }
            if (actualMonth > 11) { actualMonth = 0; actualYear++; }

            var key = dateKey(actualYear, actualMonth, cell.day);
            var today = isToday(actualYear, actualMonth, cell.day);
            var ferias = isFerias(actualYear, actualMonth, cell.day);
            var evs = getCellEvents(key, ferias && !cell.other);
            var isSelected = selectedDate === key;

            var cls = 'cal-cell';
            if (cell.other) cls += ' cal-cell--other';
            if (ferias && !cell.other) cls += ' cal-cell--ferias';
            if (today) cls += ' cal-cell--today';
            if (isSelected) cls += ' cal-cell--selected';
            if (evs.length) {
                cls += ' cal-cell--event cal-cell--' + evs[0].type;
            }

            var aria = evs.length
                ? ' aria-label="' + escapeHtml(cell.day + ', ' + evs.map(function (ev) { return ev.title; }).join(', ')) + '"'
                : '';

            return '<button type="button" class="' + cls + '" data-date="' + key + '"' + aria + '>' +
                '<span class="cal-cell__num">' + cell.day + '</span>' +
                renderCellLabels(evs) +
                '</button>';
        }).join('');

        if (slideDir && !(window.GalileuMotion && window.GalileuMotion.reduced)) {
            void grid.offsetWidth;
            grid.classList.add(slideDir === 'prev' ? 'cal-grid--prev' : 'cal-grid--next');
            window.setTimeout(function () {
                grid.classList.remove('cal-grid--next', 'cal-grid--prev');
            }, 280);
        }
        slideDir = null;

        window.requestAnimationFrame(function () {
            enhanceCellLabels();
        });
    }

    function enhanceCellLabels() {
        if (labelRotateTimer) {
            clearInterval(labelRotateTimer);
            labelRotateTimer = null;
        }

        var rotating = grid.querySelectorAll('.cal-cell__labels--rotate');
        if (!rotating.length || (window.GalileuMotion && window.GalileuMotion.reduced)) return;

        labelRotateTimer = setInterval(function () {
            Array.prototype.forEach.call(rotating, function (wrap) {
                var items = wrap.querySelectorAll('.cal-cell__label');
                if (items.length < 2) return;

                var current = wrap.querySelector('.cal-cell__label.is-active') || items[0];
                var idx = Array.prototype.indexOf.call(items, current);
                current.classList.remove('is-active');
                var next = items[(idx + 1) % items.length];
                next.classList.add('is-active');
            });
        }, 4200);
    }

    function renderEvents(key) {
        selectedDate = key;

        var parts = key.split('-');
        var day = parseInt(parts[2], 10);
        var month = parseInt(parts[1], 10) - 1;
        var year = parseInt(parts[0], 10);
        eventsTitle.textContent = day + ' de ' + MONTHS_PT[month] + ' ' + year;

        var evs = getEventsForDate(key);
        var ferias = isFerias(year, month, day);

        if (ferias) {
            evs = evs.concat([{ date: key, type: 'ferias', title: 'Férias escolares', meta: 'Sem aulas' }]);
        }

        if (!evs.length) {
            eventsList.innerHTML = '<p class="cal-events__empty">Nenhum evento neste dia.</p>';
            return;
        }

        eventsList.innerHTML = evs.map(function (ev) {
            var typeLabel = ev.type === 'prova' ? 'Prova'
                : ev.type === 'evento' ? 'Evento'
                : ev.type === 'ferias' ? 'Férias'
                : 'Feriado';

            var dotType = ev.type === 'ferias' ? 'feriado' : ev.type;
            var colors = { prova: '#FF5C97', evento: '#3F4FF3', feriado: '#22C55E', ferias: '#16A34A' };

            return '<div class="cal-event" style="--event-color:' + (colors[ev.type] || '#3F4FF3') + '">' +
                '<span class="cal-event__dot cal-event__dot--' + dotType + '"></span>' +
                '<div class="cal-event__info">' +
                    '<div class="cal-event__name">' + ev.title + '</div>' +
                    '<div class="cal-event__meta">' + ev.meta + '</div>' +
                '</div>' +
                '<span class="cal-event__badge cal-event__badge--' + ev.type + '">' + typeLabel + '</span>' +
                '</div>';
        }).join('');

        playEventsEnter();
    }

    function typeLabelOf(type) {
        if (type === 'prova') return 'Prova';
        if (type === 'evento') return 'Evento';
        if (type === 'ferias') return 'Férias';
        return 'Feriado';
    }

    function closeDetail() {
        if (!detail) return;
        detail.hidden = true;
        detail.classList.remove('cal-detail--in');
    }

    function placeDetail(cell) {
        if (!detail || !cell) return;
        var panel = cell.closest('.cal-panel');
        if (!panel) return;
        var cellRect = cell.getBoundingClientRect();
        var panelRect = panel.getBoundingClientRect();
        var width = detail.offsetWidth;
        var height = detail.offsetHeight;
        var left = cellRect.left - panelRect.left + (cellRect.width - width) / 2;
        left = Math.max(6, Math.min(left, panel.clientWidth - width - 6));
        var top = cellRect.bottom - panelRect.top + 8;
        if (cellRect.bottom + height + 16 > window.innerHeight && cellRect.top - height > 72) {
            top = cellRect.top - panelRect.top - height - 8;
        }
        detail.style.left = left + 'px';
        detail.style.top = top + 'px';
    }

    function showDetail(key, cell) {
        detail = document.getElementById('calDetail');
        if (!detail || !key) return;
        var parts = key.split('-');
        var day = parseInt(parts[2], 10);
        var month = parseInt(parts[1], 10) - 1;
        var year = parseInt(parts[0], 10);
        var date = new Date(year, month, day);
        var evs = getEventsForDate(key).slice();
        if (isFerias(year, month, day)) {
            evs.push({ type: 'ferias', title: 'Férias escolares', meta: 'Sem aulas' });
        }
        var colors = { prova: '#C2185B', evento: '#2436D4', feriado: '#15803D', ferias: '#15803D' };
        var body = evs.length
            ? evs.map(function (ev) {
                return '<div class="cal-detail__item" style="--event-color:' + (colors[ev.type] || '#2436D4') + '">' +
                    '<span class="cal-detail__type">' + typeLabelOf(ev.type) + '</span>' +
                    '<div class="cal-detail__name">' + escapeHtml(ev.title) + '</div>' +
                    (ev.meta ? '<div class="cal-detail__meta">' + escapeHtml(ev.meta) + '</div>' : '') +
                '</div>';
            }).join('')
            : '<p class="cal-detail__empty">Nada marcado neste dia.</p>';

        detail.innerHTML =
            '<div class="cal-detail__top">' +
                '<div class="cal-detail__date">' + WEEKDAYS[date.getDay()] + ', ' + day + ' de ' + MONTHS_PT[month] + '</div>' +
                '<button type="button" class="cal-detail__close" aria-label="Fechar">×</button>' +
            '</div>' + body;
        detail.hidden = false;
        if (!(window.GalileuMotion && window.GalileuMotion.reduced)) {
            detail.classList.remove('cal-detail--in');
            void detail.offsetWidth;
            detail.classList.add('cal-detail--in');
        }
        placeDetail(cell);
    }

    function playEventsEnter() {
        if (!eventsList || (window.GalileuMotion && window.GalileuMotion.reduced)) return;
        var items = eventsList.querySelectorAll('.cal-event');
        eventsList.classList.remove('cal-events__list--enter');
        void eventsList.offsetWidth;
        items.forEach(function (item, index) {
            item.style.animationDelay = (Math.min(index, 6) * 0.04) + 's';
        });
        eventsList.classList.add('cal-events__list--enter');
        window.setTimeout(function () {
            eventsList.classList.remove('cal-events__list--enter');
            items.forEach(function (item) { item.style.animationDelay = ''; });
        }, 520);
    }

    function updateSelection() {
        var allCells = grid.querySelectorAll('.cal-cell');
        allCells.forEach(function (cell) {
            cell.classList.toggle('cal-cell--selected', cell.dataset.date === selectedDate);
        });
    }

    prevBtn.addEventListener('click', function () {
        currentMonth--;
        if (currentMonth < 0) { currentMonth = 11; currentYear--; }
        selectedDate = null;
        slideDir = 'prev';
        closeDetail();
        renderCalendar();
        eventsList.innerHTML = '<p class="cal-events__empty">Selecione um dia para ver os eventos.</p>';
        eventsTitle.textContent = 'Eventos do dia';
    });

    nextBtn.addEventListener('click', function () {
        currentMonth++;
        if (currentMonth > 11) { currentMonth = 0; currentYear++; }
        selectedDate = null;
        slideDir = 'next';
        closeDetail();
        renderCalendar();
        eventsList.innerHTML = '<p class="cal-events__empty">Selecione um dia para ver os eventos.</p>';
        eventsTitle.textContent = 'Eventos do dia';
    });

    grid.addEventListener('click', function (e) {
        var el = e.target.nodeType === 1 ? e.target : e.target.parentElement;
        var cell = el && el.closest('.cal-cell');
        if (!cell || cell.classList.contains('cal-cell--empty')) return;

        var key = cell.dataset.date;
        if (!key) return;

        selectedDate = key;
        updateSelection();
        renderEvents(key);
        showDetail(key, cell);
    });

    if (detail) {
        detail.addEventListener('click', function (e) {
            var el = e.target.nodeType === 1 ? e.target : e.target.parentElement;
            if (!el || !el.closest('.cal-detail__close')) return;
            e.stopPropagation();
            closeDetail();
        });
    }

    document.addEventListener('click', function (e) {
        if (!detail || detail.hidden) return;
        var el = e.target.nodeType === 1 ? e.target : e.target.parentElement;
        if (!el) return;
        if (el.closest('.cal-detail') || el.closest('.cal-cell')) return;
        closeDetail();
    });

    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            enhanceCellLabels();
            if (detail && !detail.hidden && selectedDate) {
                var opened = grid.querySelector('[data-date="' + selectedDate + '"]');
                if (opened) placeDetail(opened);
            }
        }, 180);
    });

    function openDate(key) {
        if (!key || !grid) return;
        var parts = String(key).split('-');
        if (parts.length < 3) return;
        currentYear = parseInt(parts[0], 10);
        currentMonth = parseInt(parts[1], 10) - 1;
        selectedDate = key;
        renderCalendar();
        renderEvents(key);
        updateSelection();
        var opened = grid.querySelector('[data-date="' + key + '"]');
        if (opened) showDetail(key, opened);
    }

    window.GalileuCalendario = {
        searchItems: function () {
            var seen = {};
            var items = [];
            EVENTS.forEach(function (ev) {
                if (!ev || seen[ev.title]) return;
                seen[ev.title] = true;
                items.push({
                    title: ev.title,
                    meta: ev.meta || '',
                    date: ev.date,
                    type: ev.type || ''
                });
            });
            return items;
        },
        openDate: openDate
    };

    updateVacationBanner();
    renderCalendar();

    var todayKey = dateKey(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
    var todayEvents = getEventsForDate(todayKey);
    if (todayEvents.length > 0 || isFerias(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())) {
        selectedDate = todayKey;
        renderEvents(todayKey);
        updateSelection();
    }
})();
