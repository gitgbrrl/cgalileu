/* Gera páginas base de resumo a partir da configuração abaixo. */
const fs = require('fs');
const path = require('path');

const SUBJECTS = [
    {
        id: 'geografia',
        name: 'Geografia',
        emoji: '🌎',
        tema: 'Europa',
        lede: 'Regiões, climas, população e integração europeia — resumo para a prova.',
        trimestre: '2º Trimestre'
    },
    {
        id: 'fisica',
        name: 'Física',
        emoji: '🧲',
        tema: 'Óptica geométrica',
        lede: 'Luz, espectro, propagação, cores e fenômenos ópticos.',
        trimestre: '2º Trimestre'
    },
    {
        id: 'historia',
        name: 'História',
        emoji: '🏛️',
        tema: 'Crise de 1929',
        lede: 'Grande Depressão, totalitarismos e caminhos para a Segunda Guerra.',
        trimestre: '2º Trimestre'
    },
    {
        id: 'portugues',
        name: 'Português',
        emoji: '📖',
        tema: 'Gramática e interpretação',
        lede: 'Revisão de conteúdos linguísticos e leitura para a avaliação.',
        trimestre: '2º Trimestre'
    },
    {
        id: 'literatura',
        name: 'Literatura',
        emoji: '📚',
        tema: 'Movimentos literários',
        lede: 'Autores, obras e contexto histórico dos principais movimentos.',
        trimestre: '2º Trimestre'
    },
    {
        id: 'biologia',
        name: 'Biologia',
        emoji: '🔬',
        tema: 'Ecologia',
        lede: 'Ecossistemas, cadeias alimentares e relações ecológicas.',
        trimestre: '2º Trimestre'
    },
    {
        id: 'matematica',
        name: 'Matemática',
        emoji: '➕',
        tema: 'Funções',
        lede: 'Conceitos, gráficos e aplicações das funções estudadas.',
        trimestre: '2º Trimestre'
    },
    {
        id: 'redacao',
        name: 'Redação',
        emoji: '✍️',
        tema: 'Dissertação argumentativa',
        lede: 'Estrutura, coesão, repertório e dicas para a prova escrita.',
        trimestre: '2º Trimestre'
    },
    {
        id: 'quimica',
        name: 'Química',
        emoji: '⚗️',
        tema: 'Ligações químicas',
        lede: 'Íons, moléculas, polaridade e propriedades das substâncias.',
        trimestre: '2º Trimestre'
    },
    {
        id: 'ingles',
        name: 'Inglês',
        emoji: '🌐',
        tema: 'Reading & vocabulary',
        lede: 'Compreensão de textos, vocabulário e estruturas para a prova.',
        trimestre: '2º Trimestre'
    },
    {
        id: 'filosofia',
        name: 'Filosofia',
        emoji: '🧠',
        tema: 'Ética e política',
        lede: 'Correntes filosóficas, conceitos e autores para revisão.',
        trimestre: '2º Trimestre'
    }
];

const SECTIONS = [
    { id: 'introducao', tag: 'Introdução', title: 'Visão geral', icon: '📋' },
    { id: 'conceitos', tag: 'Conceitos', title: 'Ideias principais', icon: '💡' },
    { id: 'topicos', tag: 'Tópicos', title: 'Conteúdos da prova', icon: '📌' },
    { id: 'resumao', tag: 'Resumão', title: 'Revisão rápida', icon: '⚡' }
];

