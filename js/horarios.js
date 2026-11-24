/* =====================================================================
   Colégio Galileu — Grade de horários
   ===================================================================== */
(function () {
    'use strict';

    var SLOTS = [
        { start: '07:00', end: '07:50', kind: 'class', num: 1 },
        { start: '07:50', end: '08:40', kind: 'class', num: 2 },
        { start: '08:40', end: '09:30', kind: 'class', num: 3 },
        { start: '09:30', end: '09:50', kind: 'break' },
        { start: '09:50', end: '10:40', kind: 'class', num: 4 },
        { start: '10:40', end: '11:30', kind: 'class', num: 5 },
        { start: '11:30', end: '12:20', kind: 'class', num: 6 }
    ];

    var DAYS = [
        {
            id: 'seg', label: 'Seg',
            schedule: [
                { type: 'class', subject: 'História' },
                { type: 'class', subject: 'Geografia' },
                { type: 'class', subject: 'História' },
                { type: 'break' },
                { type: 'class', subject: 'Redação' },
                { type: 'class', subject: 'Matemática' },
                { type: 'class', subject: 'Matemática' }
            ]
        },
        {
            id: 'ter', label: 'Ter',
            schedule: [
                { type: 'class', subject: 'Português' },
                { type: 'class', subject: 'Português' },
                { type: 'class', subject: 'Inglês' },
                { type: 'break' },
                { type: 'class', subject: 'Geografia' },
                { type: 'class', subject: 'Biologia' },
                { type: 'class', subject: 'Ed. Física' }
            ]
        },
        {
            id: 'qua', label: 'Qua',
            schedule: [
                { type: 'class', subject: 'História' },
                { type: 'class', subject: 'Matemática' },
                { type: 'class', subject: 'Literatura' },
                { type: 'break' },
                { type: 'class', subject: 'Inglês' },
                { type: 'class', subject: 'Física' },
                { type: 'class', subject: 'Matemática' }
            ]
        },
        {
            id: 'qui', label: 'Qui',
            schedule: [
                { type: 'class', subject: 'Português' },
                { type: 'class', subject: 'Inglês' },
                { type: 'class', subject: 'Geografia' },
                { type: 'break' },
                { type: 'class', subject: 'Biologia' },
                { type: 'class', subject: 'Proj. Flores' },
                { type: 'class', subject: 'Artes' }
            ]
        },
        {
            id: 'sex', label: 'Sex',
            schedule: [
                { type: 'class', subject: 'Matemática' },
                { type: 'class', subject: 'Matemática' },
                { type: 'class', subject: 'Inglês' },
                { type: 'break' },
                { type: 'class', subject: 'Química' },
                { type: 'class', subject: 'Filosofia' },
                { type: 'class', subject: 'Português' }
            ]
        }
    ];

    var SUBJECT_DOTS = {
        'História': '#F5A623',
        'Geografia': '#E84C8A',
        'Matemática': '#22C55E',
        'Português': '#F472B6',
        'Inglês': '#6366F1',
        'Biologia': '#10B981',
        'Física': '#8B5CF6',
        'Química': '#06B6D4',
        'Literatura': '#EC4899',
        'Redação': '#7C3AED',
        'Filosofia': '#64748B',
        'Artes': '#D946EF',
        'Ed. Física': '#84CC16',
        'Proj. Flores': '#14B8A6'
    };

    var WEEK_ORDER = ['seg', 'ter', 'qua', 'qui', 'sex'];

    function getTodayDayId() {
        var map = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
        return map[new Date().getDay()] || 'seg';
    }

    function getDefaultDayId() {
        var today = getTodayDayId();
        if (today === 'dom' || today === 'sab') return 'seg';
        return today;
    }

    function timeToMinutes(time) {
        var parts = time.split(':');
        return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    }

    function getDotColor(subject) {
        return SUBJECT_DOTS[subject] || '#3F4FF3';
    }

    function buildDayRows(day) {
        var before = [];
        var after = [];
        var seenBreak = false;

        day.schedule.forEach(function (item) {
            if (item.type === 'break') {
                seenBreak = true;
                return;
            }
            if (seenBreak) after.push(item.subject);
            else before.push(item.subject);
        });

        var bi = 0;
        var ai = 0;
        var breakIndex = SLOTS.findIndex(function (s) { return s.kind === 'break'; });

        return SLOTS.map(function (slot, index) {
            if (slot.kind === 'break') {
                return { slot: slot, type: 'break', label: 'Intervalo' };
            }

            var subject;
            if (index < breakIndex) {
                subject = before[bi] || null;
                if (subject) bi += 1;
            } else {
                subject = after[ai] || null;
                if (subject) ai += 1;
            }

            if (!subject) return null;

            return {
                slot: slot,
                type: 'class',
                subject: subject,
                dot: getDotColor(subject)
            };
        }).filter(Boolean);
    }

    function getDayChainFromToday() {
        var todayId = getTodayDayId();
        if (todayId === 'dom' || todayId === 'sab') return WEEK_ORDER.slice();
        var idx = WEEK_ORDER.indexOf(todayId);
        return WEEK_ORDER.slice(idx).concat(WEEK_ORDER.slice(0, idx));
    }

    function getNextClassInfo() {
        var now = new Date();
        var cur = now.getHours() * 60 + now.getMinutes();
        var todayId = getTodayDayId();
        var chain = getDayChainFromToday();

        for (var d = 0; d < chain.length; d++) {
            var dayId = chain[d];
            var day = DAYS.find(function (item) { return item.id === dayId; });
            if (!day) continue;

            var rows = buildDayRows(day);
            var isToday = dayId === todayId && todayId !== 'dom' && todayId !== 'sab';

            for (var i = 0; i < rows.length; i++) {
                var row = rows[i];
                var start = timeToMinutes(row.slot.start);
                var end = timeToMinutes(row.slot.end);
                var title = row.type === 'break' ? 'Intervalo' : row.subject;

                if (isToday && cur >= end) continue;

                if (isToday && cur >= start && cur < end) {
                    return {
                        tag: 'Agora',
                        title: title,
                        meta: row.slot.start + ' – ' + row.slot.end,
                        empty: false
                    };
                }

                return {
                    tag: 'Próxima aula',
                    title: title,
                    meta: isToday ? row.slot.start : day.label + ' · ' + row.slot.start,
                    empty: false
                };
            }
        }

        return {
            tag: 'Sem aulas',
            title: 'Nenhuma aula agendada',
            meta: 'Confira a grade completa',
            empty: true
        };
    }

    function isSlotNow(slot, dayId) {
        if (dayId !== getTodayDayId()) return false;
        var now = new Date();
        var cur = now.getHours() * 60 + now.getMinutes();
        return cur >= timeToMinutes(slot.start) && cur < timeToMinutes(slot.end);
    }

    function renderRow(row, dayId) {
        var now = isSlotNow(row.slot, dayId);
        var cls = 'horario-row';
        if (row.type === 'break') cls += ' horario-row--break';
        if (now) cls += ' horario-row--now';

        var color = row.type === 'break' ? '' : ' style="--slot-color:' + row.dot + '"';
        var dotStyle = row.type === 'break' ? '' : ' style="background:' + row.dot + '"';

        var dotClass = 'horario-row__dot' + (row.type === 'break' ? ' horario-row__dot--break' : '');
        var name = row.type === 'break' ? 'Intervalo' : row.subject;

        return '<div class="' + cls + '"' + color + '>' +
            '<time class="horario-row__time">' +
                '<span>' + row.slot.start + '</span>' +
                '<span>' + row.slot.end + '</span>' +
            '</time>' +
            '<div class="horario-row__body">' +
                '<span class="' + dotClass + '"' + dotStyle + '></span>' +
                '<span class="horario-row__name">' + name + '</span>' +
                (now ? '<span class="horario-row__now">Agora</span>' : '') +
            '</div>' +
            '</div>';
    }

    var SUBJECT_ALIASES = {
        historia: 'História',
        geografia: 'Geografia',
        matematica: 'Matemática',
        portugues: 'Português',
        ingles: 'Inglês',
        biologia: 'Biologia',
        fisica: 'Física',
        quimica: 'Química',
        literatura: 'Literatura',
        redacao: 'Redação',
        filosofia: 'Filosofia',
        arte: 'Artes',
        artes: 'Artes'
    };

    function normalizeSubjectKey(name) {
        return name.trim().toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
    }

    function normalizeSubject(name) {
        var key = normalizeSubjectKey(name);
        return SUBJECT_ALIASES[key] || name.trim();
    }

    function getDayIdFromDate(date) {
        var map = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
        return map[date.getDay()] || 'seg';
    }

    function findSubjectSlotInDay(day, target) {
        var rows = buildDayRows(day);
        for (var i = 0; i < rows.length; i++) {
            if (rows[i].type === 'class' && rows[i].subject === target) {
                return rows[i].slot;
            }
        }
        return null;
    }

    function getSubjectSlot(subject, date) {
        var target = normalizeSubject(subject);
        var dayId = date ? getDayIdFromDate(date) : null;

        if (dayId && dayId !== 'dom' && dayId !== 'sab') {
            var day = DAYS.find(function (item) { return item.id === dayId; });
            if (day) {
                var sameDay = findSubjectSlotInDay(day, target);
                if (sameDay) return sameDay;
            }
        }

        for (var i = 0; i < DAYS.length; i++) {
            var found = findSubjectSlotInDay(DAYS[i], target);
            if (found) return found;
        }

        return null;
    }

    function getSubjectStartTime(subject, date) {
        var slot = getSubjectSlot(subject, date);
        return slot ? slot.start : null;
    }

    function getExamTimesForSubjects(subjects, date) {
        var items = (subjects || []).map(function (subject) {
            var label = String(subject || '').trim();
            var slot = getSubjectSlot(label, date);
            if (!slot) return null;
            return {
                subject: label,
                time: slot.start,
                period: slot.num
            };
        }).filter(Boolean);

        items.sort(function (a, b) {
            return timeToMinutes(a.time) - timeToMinutes(b.time);
        });

        return items;
    }

    function getExamTimeForSubjects(subjects, date) {
        var items = getExamTimesForSubjects(subjects, date);
        return items.length ? items[0].time : null;
    }

    function searchItems() {
        var seen = {};
        var items = [];
        DAYS.forEach(function (day) {
            day.schedule.forEach(function (slot, index) {
                if (!slot || slot.type !== 'class' || !slot.subject) return;
                if (!seen[slot.subject]) {
                    seen[slot.subject] = { subject: slot.subject, when: [] };
                    items.push(seen[slot.subject]);
                }
                var time = SLOTS[index] ? SLOTS[index].start : '';
                seen[slot.subject].when.push(day.label + (time ? ' ' + time : ''));
            });
        });
        return items.map(function (item) {
            return {
                title: item.subject,
                text: 'aula horário ' + item.when.join(', ')
            };
        });
    }

    window.GalileuHorarios = {
        getNextClassInfo: getNextClassInfo,
        getSubjectStartTime: getSubjectStartTime,
        getExamTimeForSubjects: getExamTimeForSubjects,
        getExamTimesForSubjects: getExamTimesForSubjects,
        normalizeSubject: normalizeSubject,
        searchItems: searchItems
    };

    var dayTabs = document.getElementById('horarioDays');
    var dayList = document.getElementById('horarioDayList');

    if (!dayTabs || !dayList) return;

    var activeDayId = getDefaultDayId();
    var dayPill = null;

    function ensureDayTabs() {
        if (dayTabs.querySelector('[data-day]')) return;
        dayTabs.innerHTML = '<span class="horario-days__pill" aria-hidden="true"></span>' +
            DAYS.map(function (day) {
                return '<button type="button" class="horario-day" data-day="' + day.id +
                    '" role="tab" aria-selected="false">' + day.label + '</button>';
            }).join('');
        dayPill = dayTabs.querySelector('.horario-days__pill');
        if (window.ResizeObserver) {
            var observer = new ResizeObserver(function () { moveDayPill(false); });
            observer.observe(dayTabs);
        } else {
            window.addEventListener('resize', function () { moveDayPill(false); });
        }
    }

    function moveDayPill(animate) {
        var tab = dayTabs.querySelector('.horario-day--active');
        if (!dayPill || !tab || !tab.offsetWidth) return;
        var reduce = window.GalileuMotion && window.GalileuMotion.reduced;
        if (!animate || reduce) {
            dayPill.style.transition = 'none';
            dayPill.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
            dayPill.style.width = tab.offsetWidth + 'px';
            void dayPill.offsetWidth;
            dayPill.style.transition = '';
            return;
        }
        dayPill.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
        dayPill.style.width = tab.offsetWidth + 'px';
    }

    function renderDayTabs(animatePill) {
        ensureDayTabs();
        var buttons = dayTabs.querySelectorAll('[data-day]');
        buttons.forEach(function (btn) {
            var on = btn.dataset.day === activeDayId;
            btn.classList.toggle('horario-day--active', on);
            btn.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        moveDayPill(!!animatePill);
    }

    function renderDayList(animate, direction) {
        var day = DAYS.find(function (d) { return d.id === activeDayId; }) || DAYS[0];
        var rows = buildDayRows(day);
        dayList.innerHTML = rows.map(function (row) {
            return renderRow(row, day.id);
        }).join('');

        dayList.classList.remove('horario-day-list--enter', 'horario-day-list--next', 'horario-day-list--prev');
        if (!animate || (window.GalileuMotion && window.GalileuMotion.reduced)) return;

        void dayList.offsetWidth;

        var classRows = dayList.querySelectorAll('.horario-row');
        classRows.forEach(function (row, index) {
            row.style.animationDelay = (Math.min(index, 6) * 0.04) + 's';
        });

        dayList.classList.add('horario-day-list--enter');
        dayList.classList.add(direction === 'prev' ? 'horario-day-list--prev' : 'horario-day-list--next');

        window.setTimeout(function () {
            dayList.classList.remove('horario-day-list--enter', 'horario-day-list--next', 'horario-day-list--prev');
            classRows.forEach(function (row) {
                row.style.animationDelay = '';
            });
        }, 560);
    }

    function setActiveDay(dayId) {
        if (!DAYS.some(function (d) { return d.id === dayId; })) return;
        var prevIndex = DAYS.findIndex(function (d) { return d.id === activeDayId; });
        var nextIndex = DAYS.findIndex(function (d) { return d.id === dayId; });
        var changed = dayId !== activeDayId;
        activeDayId = dayId;
        renderDayTabs(changed);
        renderDayList(changed, nextIndex < prevIndex ? 'prev' : 'next');
    }

    dayTabs.addEventListener('click', function (e) {
        var el = e.target.nodeType === 1 ? e.target : e.target.parentElement;
        var btn = el && el.closest('[data-day]');
        if (!btn) return;
        setActiveDay(btn.dataset.day);
    });

    window.GalileuHorarios.focusSubject = function (subject) {
        var target = null;
        DAYS.some(function (day) {
            var hit = day.schedule.some(function (slot) {
                return slot && slot.type === 'class' && slot.subject === subject;
            });
            if (hit) target = day.id;
            return hit;
        });
        if (target) setActiveDay(target);
    };

    renderDayTabs();
    renderDayList(false);
    setInterval(function () {
        renderDayList(false);
    }, 60000);
})();
