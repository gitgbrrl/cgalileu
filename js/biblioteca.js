/* =====================================================================
   Colégio Galileu — Biblioteca (PDFs de livros lidos na escola)
   =====================================================================
   Para adicionar um livro novo:
   1. Coloque o arquivo PDF dentro da pasta content/biblioteca/
   2. Adicione um objeto no array BOOKS abaixo, com o campo "file"
      apontando para "content/biblioteca/nome-do-arquivo.pdf"
   ===================================================================== */
(function () {
    'use strict';

    var CATEGORY_LABELS = {
        literatura: 'Literatura',
        paradidatico: 'Paradidático',
        didatico: 'Didático'
    };

    var BOOKS = [
        { title: 'Vidas Secas', author: 'Graciliano Ramos', category: 'literatura', grade: '2º ano', cover: '📗', file: 'content/biblioteca/vidas-secas.pdf' },
        { title: 'Dom Casmurro', author: 'Machado de Assis', category: 'literatura', grade: '3º ano', cover: '📘', file: 'content/biblioteca/dom-casmurro.pdf' },
        { title: 'Capitães da Areia', author: 'Jorge Amado', category: 'literatura', grade: '2º ano', cover: '📙', file: 'content/biblioteca/capitaes-da-areia.pdf' },
        { title: 'O Cortiço', author: 'Aluísio Azevedo', category: 'literatura', grade: '3º ano', cover: '📕', file: 'content/biblioteca/o-cortico.pdf' },
        { title: 'Iracema', author: 'José de Alencar', category: 'literatura', grade: '1º ano', cover: '📔', file: 'content/biblioteca/iracema.pdf' },
        { title: '1984', author: 'George Orwell', category: 'paradidatico', grade: 'Todos os anos', cover: '📓', file: 'content/biblioteca/1984.pdf' },
        { title: 'O Pequeno Príncipe', author: 'Antoine de Saint-Exupéry', category: 'paradidatico', grade: 'Todos os anos', cover: '📒', file: 'content/biblioteca/o-pequeno-principe.pdf' },
        { title: 'Guia de Redação ENEM', author: 'Coleção Galileu', category: 'didatico', grade: '3º ano', cover: '📚', file: 'content/biblioteca/guia-redacao-enem.pdf' }
    ];

    var grid = document.getElementById('bibliotecaGrid');
    var emptyEl = document.getElementById('bibliotecaEmpty');
    var searchInput = document.getElementById('bibliotecaSearch');
    var tabs = document.querySelectorAll('#bibliotecaTabs .tab');
    var activeFilter = 'todos';

    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, function (c) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
        });
    }

    function renderStats() {
        var total = BOOKS.length;
        var counts = { literatura: 0, paradidatico: 0, didatico: 0 };
        BOOKS.forEach(function (b) {
            if (counts[b.category] !== undefined) counts[b.category]++;
        });

        var totalNum = document.getElementById('bibTotalNum');
        var litNum = document.getElementById('bibLiteraturaNum');
        var paraNum = document.getElementById('bibParadidaticoNum');
        var didNum = document.getElementById('bibDidaticoNum');

        if (totalNum) totalNum.textContent = total;
        if (litNum) litNum.textContent = counts.literatura;
        if (paraNum) paraNum.textContent = counts.paradidatico;
        if (didNum) didNum.textContent = counts.didatico;
    }

    function renderBooks() {
        if (!grid) return;

        var term = (searchInput ? searchInput.value : '').trim().toLowerCase();

        var filtered = BOOKS.filter(function (book) {
            var matchCategory = activeFilter === 'todos' || book.category === activeFilter;
            var haystack = (book.title + ' ' + book.author).toLowerCase();
            var matchSearch = term === '' || haystack.indexOf(term) !== -1;
            return matchCategory && matchSearch;
        });

        if (emptyEl) emptyEl.hidden = filtered.length !== 0;

        grid.innerHTML = filtered.map(function (book) {
            var categoryLabel = CATEGORY_LABELS[book.category] || book.category;
            return '<article class="book-card book-card--' + book.category + '">' +
                '<div class="book-card__cover">' + book.cover + '</div>' +
                '<div class="book-card__body">' +
                    '<span class="book-card__badge">' + escapeHtml(categoryLabel) + '</span>' +
                    '<h3 class="book-card__title">' + escapeHtml(book.title) + '</h3>' +
                    '<p class="book-card__author">' + escapeHtml(book.author) + '</p>' +
                    '<p class="book-card__meta">' + escapeHtml(book.grade) + '</p>' +
                '</div>' +
                '<a class="book-card__btn" href="' + encodeURI(book.file) + '" target="_blank" rel="noopener noreferrer">' +
                    'Abrir PDF ' +
                    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>' +
                '</a>' +
            '</article>';
        }).join('');
    }

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) { t.classList.remove('tab--active'); });
            tab.classList.add('tab--active');
            activeFilter = tab.dataset.bibfilter || 'todos';
            renderBooks();
        });
    });

    if (searchInput) searchInput.addEventListener('input', renderBooks);

    window.GalileuBiblioteca = {
        searchItems: function () {
            return BOOKS.map(function (book) {
                return {
                    title: book.title,
                    author: book.author,
                    category: CATEGORY_LABELS[book.category] || book.category,
                    grade: book.grade
                };
            });
        },
        focus: function (term) {
            if (searchInput) searchInput.value = term || '';
            activeFilter = 'todos';
            tabs.forEach(function (tab) {
                tab.classList.toggle('tab--active', (tab.dataset.bibfilter || 'todos') === 'todos');
            });
            renderBooks();
        }
    };

    renderStats();
    renderBooks();
})();