function buildHtml(subject) {
    const navItems = SECTIONS.map(function (s) {
        return '                        <li><a href="#' + s.id + '">' + s.title + '</a></li>';
    }).join('\n');

    const sections = SECTIONS.map(function (s) {
        return [
            '                <article class="resumo-section" id="' + s.id + '">',
            '                    <header class="resumo-section__head">',
            '                        <div class="resumo-section__icon" aria-hidden="true">' + s.icon + '</div>',
            '                        <div>',
            '                            <span class="resumo-section__tag">' + s.tag + '</span>',
            '                            <h2 class="resumo-section__title">' + s.title + '</h2>',
            '                        </div>',
            '                    </header>',
            '                    <div class="resumo-section__body">',
            '                        <div class="resumo-placeholder">',
            '                            <div class="resumo-placeholder__icon">📝</div>',
            '                            <p>Conteúdo em breve — adicione textos, listas e tabelas aqui.</p>',
            '                        </div>',
            '                    </div>',
            '                </article>'
        ].join('\n');
    }).join('\n\n');

    return '<!DOCTYPE html>\n' +
        '<html lang="pt-BR" data-subject="' + subject.id + '">\n' +
        '<head>\n' +
        '    <meta charset="UTF-8">\n' +
        '    <meta name="viewport" content="width=device-width, initial-scale=1">\n' +
        '    <title>Resumo — ' + subject.name + ' · Colégio Galileu</title>\n' +
        '    <link rel="stylesheet" href="resumo-galileu.css">\n' +
        '    <script src="clean-url.js"></script>\n' +
        '</head>\n' +
        '<body>\n' +
        '    <a class="resumo-back" href="../provas" aria-label="Voltar às provas">\n' +
        '        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>\n' +
        '        <span>Galileu</span>\n' +
        '    </a>\n' +
        '\n' +
        '    <header class="resumo-hero">\n' +
        '        <div class="resumo-hero__card">\n' +
        '            <div class="resumo-hero__content">\n' +
        '                <p class="resumo-hero__eyebrow"><span class="resumo-hero__emoji">' + subject.emoji + '</span> Colégio Galileu · ' + subject.name + '</p>\n' +
        '                <h1 class="resumo-hero__title">Resumo — ' + subject.tema + '</h1>\n' +
        '                <p class="resumo-hero__sub">' + subject.lede + '</p>\n' +
        '                <div class="resumo-hero__meta">\n' +
        '                    <span class="resumo-meta-chip"><strong>Tema:</strong> ' + subject.tema + '</span>\n' +
        '                    <span class="resumo-meta-chip"><strong>Trimestre:</strong> ' + subject.trimestre + '</span>\n' +
        '                    <span class="resumo-meta-chip"><strong>Matéria:</strong> ' + subject.name + '</span>\n' +
        '                </div>\n' +
        '            </div>\n' +
        '        </div>\n' +
        '    </header>\n' +
        '\n' +
        '    <div class="resumo-layout">\n' +
        '        <nav class="resumo-nav" aria-label="Nesta página">\n' +
        '            <p class="resumo-nav__label">Nesta página</p>\n' +
        '            <ul class="resumo-nav__list">\n' +
        navItems + '\n' +
        '                <li><a href="#quiz">Quiz</a></li>\n' +
        '            </ul>\n' +
        '        </nav>\n' +
        '\n' +
        '        <div class="resumo-content">\n' +
        sections + '\n' +
        '\n' +
        '            <section class="resumo-quiz" id="quiz">\n' +
        '                <div class="resumo-quiz__icon" aria-hidden="true">✅</div>\n' +
        '                <h2 class="resumo-quiz__title">Quiz de revisão</h2>\n' +
        '                <p class="resumo-quiz__sub">Exercícios e questões para testar o que você estudou neste resumo.</p>\n' +
        '                <div class="resumo-placeholder">\n' +
        '                    <div class="resumo-placeholder__icon">🚧</div>\n' +
        '                    <p>Quiz em breve — adicione questões objetivas e discursivas aqui.</p>\n' +
        '                </div>\n' +
        '            </section>\n' +
        '        </div>\n' +
        '    </div>\n' +
        '\n' +
        '    <footer class="resumo-footer">\n' +
        '        <p>Colégio Galileu · Resumo de <strong>' + subject.name + '</strong> · <a href="../provas">Voltar às provas</a></p>\n' +
        '    </footer>\n' +
        '</body>\n' +
        '</html>\n';
}

const dir = __dirname;

SUBJECTS.forEach(function (subject) {
    const file = path.join(dir, subject.id + '.html');
    fs.writeFileSync(file, buildHtml(subject), 'utf8');
    console.log('Gerado: ' + subject.id + '.html');
});
