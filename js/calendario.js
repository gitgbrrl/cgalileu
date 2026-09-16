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
        // Provas já realizadas (2º trimestre)
        { date: '2026-06-22', type: 'prova', title: 'Prova de História', meta: '2º Trimestre · Realizada' },
        { date: '2026-06-23', type: 'prova', title: 'Prova de Português', meta: '2º Trimestre · Realizada' },
        { date: '2026-06-24', type: 'prova', title: 'Prova de Literatura', meta: '2º Trimestre · Realizada' },
        { date: '2026-06-25', type: 'prova', title: 'Prova de Biologia', meta: '2º Trimestre · Realizada' },
        { date: '2026-06-26', type: 'prova', title: 'Prova de Matemática', meta: '2º Trimestre · Realizada' },
        { date: '2026-06-29', type: 'prova', title: 'Prova de Redação', meta: '2º Trimestre · Realizada' },
        { date: '2026-06-30', type: 'prova', title: 'Prova de Geografia', meta: '2º Trimestre · Realizada' },
        { date: '2026-07-01', type: 'prova', title: 'Prova de Física', meta: '2º Trimestre · Realizada' },
        { date: '2026-07-02', type: 'prova', title: 'Prova de Inglês', meta: '2º Trimestre · Realizada' },
        { date: '2026-07-03', type: 'prova', title: 'Prova de Química', meta: '2º Trimestre · Realizada' },
        { date: '2026-08-10', type: 'prova', title: 'Prova de Matemática', meta: '2º Trimestre · Realizada' },
        { date: '2026-08-11', type: 'prova', title: 'Prova de Português', meta: '2º Trimestre · Realizada' },
        { date: '2026-08-12', type: 'prova', title: 'Inglês · Literatura', meta: '2º Trimestre · Realizada' },
        { date: '2026-08-13', type: 'prova', title: 'Arte · Geografia', meta: '2º Trimestre · Realizada' },
        { date: '2026-08-14', type: 'prova', title: 'Prova de Filosofia', meta: '2º Trimestre · Realizada' },
        { date: '2026-08-17', type: 'prova', title: 'História · Redação', meta: '2º Trimestre · Realizada' },
        { date: '2026-08-18', type: 'prova', title: 'Prova de Biologia', meta: '2º Trimestre · Realizada' },
        { date: '2026-08-26', type: 'prova', title: 'Prova de Física', meta: '2º Trimestre · Realizada' },
        { date: '2026-08-28', type: 'prova', title: 'Prova de Química', meta: '2º Trimestre · Realizada' },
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
        // Provas do 3º trimestre (setembro e outubro)
        prova3('2026-09-21', 'História'),
        prova3('2026-09-22', 'Português'),
        prova3('2026-09-23', 'Física'),
        prova3('2026-09-24', 'Redação'),
        prova3('2026-09-25', 'Inglês'),
        prova3('2026-09-28', 'Matemática'),
        prova3('2026-09-29', 'Geografia'),
        prova3('2026-09-30', 'Literatura'),
        prova3('2026-10-01', 'Biologia'),
        prova3('2026-10-02', 'Química'),
        // Provas do 3º trimestre (novembro e dezembro)
        prova3('2026-11-13', 'Filosofia'),
        prova3('2026-11-17', 'História'),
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
    var vacationBanner = document.getElementById('calVacationBanner');
    var vacationTitle = document.getElementById('calVacationTitle');
    var vacationSub = document.getElementById('calVacationSub');

    if (!grid) return;

    var currentMonth = new Date().getMonth();
    var currentYear = new Date().getFullYear();
    var selectedDate = null;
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

        grid.classList.remove('cal-grid--ready');
        grid.classList.add('cal-grid--loading');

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
            if (evs.length) cls += ' cal-cell--event';

            var aria = evs.length
                ? ' aria-label="' + escapeHtml(cell.day + ', ' + evs.map(function (ev) { return ev.title; }).join(', ')) + '"'
                : '';

            return '<div class="' + cls + '" data-date="' + key + '"' + aria + '>' +
                '<span class="cal-cell__num">' + cell.day + '</span>' +
                renderCellLabels(evs) +
                '</div>';
        }).join('');

        window.setTimeout(function () {
            grid.classList.remove('cal-grid--loading');
            grid.classList.add('cal-grid--ready');
            window.requestAnimationFrame(function () {
                enhanceCellLabels();
            });
            window.setTimeout(function () {
                grid.classList.remove('cal-grid--ready');
            }, 420);
        }, window.GalileuMotion && window.GalileuMotion.reduced ? 0 : 180);
    }

    function setupMarquee(label) {
        var track = label.querySelector('.cal-cell__label-track');
        var text = label.querySelector('.cal-cell__label-text:not(.cal-cell__label-text--clone)');
        if (!track || !text) return;

        var clone = label.querySelector('.cal-cell__label-text--clone');
        if (clone) clone.parentNode.removeChild(clone);
        label.classList.remove('cal-cell__label--marquee');
        track.style.removeProperty('--cal-marquee-duration');

        if (window.GalileuMotion && window.GalileuMotion.reduced) return;
        if (label.clientWidth < 8) return;

        if (text.scrollWidth > label.clientWidth + 2) {
            clone = text.cloneNode(true);
            clone.classList.add('cal-cell__label-text--clone');
            clone.setAttribute('aria-hidden', 'true');
            track.appendChild(clone);
            label.classList.add('cal-cell__label--marquee');
            track.style.setProperty('--cal-marquee-duration', Math.max(4.8, text.scrollWidth / 16) + 's');
        }
    }

    function enhanceCellLabels() {
        if (labelRotateTimer) {
            clearInterval(labelRotateTimer);
            labelRotateTimer = null;
        }

        var labels = grid.querySelectorAll('.cal-cell__label.is-active');
        Array.prototype.forEach.call(labels, setupMarquee);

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
                setupMarquee(next);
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

            return '<div class="cal-event">' +
                '<span class="cal-event__dot cal-event__dot--' + dotType + '"></span>' +
                '<div class="cal-event__info">' +
                    '<div class="cal-event__name">' + ev.title + '</div>' +
                    '<div class="cal-event__meta">' + ev.meta + '</div>' +
                '</div>' +
                '<span class="cal-event__badge cal-event__badge--' + ev.type + '">' + typeLabel + '</span>' +
                '</div>';
        }).join('');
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
        renderCalendar();
        eventsList.innerHTML = '<p class="cal-events__empty">Selecione um dia para ver os eventos.</p>';
        eventsTitle.textContent = 'Eventos do dia';
    });

    nextBtn.addEventListener('click', function () {
        currentMonth++;
        if (currentMonth > 11) { currentMonth = 0; currentYear++; }
        selectedDate = null;
        renderCalendar();
        eventsList.innerHTML = '<p class="cal-events__empty">Selecione um dia para ver os eventos.</p>';
        eventsTitle.textContent = 'Eventos do dia';
    });

    grid.addEventListener('click', function (e) {
        var cell = e.target.closest('.cal-cell');
        if (!cell || cell.classList.contains('cal-cell--empty')) return;

        var key = cell.dataset.date;
        if (!key) return;

        selectedDate = key;
        updateSelection();
        renderEvents(key);
    });

    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(enhanceCellLabels, 180);
    });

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
