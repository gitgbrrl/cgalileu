/* =====================================================================
   Colégio Galileu — Status dinâmico das provas (hoje, amanhã, passou…)
   ===================================================================== */
(function () {
    'use strict';

    var PROVA_MODS = ['prova--hoje', 'prova--amanha', 'prova--breve', 'prova--realizada'];

    function parseDate(str) {
        if (!str) return null;
        var parts = str.split('-');
        return new Date(
            parseInt(parts[0], 10),
            parseInt(parts[1], 10) - 1,
            parseInt(parts[2], 10)
        );
    }

    function startOfDay(date) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
    }

    function dayDiff(target, now) {
        return Math.round((startOfDay(target) - startOfDay(now)) / 86400000);
    }

    function timeToMinutes(time) {
        var match = String(time || '').match(/(\d{1,2}):(\d{2})/);
        if (!match) return null;
        return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
    }

    function nowMinutes(now) {
        return now.getHours() * 60 + now.getMinutes();
    }

    function getExamTimeItems(el, date) {
        var subjects = getProvaSubjects(el);
        if (window.GalileuHorarios && typeof window.GalileuHorarios.getExamTimesForSubjects === 'function') {
            return window.GalileuHorarios.getExamTimesForSubjects(subjects, date) || [];
        }
        return [];
    }

    function getLatestStartMinutes(el, date) {
        var items = getExamTimeItems(el, date);
        if (items.length) {
            return timeToMinutes(items[items.length - 1].time);
        }

        var timeEl = el.querySelector('.prova__time');
        if (!timeEl) return null;

        if (timeEl.classList.contains('prova__time--multi')) {
            var latest = null;
            Array.prototype.forEach.call(timeEl.querySelectorAll('.prova__time-value'), function (node) {
                var mins = timeToMinutes(node.textContent);
                if (mins != null && (latest == null || mins > latest)) latest = mins;
            });
            return latest;
        }

        return timeToMinutes(timeEl.getAttribute('data-earliest') || timeEl.textContent);
    }

    function hasExamStarted(date, now, startMinutes) {
        var diff = dayDiff(date, now);
        if (diff < 0) return true;
        if (diff > 0) return false;
        if (startMinutes == null) return false;
        return nowMinutes(now) >= startMinutes;
    }

    function getWhenInfo(date, now, startMinutes) {
        var diff = dayDiff(date, now);

        if (hasExamStarted(date, now, startMinutes)) {
            return {
                status: 'realizadas',
                badgeText: 'Passou',
                badgeClass: 'badge badge--realizada',
                provaClass: 'prova--realizada',
                npClass: '',
                diff: diff
            };
        }
        if (diff === 0) {
            return {
                status: 'proximas',
                badgeText: 'Hoje',
                badgeClass: 'badge badge--hoje',
                provaClass: 'prova--hoje',
                npClass: 'np-item--hoje',
                diff: diff
            };
        }
        if (diff === 1) {
            return {
                status: 'proximas',
                badgeText: 'Amanhã',
                badgeClass: 'badge badge--amanha',
                provaClass: 'prova--amanha',
                npClass: 'np-item--amanha',
                diff: diff
            };
        }
        return {
            status: 'proximas',
            badgeText: 'Em breve',
            badgeClass: 'badge badge--breve',
            provaClass: 'prova--breve',
            npClass: 'np-item--breve',
            diff: diff
        };
    }

    function getProvaSubjects(el) {
        var nameEl = el.querySelector('.prova__name');
        if (!nameEl) return [];

        return nameEl.textContent.split('·').map(function (part) {
            return part.trim();
        }).filter(Boolean);
    }

    function periodLabel(period) {
        if (period == null || period === '') return '';
        return period + 'º horário';
    }

    function renderProvaClock(item) {
        var period = periodLabel(item.period);
        var clock = '<span class="prova__time-value">' + item.time + '</span>';
        if (!period) return clock;
        return '<span class="prova__period">' + period + '</span>' + clock;
    }

    function ensureProvaTimeEl(el) {
        var timeEl = el.querySelector('.prova__time');
        if (timeEl) return timeEl;

        var statusEl = el.querySelector('.prova__status');
        if (!statusEl) return null;

        timeEl = document.createElement('span');
        timeEl.className = 'prova__time';
        statusEl.appendChild(timeEl);
        return timeEl;
    }

    function updateProvaTime(el, date) {
        var timeEl = ensureProvaTimeEl(el);
        if (!timeEl) return;

        var items = getExamTimeItems(el, date);
        if (items.length) {

            if (items.length === 1) {
                timeEl.className = 'prova__time';
                timeEl.setAttribute('data-earliest', items[0].time);
                timeEl.innerHTML = renderProvaClock(items[0]);
                return;
            }

            timeEl.className = 'prova__time prova__time--multi';
            timeEl.setAttribute('data-earliest', items[0].time);
            timeEl.innerHTML = items.map(function (item) {
                return '<span class="prova__time-item">' +
                    '<span class="prova__time-subject">' + item.subject + '</span>' +
                    renderProvaClock(item) +
                '</span>';
            }).join('');
            return;
        }
    }

    function updateProvaEl(el, now) {
        var date = parseDate(el.dataset.date);
        if (!date) return;

        var startMinutes = getLatestStartMinutes(el, date);
        var info = getWhenInfo(date, now, startMinutes);
        el.dataset.status = info.status;

        PROVA_MODS.forEach(function (cls) { el.classList.remove(cls); });
        el.classList.add(info.provaClass);

        var badge = el.querySelector('.prova__status .badge');
        if (badge) {
            badge.className = info.badgeClass;
            badge.textContent = info.badgeText;
        }

        updateProvaTime(el, date);
        applyResumoLock(el);
    }

    function reorganizeTimeline() {
        var timeline = document.getElementById('timeline');
        if (!timeline) return;

        var doneGroup = timeline.querySelector('.tl-group--done');
        if (!doneGroup) return;

        document.querySelectorAll('.prova').forEach(function (el) {
            if (el.dataset.status === 'realizadas' && el.parentElement !== doneGroup) {
                doneGroup.appendChild(el);
            }
        });

        var realizadas = Array.from(doneGroup.querySelectorAll('.prova'));
        realizadas.sort(function (a, b) {
            var dateA = parseDate(a.dataset.date);
            var dateB = parseDate(b.dataset.date);
            if (!dateA || !dateB) return 0;
            return dateB - dateA;
        });

        realizadas.forEach(function (el) {
            doneGroup.appendChild(el);
        });

        timeline.querySelectorAll('.tl-group:not(.tl-group--done)').forEach(function (group) {
            group.hidden = !group.querySelector('.prova');
        });
    }

    function updateTrimesterProgress() {
        var all = document.querySelectorAll('.prova');
        var total = all.length;
        var realizadas = 0;

        all.forEach(function (el) {
            if (el.dataset.status === 'realizadas') realizadas++;
        });

        var percent = total ? Math.round((realizadas / total) * 100) : 0;
        var ring = document.getElementById('provaProgressRing');
        var num = document.getElementById('provaProgressNum');
        var info = document.getElementById('provaProgressInfo');

        if (ring) ring.style.setProperty('--val', percent);
        if (num) num.textContent = percent + '%';
        if (info) {
            info.textContent = realizadas + ' de ' + total + ' provas realizadas';
        }
    }

    function updateStats(now) {
        var all = document.querySelectorAll('.prova');
        var proximas = 0;
        var realizadas = 0;
        var hoje = 0;

        all.forEach(function (el) {
            if (el.dataset.status === 'proximas') proximas++;
            if (el.dataset.status === 'realizadas') realizadas++;

            var date = parseDate(el.dataset.date);
            if (el.dataset.status === 'proximas' && date && dayDiff(date, now) === 0) hoje++;
        });

        var view = document.querySelector('[data-view="provas"]');
        if (!view) return;

        var nums = view.querySelectorAll('.stats .stat__num');
        if (nums[0]) nums[0].textContent = all.length;
        if (nums[1]) nums[1].textContent = proximas;
        if (nums[2]) nums[2].textContent = realizadas;
        if (nums[3]) nums[3].textContent = hoje;
    }

    var STUDY_KEY = 'galileu-provas-estudadas';

    function studyId(el) {
        var nameEl = el.querySelector('.prova__name');
        return (el.dataset.date || '') + '|' + (nameEl ? nameEl.textContent.trim() : '');
    }

    function readStudied() {
        try {
            var raw = localStorage.getItem(STUDY_KEY);
            var data = raw ? JSON.parse(raw) : {};
            return data && typeof data === 'object' ? data : {};
        } catch (err) {
            return {};
        }
    }

    function writeStudied(map) {
        try {
            localStorage.setItem(STUDY_KEY, JSON.stringify(map));
            return true;
        } catch (err) {
            return false;
        }
    }

    function paintStudy(el, on) {
        var btn = el.querySelector('.prova-study');
        if (!btn) return;

        var label = btn.querySelector('.prova-study__label');
        el.classList.toggle('prova--estudada', !!on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.setAttribute('aria-label', on
            ? 'Estudada. A revisão do conteúdo está marcada. Isso não altera a realização da prova. Clique para desmarcar.'
            : 'Marcar como estudada. Registra a revisão do conteúdo e não marca a prova como realizada.');
        btn.title = on
            ? 'Revisão marcada. Não altera se a prova já foi realizada.'
            : 'Revisão do conteúdo. Não marca a prova como realizada.';
        if (label) label.textContent = on ? 'Estudada' : 'Marcar como estudada';
    }

    function ensureStudyButton(el) {
        var action = el.querySelector('.prova__action');
        if (!action || action.querySelector('.prova-study')) return;

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'prova-study';
        btn.innerHTML =
            '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
                '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
                '<path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</svg>' +
            '<span class="prova-study__label"></span>';
        action.appendChild(btn);

        btn.addEventListener('click', function () {
            var map = readStudied();
            var id = studyId(el);
            if (map[id]) delete map[id];
            else map[id] = true;
            if (!writeStudied(map)) return;
            updateAll();
        });
    }

    function readFlashStore() {
        try {
            var data = JSON.parse(localStorage.getItem('galileu-flashcards') || '{}');
            return data && typeof data === 'object' ? data : {};
        } catch (err) {
            return {};
        }
    }

    function countKnownCards(known) {
        var total = 0;
        if (!known || typeof known !== 'object') return 0;
        Object.keys(known).forEach(function (key) {
            if (known[key]) total += 1;
        });
        return total;
    }

    function flashProgressFor(name) {
        var entry = readFlashStore()[toSubjectSlug(name)];
        if (!entry || !entry.total) return null;
        var known = countKnownCards(entry.known);
        return {
            name: name,
            known: known,
            total: entry.total,
            percent: Math.round((known / entry.total) * 100)
        };
    }

    function syncFlashProgress() {
        document.querySelectorAll('.prova').forEach(function (el) {
            var host = el.querySelector('.prova__subject > span:not(.prova__emoji)');
            if (!host) return;

            var rows = getProvaSubjects(el).map(flashProgressFor).filter(Boolean);
            var existing = host.querySelector('.prova-flash');
            if (!rows.length) {
                if (existing) existing.remove();
                return;
            }

            var html = rows.map(function (row) {
                var label = rows.length > 1 ? row.name + ' · ' + row.known + ' de ' + row.total : row.known + ' de ' + row.total;
                return '<span class="prova-flash__row" title="Flashcards marcados como Sabia">' +
                    '<span class="prova-flash__label">' + label + '</span>' +
                    '<span class="prova-flash__track" aria-hidden="true"><span class="prova-flash__fill" style="width:' + row.percent + '%"></span></span>' +
                '</span>';
            }).join('');

            if (!existing) {
                existing = document.createElement('div');
                existing.className = 'prova-flash';
                host.appendChild(existing);
            }
            if (existing.innerHTML !== html) existing.innerHTML = html;
        });
    }

    function syncStudyMarks() {
        var map = readStudied();
        document.querySelectorAll('.prova').forEach(function (el) {
            ensureStudyButton(el);
            paintStudy(el, !!map[studyId(el)]);
        });
    }

    function updateHomePanel(now) {
        var list = document.querySelector('.np-list');
        if (!list) return;

        var upcoming = Array.from(document.querySelectorAll('.prova'))
            .map(function (el) {
                if (el.dataset.status !== 'proximas') return null;

                var date = parseDate(el.dataset.date);
                if (!date) return null;

                var startMinutes = getLatestStartMinutes(el, date);
                if (hasExamStarted(date, now, startMinutes)) return null;

                var info = getWhenInfo(date, now, startMinutes);
                var dayEl = el.querySelector('.prova__day');
                var monthEl = el.querySelector('.prova__month');
                var nameEl = el.querySelector('.prova__name');
                var trimEl = el.querySelector('.prova__trimester');
                var emojiEl = el.querySelector('.prova__emoji');

                return {
                    date: date,
                    day: dayEl ? dayEl.textContent.trim() : '',
                    month: monthEl ? monthEl.textContent.trim() : '',
                    subject: (emojiEl ? emojiEl.textContent + ' ' : '') +
                        (nameEl ? nameEl.textContent.trim() : ''),
                    trimester: trimEl ? trimEl.textContent.trim() : '',
                    studied: el.classList.contains('prova--estudada'),
                    info: info
                };
            })
            .filter(Boolean)
            .sort(function (a, b) { return a.date - b.date; })
            .slice(0, 5);

        if (!upcoming.length) {
            list.innerHTML = '<p class="np-list__empty" style="color:var(--text-sec);font-size:14px;padding:8px 0;">Nenhuma prova próxima.</p>';
            return;
        }

        list.innerHTML = upcoming.map(function (item) {
            var cls = 'np-item' + (item.info.npClass ? ' ' + item.info.npClass : '');
            return '<div class="' + cls + '">' +
                '<div class="np-item__date">' +
                    '<div class="np-item__day">' + item.day + '</div>' +
                    '<div class="np-item__month">' + item.month + '</div>' +
                '</div>' +
                '<div class="np-item__info">' +
                    '<div class="np-item__subject">' + item.subject + '</div>' +
                    '<div class="np-item__sub">' + item.trimester +
                        (item.studied ? '<span class="np-item__studied">Estudada</span>' : '') +
                    '</div>' +
                '</div>' +
                '<span class="' + item.info.badgeClass + '">' + item.info.badgeText + '</span>' +
            '</div>';
        }).join('');
    }

    function updateAll() {
        var now = new Date();
        document.querySelectorAll('.prova').forEach(function (el) {
            updateProvaEl(el, now);
        });
        reorganizeTimeline();
        updateStats(now);
        updateTrimesterProgress();
        syncStudyMarks();
        syncFlashProgress();
        updateHomePanel(now);
        document.dispatchEvent(new CustomEvent('galileu:provas-updated'));
    }

    /* Resumos com conteúdo publicado no portal. */
    var AVAILABLE_RESUMOS = {
        filosofia: true,
        historia: true,
        biologia: true,
        redacao: true,
        fisica: true,
        matematica: true,
        quimica: true,
        literatura: true
    };

    var SUBJECT_EMOJI = {
        arte: '🎨',
        geografia: '🌎',
        ingles: '🌐',
        literatura: '📚',
        historia: '🏛️',
        redacao: '✍️',
        matematica: '➕',
        portugues: '📖',
        quimica: '⚗️',
        fisica: '🧲',
        biologia: '🔬',
        filosofia: '🧠'
    };

    var ARROW_SVG = '<svg class="resumo-pick-option__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';

    function toSubjectSlug(name) {
        return String(name || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '');
    }

    function isResumoAvailable(slug) {
        return !!AVAILABLE_RESUMOS[slug];
    }

    function applyResumoLock(el) {
        var action = el.querySelector('.prova__action');
        if (!action) return;

        var subjects = getProvaSubjects(el);
        var available = subjects.filter(function (name) {
            return isResumoAvailable(toSubjectSlug(name));
        });

        if (!available.length) {
            if (!action.querySelector('.btn-lock')) {
                action.innerHTML = '<span class="btn-lock">Resumo indisponível</span>';
            }
            return;
        }

        var pick = subjects.length > 1;
        var href = pick ? '#' : buildResumoHref(toSubjectSlug(available[0]));
        var existing = action.querySelector('.btn-resumo');
        if (existing && existing.getAttribute('href') === href && (!pick || existing.hasAttribute('data-resumo-pick'))) {
            return;
        }

        action.innerHTML = '<a class="btn-resumo" href="' + href + '"' +
            (pick ? ' data-resumo-pick' : '') +
            '>Ver resumo <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg></a>';
    }

    function buildResumoHref(slug) {
        /* Mesmo padrão relativo dos botões "Ver resumo" no HTML */
        return 'provas/' + slug;
    }

    function closeResumoPick() {
        var overlay = document.getElementById('resumoPickOverlay');
        if (!overlay) return;
        overlay.classList.remove('resumo-pick-overlay--open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('resumo-pick-open');
    }

    function openResumoPick(subjects) {
        var overlay = document.getElementById('resumoPickOverlay');
        var list = document.getElementById('resumoPickList');
        var text = document.getElementById('resumoPickText');
        if (!overlay || !list) return;

        var names = subjects.join(' e ');
        if (text) {
            text.textContent = 'Provas de ' + names + ' no mesmo dia. Escolha qual resumo deseja abrir.';
        }

        list.innerHTML = subjects.map(function (label) {
            var slug = toSubjectSlug(label);
            var emoji = SUBJECT_EMOJI[slug] || '📘';
            var available = isResumoAvailable(slug);

            if (!available) {
                return '<div class="resumo-pick-option resumo-pick-option--disabled" aria-disabled="true">' +
                    '<span class="resumo-pick-option__emoji">' + emoji + '</span>' +
                    '<span class="resumo-pick-option__body">' +
                        '<span class="resumo-pick-option__name">' + label + '</span>' +
                        '<span class="resumo-pick-option__meta">Resumo indisponível</span>' +
                    '</span>' +
                '</div>';
            }

            return '<a class="resumo-pick-option" href="' + buildResumoHref(slug) + '">' +
                '<span class="resumo-pick-option__emoji">' + emoji + '</span>' +
                '<span class="resumo-pick-option__body">' +
                    '<span class="resumo-pick-option__name">' + label + '</span>' +
                    '<span class="resumo-pick-option__meta">Abrir resumo</span>' +
                '</span>' +
                ARROW_SVG +
            '</a>';
        }).join('');

        overlay.classList.add('resumo-pick-overlay--open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('resumo-pick-open');
    }

    function initResumoPick() {
        var overlay = document.getElementById('resumoPickOverlay');
        var backdrop = document.getElementById('resumoPickBackdrop');
        var closeBtn = document.getElementById('resumoPickClose');
        if (!overlay) return;

        if (backdrop) backdrop.addEventListener('click', closeResumoPick);
        if (closeBtn) closeBtn.addEventListener('click', closeResumoPick);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && overlay.classList.contains('resumo-pick-overlay--open')) {
                closeResumoPick();
            }
        });

        document.addEventListener('click', function (e) {
            var btn = e.target.closest('.btn-resumo');
            if (!btn) return;

            var prova = btn.closest('.prova');
            if (!prova) return;

            var subjects = getProvaSubjects(prova);
            if (subjects.length < 2 && !btn.hasAttribute('data-resumo-pick')) return;

            if (subjects.length < 2) return;

            e.preventDefault();
            openResumoPick(subjects);
        });
    }

    window.GalileuProvas = {
        parseDate: parseDate,
        getWhenInfo: getWhenInfo,
        getWhenLabel: function (date, now, startMinutes) {
            var info = getWhenInfo(date, now || new Date(), startMinutes);
            return { text: info.badgeText, className: info.badgeClass };
        },
        updateAll: updateAll,
        closeResumoPick: closeResumoPick
    };

    function initStatsToggle() {
        var toggle = document.getElementById('provaStatsToggle');
        var stats = document.getElementById('provaStats');
        if (!toggle || !stats) return;

        var mobileQuery = window.matchMedia('(max-width: 768px)');

        function syncStatsPanel() {
            if (mobileQuery.matches) {
                var open = stats.classList.contains('prova-stats--open');
                stats.setAttribute('aria-hidden', open ? 'false' : 'true');
            } else {
                stats.classList.remove('prova-stats--open');
                toggle.classList.remove('prova-stats-toggle--active');
                toggle.setAttribute('aria-expanded', 'false');
                stats.setAttribute('aria-hidden', 'false');
            }
        }

        toggle.addEventListener('click', function () {
            if (!mobileQuery.matches) return;

            var open = stats.classList.toggle('prova-stats--open');
            toggle.classList.toggle('prova-stats-toggle--active', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            stats.setAttribute('aria-hidden', open ? 'false' : 'true');
        });

        if (typeof mobileQuery.addEventListener === 'function') {
            mobileQuery.addEventListener('change', syncStatsPanel);
        } else if (typeof mobileQuery.addListener === 'function') {
            mobileQuery.addListener(syncStatsPanel);
        }

        syncStatsPanel();
    }

    updateAll();
    initStatsToggle();
    initResumoPick();
    setInterval(updateAll, 60000);
})();
