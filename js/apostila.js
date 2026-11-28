/* Apostila do Bernoulli: grade de matérias, capítulos, marca-texto e anotações. */
(function () {
    'use strict';

    function icon(inner) {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
    }

    var SUBJECTS = [
        {
            id: 'arte',
            name: 'Arte',
            color: '#4C8BFF',
            icon: icon('<path d="m14.6 6.4 3 3"/><path d="M18.4 2.6a2.1 2.1 0 0 1 3 3L8 19l-4 1 1-4Z"/><path d="M2 22h6"/>'),
            chapters: []
        },
        {
            id: 'biologia',
            name: 'Biologia',
            color: '#FF5C93',
            icon: icon('<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.8-5.4 5.1-6"/>'),
            chapters: []
        },
        {
            id: 'filosofia',
            name: 'Filosofia',
            color: '#F0A04A',
            icon: icon('<path d="M9 18h6"/><path d="M10 22h4"/><path d="M8.9 14a4.6 4.6 0 0 1-1.4-2.5A6 6 0 0 1 18 8a4.6 4.6 0 0 1-1.5 3.5 4.6 4.6 0 0 0-1.4 2.5"/>'),
            chapters: []
        },
        {
            id: 'geografia',
            name: 'Geografia',
            color: '#E6A317',
            icon: icon('<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 4 9 14 14 0 0 1-4 9 14 14 0 0 1-4-9 14 14 0 0 1 4-9z"/>'),
            chapters: []
        },
        {
            id: 'historia',
            name: 'História',
            color: '#C6A85C',
            icon: icon('<path d="M4 21h16"/><path d="M6 17V10"/><path d="M10 17V10"/><path d="M14 17V10"/><path d="M18 17V10"/><path d="M3 10h18"/><path d="M12 3 21 10H3Z"/>'),
            chapters: []
        },
        {
            id: 'ingles',
            name: 'Inglês',
            color: '#3E78FF',
            icon: icon('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
            chapters: []
        },
        {
            id: 'portugues',
            name: 'Português',
            color: '#F472B6',
            icon: icon('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>'),
            chapters: []
        },
        {
            id: 'literatura',
            name: 'Literatura',
            color: '#E85A9B',
            icon: icon('<path d="M12 7v14"/><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'),
            chapters: []
        },
        {
            id: 'matematica',
            name: 'Matemática',
            color: '#2FCB8A',
            icon: icon('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8"/><path d="M8 11h.01"/><path d="M12 11h.01"/><path d="M16 11h.01"/><path d="M8 15h.01"/><path d="M12 15h.01"/><path d="M16 15h.01"/><path d="M8 19h.01"/><path d="M12 19h.01"/><path d="M16 19h.01"/>'),
            chapters: []
        },
        {
            id: 'fisica',
            name: 'Física',
            color: '#38BDF8',
            icon: icon('<circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)"/>'),
            chapters: []
        },
        {
            id: 'quimica',
            name: 'Química',
            color: '#FB923C',
            icon: icon('<path d="M10 2v6.5"/><path d="M14 8.5V2"/><path d="M8.5 2h7"/><path d="M14 8.5 19.2 19a1 1 0 0 1-.9 1.5H5.7A1 1 0 0 1 4.8 19L10 8.5"/><path d="M7.5 15h9"/>'),
            chapters: []
        },
        {
            id: 'redacao',
            name: 'Redação',
            color: '#8B7CF6',
            icon: icon('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
            chapters: []
        }
    ];

    var COLORS = ['amarelo', 'verde', 'rosa', 'lilas'];
    var MARKS_KEY = 'galileu-apostila-marcas';
    var NOTES_KEY = 'galileu-apostila-notas';

    var page = document.getElementById('apostilaPage');
    var head = document.getElementById('apostilaHead');
    var home = document.getElementById('apostilaHome');
    var grid = document.getElementById('apostilaGrid');
    var none = document.getElementById('apostilaNone');
    var search = document.getElementById('apostilaSearch');
    var subjectView = document.getElementById('apostilaSubject');
    var banner = document.getElementById('apostilaBanner');
    var crumbName = document.getElementById('apostilaCrumbName');
    var chapterSearch = document.getElementById('apostilaChapterSearch');
    var chapterList = document.getElementById('apostilaChapters');
    var wait = document.getElementById('apostilaWait');
    var readView = document.getElementById('apostilaRead');
    var article = document.getElementById('apostilaArticle');
    var notesBox = document.getElementById('apostilaNotes');
    var notesText = document.getElementById('apostilaNotesText');
    var notesBtn = document.getElementById('apostilaNotesBtn');
    var hint = document.getElementById('apostilaHint');
    var hits = document.getElementById('apostilaHits');
    var topicNav = document.getElementById('apostilaTopics');
    var infoBtn = document.getElementById('apostilaInfoBtn');
    var videoBox = document.getElementById('apostilaVideo');
    var videoFrame = document.getElementById('apostilaVideoFrame');
    var videoEmpty = document.getElementById('apostilaVideoEmpty');
    if (!page || !grid || !article) return;

    var screen = 'home';
    var currentSubject = SUBJECTS[0].id;
    var currentChapter = '';
    var pendingTopic = '';
    var homeQuery = '';
    var chapterQuery = '';

    function fold(value) {
        return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function esc(value) {
        return String(value).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function readMap(key) {
        try {
            var data = JSON.parse(localStorage.getItem(key) || '{}');
            return data && typeof data === 'object' ? data : {};
        } catch (err) {
            return {};
        }
    }

    function writeMap(key, map) {
        try { localStorage.setItem(key, JSON.stringify(map)); } catch (err) {}
    }

    function storageKey() {
        return currentChapter ? currentSubject + '/' + currentChapter : currentSubject;
    }

    function subjectById(id) {
        for (var i = 0; i < SUBJECTS.length; i++) {
            if (SUBJECTS[i].id === id) return SUBJECTS[i];
        }
        return null;
    }

    function chapterById(subject, id) {
        var chapters = (subject && subject.chapters) || [];
        for (var i = 0; i < chapters.length; i++) {
            if (chapters[i].id === id) return chapters[i];
        }
        return null;
    }

    function textOf(html) {
        var node = document.createElement('div');
        node.innerHTML = html || '';
        return node.textContent || '';
    }

    function chapterBlob(chapter) {
        var parts = [chapter.title, chapter.meta, (chapter.keywords || []).join(' '), textOf(chapter.html)];
        (chapter.topics || []).forEach(function (topic) {
            parts.push(topic.title, (topic.keywords || []).join(' '), textOf(topic.html));
        });
        return fold(parts.join(' '));
    }

    function safeUrl(url) {
        return /^https?:\/\//i.test(url || '') ? url : '';
    }

    function videoEmbed(url) {
        var yt = String(url).match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
        if (yt) return 'https://www.youtube-nocookie.com/embed/' + yt[1];
        var vimeo = String(url).match(/vimeo\.com\/(?:video\/)?(\d+)/);
        if (vimeo) return 'https://player.vimeo.com/video/' + vimeo[1];
        return url;
    }

    function closeVideo() {
        if (videoBox) videoBox.hidden = true;
        if (infoBtn) infoBtn.setAttribute('aria-expanded', 'false');
        if (videoFrame) videoFrame.innerHTML = '';
    }

    function fillVideo(chapter) {
        if (!videoFrame || !videoEmpty) return;
        var url = safeUrl(chapter && chapter.video);
        videoFrame.innerHTML = '';
        if (!url) {
            videoEmpty.hidden = false;
            return;
        }
        videoEmpty.hidden = true;
        if (/\.mp4(\?|$)/i.test(url)) {
            var video = document.createElement('video');
            video.controls = true;
            video.src = url;
            videoFrame.appendChild(video);
            return;
        }
        var frame = document.createElement('iframe');
        frame.src = videoEmbed(url);
        frame.title = 'Videoaula de ' + (chapter.title || 'apostila');
        frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        frame.allowFullscreen = true;
        videoFrame.appendChild(frame);
    }

    function focusTopic(id) {
        if (!id || !article) return;
        var section = null;
        Array.prototype.forEach.call(article.querySelectorAll('[data-topic-id]'), function (node) {
            if (node.getAttribute('data-topic-id') === id) section = node;
        });
        if (topicNav) {
            Array.prototype.forEach.call(topicNav.querySelectorAll('[data-topic]'), function (button) {
                button.classList.toggle('apostila-topic-btn--active', button.getAttribute('data-topic') === id);
            });
        }
        if (!section) return;
        section.classList.add('apostila-topic--found');
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.setTimeout(function () { section.classList.remove('apostila-topic--found'); }, 1600);
    }

    function setHint(text) {
        if (hint) hint.textContent = text;
    }

    function showScreen(next) {
        screen = next;
        page.dataset.screen = next;
        if (head) head.hidden = next !== 'home';
        if (home) home.hidden = next !== 'home';
        if (subjectView) subjectView.hidden = next !== 'subject';
        if (readView) readView.hidden = next !== 'read';
    }

    function renderHits(query) {
        if (!hits) return;
        if (!query) {
            hits.hidden = true;
            hits.innerHTML = '';
            return;
        }
        var found = [];
        SUBJECTS.forEach(function (subject) {
            (subject.chapters || []).forEach(function (chapter) {
                var chapterText = fold([chapter.title, (chapter.keywords || []).join(' '), textOf(chapter.html)].join(' '));
                if (chapterText.indexOf(query) !== -1) {
                    found.push({ subject: subject, chapter: chapter, topicId: '', kind: 'Capítulo', title: chapter.title });
                }
                (chapter.topics || []).forEach(function (topic) {
                    var topicText = fold([topic.title, (topic.keywords || []).join(' '), textOf(topic.html)].join(' '));
                    if (topicText.indexOf(query) !== -1) {
                        found.push({ subject: subject, chapter: chapter, topicId: topic.id, kind: 'Tópico', title: topic.title });
                    }
                });
            });
        });
        hits.hidden = !found.length;
        hits.innerHTML = found.slice(0, 8).map(function (item) {
            return '<button type="button" class="apostila-hit" data-subject="' + esc(item.subject.id) + '" data-chapter="' + esc(item.chapter.id) + '" data-topic="' + esc(item.topicId) + '">' +
                '<span class="apostila-hit__kind">' + item.kind + '</span>' +
                '<span class="apostila-hit__title">' + esc(item.title) + '</span>' +
                '<span class="apostila-hit__meta">' + esc(item.subject.name + ' · ' + item.chapter.title) + '</span>' +
            '</button>';
        }).join('');
    }

    function renderGrid() {
        var query = fold(homeQuery);
        var list = SUBJECTS.filter(function (subject) {
            if (!query) return true;
            if (fold(subject.name).indexOf(query) !== -1) return true;
            return (subject.chapters || []).some(function (chapter) {
                return chapterBlob(chapter).indexOf(query) !== -1;
            });
        });
        renderHits(query);
        var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
        grid.innerHTML = list.map(function (subject) {
            return '<button type="button" class="apostila-card" style="--cc:' + subject.color + '" data-subject="' + subject.id + '">' +
                '<span class="apostila-card__top">' +
                    '<span class="apostila-card__icon">' + subject.icon + '</span>' +
                    '<span class="apostila-card__go" aria-hidden="true">' + arrow + '</span>' +
                '</span>' +
                '<span class="apostila-card__name">' + esc(subject.name) + '</span>' +
            '</button>';
        }).join('');
        if (none) none.hidden = list.length > 0;
    }

    function renderSubject() {
        var subject = subjectById(currentSubject) || SUBJECTS[0];
        currentSubject = subject.id;
        if (crumbName) crumbName.textContent = subject.name;
        if (banner) {
            banner.style.setProperty('--cc', subject.color);
            banner.innerHTML = '<span class="apostila-banner__art">' + subject.icon + '</span><h2>' + esc(subject.name) + '</h2>';
        }
        var query = fold(chapterQuery);
        var allChapters = subject.chapters || [];
        var chapters = allChapters.filter(function (chapter) {
            return !query || chapterBlob(chapter).indexOf(query) !== -1;
        });
        if (chapterList) {
            chapterList.hidden = !chapters.length;
            chapterList.innerHTML = chapters.map(function (chapter) {
                var index = allChapters.indexOf(chapter);
                var meta = chapter.meta ? '<span class="apostila-lesson__meta">' + esc(chapter.meta) + '</span>' : '';
                return '<button type="button" class="apostila-lesson" data-chapter="' + esc(chapter.id) + '">' +
                    '<span class="apostila-lesson__num">' + (index + 1) + '</span>' +
                    '<span class="apostila-lesson__title">' + esc(chapter.title) + '</span>' +
                    meta +
                '</button>';
            }).join('');
        }
        if (wait) wait.hidden = chapters.length > 0 || !!query;
        if (wait && query && !chapters.length) {
            wait.hidden = false;
            wait.textContent = 'Nenhum capítulo encontrado.';
        } else if (wait && !chapters.length) {
            wait.textContent = 'Os capítulos desta matéria entram aqui quando você mandar as páginas da apostila do Bernoulli.';
        }
    }

    function applyMarks(marks) {
        (marks || []).forEach(function (item) {
            if (!item || !item.text || COLORS.indexOf(item.color) === -1) return;
            var walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT, {
                acceptNode: function (node) {
                    if (node.parentElement && node.parentElement.closest('.apostila-mark')) return NodeFilter.FILTER_REJECT;
                    return NodeFilter.FILTER_ACCEPT;
                }
            });
            var node;
            while ((node = walker.nextNode())) {
                var index = node.nodeValue.indexOf(item.text);
                if (index < 0) continue;
                var range = document.createRange();
                range.setStart(node, index);
                range.setEnd(node, index + item.text.length);
                var mark = document.createElement('mark');
                mark.className = 'apostila-mark apostila-mark--' + item.color;
                mark.dataset.color = item.color;
                try { range.surroundContents(mark); } catch (err) { return; }
                break;
            }
        });
    }

    function saveNotesNow() {
        if (!notesText || !notesBtn) return;
        var map = readMap(NOTES_KEY);
        if (notesText.value.trim()) map[storageKey()] = notesText.value;
        else delete map[storageKey()];
        writeMap(NOTES_KEY, map);
        notesBtn.classList.toggle('apostila-notes-btn--saved', notesText.value.trim().length > 0);
    }

    function loadNotes() {
        if (!notesText || !notesBtn) return;
        var saved = readMap(NOTES_KEY)[storageKey()];
        notesText.value = typeof saved === 'string' ? saved : '';
        notesBtn.classList.toggle('apostila-notes-btn--saved', notesText.value.trim().length > 0);
    }

    function renderRead() {
        var subject = subjectById(currentSubject) || SUBJECTS[0];
        var chapter = chapterById(subject, currentChapter);
        if (!chapter) {
            currentChapter = '';
            showScreen('subject');
            renderSubject();
            return;
        }
        var body = chapter.html || '';
        (chapter.topics || []).forEach(function (topic) {
            body += '<section class="apostila-topic" data-topic-id="' + esc(topic.id) + '">' +
                '<h3>' + esc(topic.title) + '</h3>' + (topic.html || '') +
            '</section>';
        });
        article.innerHTML = '<h2>' + esc(chapter.title) + '</h2>' + body;
        if (topicNav) {
            var topics = chapter.topics || [];
            topicNav.hidden = !topics.length;
            topicNav.innerHTML = topics.map(function (topic) {
                return '<button type="button" class="apostila-topic-btn" data-topic="' + esc(topic.id) + '">' + esc(topic.title) + '</button>';
            }).join('');
        }
        closeVideo();
        applyMarks(readMap(MARKS_KEY)[storageKey()]);
        loadNotes();
        if (pendingTopic) {
            var topicId = pendingTopic;
            pendingTopic = '';
            window.setTimeout(function () { focusTopic(topicId); }, 40);
        }
    }

    function render() {
        showScreen(screen);
        if (screen === 'home') renderGrid();
        else if (screen === 'subject') renderSubject();
        else renderRead();
    }

    function saveMarks() {
        var map = readMap(MARKS_KEY);
        var marks = Array.prototype.map.call(article.querySelectorAll('.apostila-mark'), function (mark) {
            return { text: mark.textContent, color: mark.dataset.color };
        }).filter(function (item) {
            return item.text && COLORS.indexOf(item.color) !== -1;
        });
        if (marks.length) map[storageKey()] = marks;
        else delete map[storageKey()];
        writeMap(MARKS_KEY, map);
    }

    function highlight(color) {
        var selection = window.getSelection();
        if (!selection || selection.isCollapsed || !selection.rangeCount) {
            setHint('Selecione um trecho da apostila e escolha a cor.');
            return;
        }
        var range = selection.getRangeAt(0);
        if (!article.contains(range.commonAncestorContainer)) {
            setHint('A marca fica só no texto da apostila.');
            return;
        }
        var text = selection.toString();
        if (!text.trim() || text.length > 500) {
            setHint('Selecione um trecho mais curto.');
            return;
        }
        if (range.startContainer.parentElement && range.startContainer.parentElement.closest('.apostila-mark')) {
            setHint('Clique na marca colorida para apagar antes de marcar de novo.');
            return;
        }
        var mark = document.createElement('mark');
        mark.className = 'apostila-mark apostila-mark--' + color;
        mark.dataset.color = color;
        try {
            range.surroundContents(mark);
        } catch (err) {
            setHint('Marque um trecho dentro do mesmo parágrafo.');
            return;
        }
        selection.removeAllRanges();
        saveMarks();
        setHint('Marca salva neste navegador. Clique nela para apagar.');
    }

    grid.addEventListener('click', function (event) {
        var button = event.target.closest('[data-subject]');
        if (!button) return;
        currentSubject = button.getAttribute('data-subject');
        currentChapter = '';
        chapterQuery = '';
        if (chapterSearch) chapterSearch.value = '';
        showScreen('subject');
        renderSubject();
    });

    if (chapterList) {
        chapterList.addEventListener('click', function (event) {
            var button = event.target.closest('[data-chapter]');
            if (!button) return;
            currentChapter = button.getAttribute('data-chapter');
            pendingTopic = '';
            showScreen('read');
            renderRead();
        });
    }

    if (hits) {
        hits.addEventListener('click', function (event) {
            var button = event.target.closest('.apostila-hit');
            if (!button) return;
            window.GalileuApostila.open(
                button.getAttribute('data-subject'),
                button.getAttribute('data-chapter'),
                button.getAttribute('data-topic')
            );
        });
    }

    if (topicNav) {
        topicNav.addEventListener('click', function (event) {
            var button = event.target.closest('[data-topic]');
            if (!button) return;
            focusTopic(button.getAttribute('data-topic'));
        });
    }

    if (infoBtn) {
        infoBtn.addEventListener('click', function () {
            var chapter = chapterById(subjectById(currentSubject), currentChapter);
            var open = videoBox.hidden;
            videoBox.hidden = !open;
            infoBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
            if (open) fillVideo(chapter || {});
            else if (videoFrame) videoFrame.innerHTML = '';
        });
    }

    var backGrid = document.getElementById('apostilaBackGrid');
    if (backGrid) {
        backGrid.addEventListener('click', function () {
            saveNotesNow();
            currentChapter = '';
            showScreen('home');
            renderGrid();
        });
    }

    var backChapters = document.getElementById('apostilaBackChapters');
    if (backChapters) {
        backChapters.addEventListener('click', function () {
            saveNotesNow();
            currentChapter = '';
            showScreen('subject');
            renderSubject();
        });
    }

    if (search) {
        search.addEventListener('input', function () {
            homeQuery = search.value;
            renderGrid();
        });
    }

    if (chapterSearch) {
        chapterSearch.addEventListener('input', function () {
            chapterQuery = chapterSearch.value;
            renderSubject();
        });
    }

    document.querySelectorAll('.apostila-swatch').forEach(function (button) {
        button.addEventListener('mousedown', function (event) { event.preventDefault(); });
        button.addEventListener('click', function () { highlight(button.getAttribute('data-color')); });
    });

    article.addEventListener('click', function (event) {
        var mark = event.target.closest('.apostila-mark');
        if (!mark || !article.contains(mark)) return;
        mark.replaceWith(document.createTextNode(mark.textContent));
        article.normalize();
        saveMarks();
        setHint('Marca apagada.');
    });

    if (notesBtn && notesBox && notesText) {
        notesBtn.addEventListener('click', function () {
            var open = notesBox.hidden;
            notesBox.hidden = !open;
            notesBtn.setAttribute('aria-pressed', open ? 'true' : 'false');
            if (open) notesText.focus();
        });

        var saveTimer = 0;
        notesText.addEventListener('input', function () {
            notesBtn.classList.toggle('apostila-notes-btn--saved', notesText.value.trim().length > 0);
            clearTimeout(saveTimer);
            saveTimer = setTimeout(saveNotesNow, 250);
        });
    }

    window.GalileuApostila = {
        searchItems: function () {
            var items = [];
            SUBJECTS.forEach(function (subject) {
                items.push({
                    subjectId: subject.id,
                    chapterId: '',
                    topicId: '',
                    title: subject.name,
                    meta: 'Apostila',
                    text: 'apostila componente curricular ' + subject.name
                });
                (subject.chapters || []).forEach(function (chapter) {
                    items.push({
                        subjectId: subject.id,
                        chapterId: chapter.id,
                        topicId: '',
                        title: chapter.title,
                        meta: subject.name,
                        text: [subject.name, chapter.title, (chapter.keywords || []).join(' '), textOf(chapter.html)].join(' ')
                    });
                    (chapter.topics || []).forEach(function (topic) {
                        items.push({
                            subjectId: subject.id,
                            chapterId: chapter.id,
                            topicId: topic.id,
                            title: topic.title,
                            meta: subject.name + ' · ' + chapter.title,
                            text: [subject.name, chapter.title, topic.title, (topic.keywords || []).join(' '), textOf(topic.html)].join(' ')
                        });
                    });
                });
            });
            return items;
        },
        open: function (subjectId, chapterId, topicId) {
            var subject = subjectById(subjectId) || SUBJECTS[0];
            currentSubject = subject.id;
            currentChapter = chapterId && chapterById(subject, chapterId) ? chapterId : '';
            pendingTopic = currentChapter && topicId ? topicId : '';
            chapterQuery = '';
            if (chapterSearch) chapterSearch.value = '';
            if (currentChapter) {
                showScreen('read');
                renderRead();
            } else {
                showScreen('subject');
                renderSubject();
            }
        }
    };

    render();
})();
