/* =====================================================================
   Colégio Galileu — Cards dinâmicos da página inicial
   ===================================================================== */
(function () {
    'use strict';

    var ATIVIDADES = [];

    var AVISOS = [
        { title: 'Fim das provas', meta: 'Quinta, 3 de dezembro', isNew: true },
        { title: 'Gingalileu', meta: '11 de julho', isNew: false },
        { title: 'Férias escolares', meta: '15/jul a 3/ago', isNew: false },
        { title: 'Semana do saco cheio', meta: '12 a 15 de outubro', isNew: false }
    ];

    var MONTHS = {
        jan: 0, fev: 1, mar: 2, abr: 3, mai: 4, jun: 5,
        jul: 6, ago: 7, set: 8, out: 9, nov: 10, dez: 11
    };

    function pad2(n) {
        return n < 10 ? '0' + n : String(n);
    }

    function parseProvaDate(el) {
        if (el.dataset.date) {
            var parts = el.dataset.date.split('-');
            return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
        }

        var dayEl = el.querySelector('.prova__day');
        var monthEl = el.querySelector('.prova__month');
        if (!dayEl || !monthEl) return null;

        var day = parseInt(dayEl.textContent, 10);
        var monthKey = monthEl.textContent.trim().toLowerCase().slice(0, 3);
        var month = MONTHS[monthKey];
        if (isNaN(day) || month === undefined) return null;

        var now = new Date();
        var year = now.getFullYear();
        var date = new Date(year, month, day);
        if (date < new Date(now.getFullYear(), now.getMonth(), now.getDate()) - 86400000) {
            date.setFullYear(year + 1);
        }
        return date;
    }

    function parseProvaTime(timeText) {
        if (!timeText) return null;
        var match = String(timeText).match(/(\d{1,2}):(\d{2})/);
        if (!match) return null;
        return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
    }

    function getLatestProvaMinutes(timeEl) {
        if (!timeEl) return null;

        if (timeEl.classList.contains('prova__time--multi')) {
            var latest = null;
            Array.prototype.forEach.call(timeEl.querySelectorAll('.prova__time-value'), function (node) {
                var mins = parseProvaTime(node.textContent);
                if (mins != null && (latest == null || mins > latest)) latest = mins;
            });
            return latest;
        }

        return parseProvaTime(timeEl.getAttribute('data-earliest') || timeEl.textContent);
    }

    function getProvaWhenLabel(date, now, startMinutes) {
        if (window.GalileuProvas) {
            return window.GalileuProvas.getWhenLabel(date, now, startMinutes);
        }
        return { text: 'Em breve', className: 'badge badge--breve' };
    }

    function formatProvaMeta(date, timeText) {
        var months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
        var meta = pad2(date.getDate()) + ' ' + months[date.getMonth()];
        if (timeText) meta += ' · ' + timeText.trim();
        return meta;
    }

    function getNextProva() {
        var now = new Date();
        var items = Array.from(document.querySelectorAll('.prova[data-status="proximas"]'))
            .map(function (el) {
                var date = parseProvaDate(el);
                if (!date) return null;

                var timeEl = el.querySelector('.prova__time');
                var nameEl = el.querySelector('.prova__name');
                var timeText = '';
                if (timeEl) {
                    if (timeEl.classList.contains('prova__time--multi')) {
                        timeText = Array.prototype.map.call(
                            timeEl.querySelectorAll('.prova__time-item'),
                            function (item) {
                                var subject = item.querySelector('.prova__time-subject');
                                var period = item.querySelector('.prova__period');
                                var value = item.querySelector('.prova__time-value');
                                var parts = [];
                                if (subject && subject.textContent.trim()) parts.push(subject.textContent.trim());
                                if (period && period.textContent.trim()) parts.push(period.textContent.trim());
                                if (value && value.textContent.trim()) parts.push(value.textContent.trim());
                                return parts.join(' · ');
                            }
                        ).filter(Boolean).join(' · ');
                    } else {
                        var periodEl = timeEl.querySelector('.prova__period');
                        var valueEl = timeEl.querySelector('.prova__time-value');
                        if (periodEl || valueEl) {
                            timeText = [periodEl, valueEl]
                                .filter(Boolean)
                                .map(function (node) { return node.textContent.trim(); })
                                .filter(Boolean)
                                .join(' · ');
                        } else {
                            timeText = timeEl.textContent || '';
                        }
                    }
                }
                var minutes = getLatestProvaMinutes(timeEl);
                var when = new Date(date);
                if (minutes != null) {
                    when.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
                }

                return {
                    subject: nameEl ? nameEl.textContent.trim() : 'Prova',
                    date: date,
                    when: when,
                    timeText: timeText,
                    studied: el.classList.contains('prova--estudada'),
                    badge: getProvaWhenLabel(date, now, minutes)
                };
            })
            .filter(Boolean)
            .filter(function (item) {
                return item.when >= now;
            })
            .sort(function (a, b) {
                return a.when - b.when;
            });

        if (!items.length) {
            return {
                tag: 'Nenhuma prova',
                title: 'Sem provas agendadas',
                meta: 'Você está em dia!',
                badge: null,
                empty: true
            };
        }

        var next = items[0];
        return {
            tag: 'Próxima prova',
            title: next.subject,
            meta: formatProvaMeta(next.date, next.timeText) + (next.studied ? ' · revisão feita' : ''),
            badge: next.badge,
            empty: false
        };
    }

    function getAtividadesSummary() {
        var titles = window.GalileuAtividades && typeof window.GalileuAtividades.getPendingTitles === 'function'
            ? window.GalileuAtividades.getPendingTitles()
            : ATIVIDADES;

        if (!titles.length) {
            return {
                tag: 'Nenhuma pendente',
                items: [],
                empty: true,
                emptyText: 'Nenhum dever pendente'
            };
        }

        var tag = titles.length === 1
            ? '1 pendente'
            : titles.length + ' pendentes';

        return {
            tag: tag,
            items: titles.slice(0, 2),
            empty: false,
            emptyText: ''
        };
    }

    function getAvisosSummary() {
        if (!AVISOS.length) {
            return {
                tag: 'Nenhum aviso',
                title: 'Sem avisos no momento',
                meta: 'Tudo tranquilo por aqui',
                empty: true
            };
        }

        var newCount = AVISOS.filter(function (a) { return a.isNew; }).length;
        var tag;

        if (newCount === 0) {
            tag = AVISOS.length === 1 ? '1 aviso' : AVISOS.length + ' avisos';
        } else if (newCount === 1) {
            tag = '1 novo aviso';
        } else {
            tag = newCount + ' novos avisos';
        }

        var latest = AVISOS[0];
        return {
            tag: tag,
            title: latest.title,
            meta: latest.meta,
            empty: false
        };
    }

    function setText(el, text) {
        if (el) el.textContent = text;
    }

    var homeReady = false;
    var loadStart = Date.now();
    var MIN_SKELETON_MS = 520;

    function revealHomeCards() {
        var cards = Array.from(document.querySelectorAll('[data-home-card].scard--loading'));
        cards.forEach(function (card, index) {
            setTimeout(function () {
                card.classList.remove('scard--loading');
                card.classList.add('scard--revealed');
            }, index * 65);
        });
        homeReady = true;
    }

    function maybeFinishLoading() {
        if (homeReady) return;
        var elapsed = Date.now() - loadStart;
        var delay = Math.max(0, MIN_SKELETON_MS - elapsed);
        setTimeout(revealHomeCards, delay);
    }

    function renderHorariosCard() {
        var card = document.querySelector('[data-home-card="horarios"]');
        if (!card) return;

        var info = window.GalileuHorarios
            ? window.GalileuHorarios.getNextClassInfo()
            : { tag: 'Horários', title: '—', meta: 'Abra a grade', empty: true };

        setText(card.querySelector('[data-home-tag]'), info.tag);
        setText(card.querySelector('[data-home-highlight]'), info.title);
        setText(card.querySelector('[data-home-meta]'), info.meta);

        var highlight = card.querySelector('[data-home-highlight]');
        var meta = card.querySelector('[data-home-meta]');
        if (highlight) highlight.classList.toggle('scard__highlight--empty', info.empty);
        if (meta) meta.classList.toggle('scard__meta--empty', info.empty);
    }

    function renderProvasCard() {
        var card = document.querySelector('[data-home-card="provas"]');
        if (!card) return;

        var info = getNextProva();
        var highlight = card.querySelector('[data-home-highlight]');
        var badge = card.querySelector('[data-home-badge]');
        var meta = card.querySelector('[data-home-meta]');

        setText(card.querySelector('[data-home-tag]'), info.tag);
        setText(highlight, info.title);

        if (highlight) highlight.classList.toggle('scard__highlight--empty', info.empty);

        if (badge) {
            if (info.badge) {
                badge.hidden = false;
                badge.className = info.badge.className + ' scard__badge';
                badge.textContent = info.badge.text;
            } else {
                badge.hidden = true;
            }
        }

        if (meta) {
            meta.hidden = false;
            setText(meta, info.meta);
            meta.classList.toggle('scard__meta--empty', info.empty);
        }
    }

    function renderAtividadesCard() {
        var card = document.querySelector('[data-home-card="atividades"]');
        if (!card) return;

        var info = getAtividadesSummary();
        setText(card.querySelector('[data-home-tag]'), info.tag);

        var list = card.querySelector('[data-home-list]');
        var empty = card.querySelector('[data-home-empty]');

        if (info.empty) {
            if (list) {
                list.hidden = true;
                list.innerHTML = '';
            }
            if (empty) {
                empty.hidden = false;
                empty.textContent = info.emptyText;
            }
        } else {
            if (empty) empty.hidden = true;
            if (list) {
                list.hidden = false;
                list.innerHTML = info.items.map(function (item) {
                    return '<li><span class="scard__dot"></span>' + item + '</li>';
                }).join('');
            }
        }
    }

    function renderAvisosCard() {
        var card = document.querySelector('[data-home-card="avisos"]');
        if (!card) return;

        var info = getAvisosSummary();
        setText(card.querySelector('[data-home-tag]'), info.tag);
        setText(card.querySelector('[data-home-highlight]'), info.title);
        setText(card.querySelector('[data-home-meta]'), info.meta);

        var highlight = card.querySelector('[data-home-highlight]');
        var meta = card.querySelector('[data-home-meta]');
        if (highlight) highlight.classList.toggle('scard__highlight--empty', info.empty);
        if (meta) meta.classList.toggle('scard__meta--empty', info.empty);
    }

    function readFlashStore() {
        try {
            var data = JSON.parse(localStorage.getItem('galileu-flashcards') || '{}');
            return data && typeof data === 'object' ? data : {};
        } catch (err) {
            return {};
        }
    }

    function slugify(value) {
        return String(value || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '');
    }

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function countKnown(known) {
        var total = 0;
        if (!known || typeof known !== 'object') return 0;
        Object.keys(known).forEach(function (key) {
            if (known[key]) total += 1;
        });
        return total;
    }

    function renderFlashProgress() {
        var list = document.getElementById('flashProgressList');
        if (!list) return;

        var store = readFlashStore();
        var seen = {};
        var order = [];

        document.querySelectorAll('.prova .prova__name').forEach(function (el) {
            el.textContent.split('·').forEach(function (part) {
                var slug = slugify(part);
                if (!slug || seen[slug]) return;
                seen[slug] = true;
                order.push(slug);
            });
        });

        Object.keys(store).forEach(function (slug) {
            if (!seen[slug]) order.push(slug);
        });

        var items = order.map(function (slug) {
            var entry = store[slug];
            if (!entry || !entry.total) return null;
            var known = countKnown(entry.known);
            return {
                slug: slug,
                label: entry.label || slug,
                emoji: entry.emoji || '',
                known: known,
                total: entry.total,
                percent: Math.round((known / entry.total) * 100)
            };
        }).filter(Boolean);

        if (!items.length) {
            list.innerHTML = '<p class="flash-progress__empty">Marque Sabia nos cartões de um resumo. O progresso fica salvo neste navegador.</p>';
            return;
        }

        list.innerHTML = items.map(function (item) {
            var name = (item.emoji ? item.emoji + ' ' : '') + item.label;
            return '<a class="flash-progress__item" href="provas/' + encodeURIComponent(item.slug) + '" aria-label="' + escapeHtml(item.label) + ', ' + item.known + ' de ' + item.total + ' cartões marcados como Sabia">' +
                '<span class="flash-progress__name">' + escapeHtml(name) + '</span>' +
                '<span class="flash-progress__count">' + item.known + ' de ' + item.total + '</span>' +
                '<span class="flash-progress__track" aria-hidden="true"><span class="flash-progress__fill" style="width:' + item.percent + '%"></span></span>' +
            '</a>';
        }).join('');
    }

    function renderHomeCards() {
        renderHorariosCard();
        renderProvasCard();
        renderAtividadesCard();
        renderAvisosCard();
        renderFlashProgress();
        maybeFinishLoading();
    }

    document.addEventListener('galileu:provas-updated', renderProvasCard);

    renderHomeCards();
    setInterval(function () {
        if (homeReady) renderHomeCards();
    }, 60000);
})();
