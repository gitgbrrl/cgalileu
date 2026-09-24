/* =====================================================================
   Colégio Galileu — Deveres e listas (com respostas)
   ===================================================================== */
(function () {
    'use strict';

    var MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

    var SUBJECT_COLORS = {
        'Geral': '#3F4FF3',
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
            id: 'prova-cambridge',
            title: 'Prova Cambridge',
            subject: 'Inglês',
            emoji: '🎯',
            type: 'Resumo',
            due: null,
            status: 'pendente',
            cta: 'Ver resumo',
            desc: 'Test Ready Mindset: MET Go, A2 Key e B1 Preliminary, com dicas da live.',
            resumo: {
                live: {
                    id: 'Nrr47ZiphYE',
                    url: 'https://www.youtube.com/live/Nrr47ZiphYE',
                    title: 'Test Ready Mindset — PES English e Winner Exams'
                },
                sections: [
                    {
                        title: 'Visão geral',
                        paragraphs: [
                            'Live Test Ready Mindset, do PES English (Arco Educação) com a Winner Exams. O objetivo é orientar o 9º ano para as certificações internacionais de inglês financiadas pelo grupo Arco.'
                        ],
                        items: [
                            'Ana — apresentação e mediação.',
                            'Gabriel (Gabs) — especialista educacional da Arco Educação.',
                            'Geórgia — Winner Exams, centro autorizado de aplicação.',
                            'Mariana (Mari) — suporte de bastidores e do chat.'
                        ]
                    },
                    {
                        title: 'Por que a certificação importa',
                        items: [
                            'Mede o progresso: é uma métrica concreta da evolução no idioma.',
                            'Abre caminho para High School no exterior, graduação fora do país, intercâmbio e carreira em multinacional.',
                            'Marca o fim do Ensino Fundamental II com um registro formal.',
                            'Os exames são 100% custeados pelo Grupo Arco e pelo PES English.'
                        ]
                    },
                    {
                        title: 'Exames ofertados',
                        table: {
                            headers: ['Exame', 'Formato', 'Nível', 'Como é'],
                            rows: [
                                ['MET Go Digital (Michigan)', '100% digital, no computador com fone', 'Multinível: A1, A2 e B1', 'Reading, Writing, Listening e Speaking. O resultado indica o nível atingido.'],
                                ['A2 Key / KET (Cambridge)', 'Em papel, na escola', 'A2', 'Prova em papel. Parte oral presencial com examinador.'],
                                ['B1 Preliminary / PET (Cambridge)', 'Em papel, na escola', 'B1', 'Prova mais extensa em papel. Parte oral presencial em duplas.']
                            ]
                        }
                    },
                    {
                        title: 'Reading',
                        paragraphs: ['Textos curtos: avisos, e-mails, placas, anúncios e pequenos artigos.'],
                        items: [
                            'Leia a pergunta primeiro, para não travar em palavras desconhecidas.',
                            'Skimming: leitura rápida para pegar a ideia geral.',
                            'Scanning: varredura em busca de nomes, datas e números.',
                            'Não deixe resposta em branco. Se o tempo acabar, chute: erro não tira ponto.'
                        ]
                    },
                    {
                        title: 'Writing',
                        paragraphs: ['Mensagens curtas, e-mails de resposta (cerca de 100 palavras) ou histórias a partir de imagens e tirinhas.'],
                        items: [
                            'Faça um esqueleto, não um rascunho longo: começo, meio e fim em tópicos.',
                            'Use conectores simples: and, but, so, because, then.',
                            'Varie o vocabulário. Evite repetir nice, interesting e very good.',
                            'A2 Key usa lápis. B1 Preliminary exige caneta azul ou preta.'
                        ]
                    },
                    {
                        title: 'Listening',
                        paragraphs: ['Diálogos do dia a dia: mãe e filho, professor e aluno, anúncios e entrevistas.'],
                        items: [
                            'O áudio toca exatamente duas vezes. A primeira para responder, a segunda para conferir.',
                            'Pode haver sotaque americano, britânico, australiano e outros.',
                            'Treine antes com séries, filmes, podcasts e vídeos curtos em inglês.'
                        ]
                    },
                    {
                        title: 'Speaking',
                        items: [
                            'Cambridge: em duplas, presencial, de 8 a 12 minutos. Perguntas pessoais, descrição de imagens e debate.',
                            'MET Go: gravação individual no computador.',
                            'Responda com frases completas, não só Yes ou No.',
                            'Se errar, corrija e continue. A fluidez da comunicação é o foco.',
                            'Se não entender o examinador: Could you repeat, please?',
                            'Na prova em dupla, cada candidato recebe nota individual.'
                        ]
                    },
                    {
                        title: 'Antes da prova',
                        items: [
                            'Faça simulados cronometrados para controlar o tempo.',
                            'Pratique nas aulas com o Mission English e o Students Guide.',
                            'Na véspera, durma e se alimente bem.'
                        ]
                    },
                    {
                        title: 'No dia da prova',
                        items: [
                            'Leve o RG físico original com foto. Cópia, foto de celular e RG digital não são aceitos.',
                            'A garrafa de água deve ser transparente e sem rótulo, sem texto em inglês.',
                            'Chegue com antecedência no local indicado pela escola.'
                        ]
                    },
                    {
                        title: 'Resultados e faltas',
                        items: [
                            'Notas online: cerca de 1 mês a 1 mês e meio.',
                            'Certificado físico da Cambridge: cerca de 2 meses e meio a 3 meses.',
                            'MET Go: relatório e certificado digital enviados à escola.',
                            'Falta sem atestado ou justificativa médica: a remarcação fica por conta da família, porque a escola já pagou o exame.'
                        ]
                    }
                ]
            }
        },
        {
            id: 'teste',
            title: 'Atividade de teste',
            subject: 'Geral',
            emoji: '📝',
            type: 'Dever',
            due: null,
            status: 'pendente',
            demo: true,
            desc: 'Exemplo de dever. Clique para abrir as respostas.',
            questions: [
                {
                    prompt: 'Qual é o objetivo desta página?',
                    answer: 'Guardar deveres e listas, com as respostas já abertas ao clicar no card.'
                },
                {
                    prompt: 'O que aparece ao abrir um dever?',
                    answer: 'O enunciado de cada questão e a resposta logo abaixo, pronta para consultar.'
                },
                {
                    prompt: 'Como novos deveres entram aqui?',
                    answer: 'Cada atividade vira um card na lista. Ao clicar, esta mesma tela mostra as questões e o gabarito.'
                }
            ]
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

    function findById(id) {
        return ATIVIDADES.find(function (item) { return item.id === id; }) || null;
    }

    function getPendingTitles() {
        var now = new Date();
        return ATIVIDADES
            .filter(function (item) { return !item.demo; })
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

    var browse = document.getElementById('ativBrowse');
    var detail = document.getElementById('ativDetail');
    var detailTitle = document.getElementById('ativDetailTitle');
    var detailSub = document.getElementById('ativDetailSub');
    var detailBody = document.getElementById('ativDetailBody');
    var pageHead = document.querySelector('[data-view="atividades"] > .main-col > .page-head');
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

    function esc(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderList(items) {
        if (!items || !items.length) return '';
        return '<ul class="ativ-block__list">' + items.map(function (item) {
            return '<li>' + esc(item) + '</li>';
        }).join('') + '</ul>';
    }

    function renderResumo(resumo) {
        var html = '';
        var live = resumo.live;

        if (live && live.id) {
            html += '<article class="ativ-block ativ-live">' +
                '<h3>Live</h3>' +
                '<p>Assista à orientação Test Ready Mindset.</p>' +
                '<div class="ativ-live__frame">' +
                    '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(live.id) + '" title="' + esc(live.title || 'Live') + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>' +
                '</div>' +
                (live.url ? '<a class="ativ-live__link" href="' + esc(live.url) + '" target="_blank" rel="noopener noreferrer">Abrir no YouTube</a>' : '') +
            '</article>';
        }

        (resumo.sections || []).forEach(function (section) {
            var body = '';
            (section.paragraphs || []).forEach(function (paragraph) {
                body += '<p>' + esc(paragraph) + '</p>';
            });
            body += renderList(section.items);
            if (section.table) {
                body += '<div class="ativ-table-wrap"><table class="ativ-table"><thead><tr>' +
                    section.table.headers.map(function (header) {
                        return '<th>' + esc(header) + '</th>';
                    }).join('') +
                    '</tr></thead><tbody>' +
                    section.table.rows.map(function (row) {
                        return '<tr>' + row.map(function (cell) {
                            return '<td>' + esc(cell) + '</td>';
                        }).join('') + '</tr>';
                    }).join('') +
                    '</tbody></table></div>';
            }
            html += '<article class="ativ-block"><h3>' + esc(section.title) + '</h3>' + body + '</article>';
        });

        return html || '<p class="ativ-empty">Este resumo ainda não tem conteúdo.</p>';
    }

    function renderAnswers(item) {
        var questions = item.questions || [];
        if (!questions.length) {
            return '<p class="ativ-empty">Este dever ainda não tem respostas.</p>';
        }

        return questions.map(function (q, index) {
            return '<article class="ativ-q">' +
                '<span class="ativ-q__num">' + (index + 1) + '</span>' +
                '<div class="ativ-q__body">' +
                    '<h3 class="ativ-q__prompt">' + q.prompt + '</h3>' +
                    '<div class="ativ-q__answer">' +
                        '<span class="ativ-q__answer-label">Resposta</span>' +
                        '<p>' + q.answer + '</p>' +
                    '</div>' +
                '</div>' +
            '</article>';
        }).join('');
    }

    function openDetail(id) {
        var item = findById(id);
        if (!item || !detail) return;

        if (detailTitle) detailTitle.textContent = item.emoji + ' ' + item.title;
        if (detailSub) detailSub.textContent = item.subject + ' · ' + item.type;
        if (detailBody) detailBody.innerHTML = item.resumo ? renderResumo(item.resumo) : renderAnswers(item);

        if (browse) browse.hidden = true;
        if (pageHead) pageHead.hidden = true;
        detail.hidden = false;
        window.scrollTo(0, 0);
    }

    function closeDetail() {
        if (!detail || detail.hidden) return;
        detail.hidden = true;
        if (browse) browse.hidden = false;
        if (pageHead) pageHead.hidden = false;
        window.scrollTo(0, 0);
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

            var prazo = formatDue(date, now, status);

            return '<button type="button" class="' + cls + '" style="--ativ-color:' + color + '" data-ativ-id="' + item.id + '">' +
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
                    (prazo
                        ? '<span class="ativ-card__prazo">' +
                            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>' +
                            prazo +
                          '</span>'
                        : '<span class="ativ-card__prazo">Sem prazo</span>') +
                    '<span class="ativ-card__go">' + (item.cta || 'Ver respostas') + ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' +
                '</div>' +
            '</button>';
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

    list.addEventListener('click', function (e) {
        var card = e.target.closest('[data-ativ-id]');
        if (!card) return;
        openDetail(card.getAttribute('data-ativ-id'));
    });

    document.addEventListener('click', function (e) {
        var back = e.target.closest('[data-ativ-back]');
        if (!back) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        closeDetail();
    }, true);

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (!detail || detail.hidden) return;
        e.stopImmediatePropagation();
        closeDetail();
    }, true);

    document.querySelectorAll('[data-page="atividades"], [data-goto="atividades"]').forEach(function (el) {
        el.addEventListener('click', function () {
            closeDetail();
        });
    });

    render();
})();
