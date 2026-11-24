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
            desc: 'Guia do PES Final Level: níveis CEFR, A2 Key, B1 Preliminary, MET Go e o dia da prova.',
            resumo: {
                sections: [
                    {
                        title: 'O guia',
                        paragraphs: [
                            'Guia do PES Final Level com a live Test Ready Mindset, as dúvidas do Guide oficial da escola e o Student\'s Guide do PES Final Level.',
                            'O resumo reúne os detalhes da preparação para você não precisar assistir a nenhum vídeo nem procurar em outro material.'
                        ]
                    },
                    {
                        title: 'O que é o programa e por que fazer a prova',
                        paragraphs: [
                            'O PES Final Level é um programa da Arco Educação e do PES English. Ele oferece materiais preparatórios, simulados e custeia exames oficiais de proficiência em inglês.'
                        ],
                        items: [
                            'Validade vitalícia e reconhecimento global: aceito por mais de 25 mil instituições (universidades, empresas e governos) no mundo. O certificado não expira.',
                            'Mobilidade acadêmica: pré-requisito para bolsas, High School no exterior e admissão em faculdades internacionais.',
                            'Marco de conquista: comprova a evolução no idioma ao encerrar o Ensino Fundamental II.',
                            'Sem custo familiar: a taxa do exame é custeada pelo grupo Arco/PES.'
                        ]
                    },
                    {
                        title: 'Níveis CEFR e pontuação',
                        image: {
                            src: 'img/cam-cefr.svg',
                            alt: 'Escala CEFR: A1 básico inicial, A2 básico independente, B1 intermediário e B2 intermediário avançado',
                            w: 760,
                            h: 200
                        },
                        paragraphs: [
                            'Os exames seguem o CEFR, o Quadro Europeu Comum de Referência para Línguas.'
                        ],
                        items: [
                            'A1: básico inicial.',
                            'A2: básico independente. Compreende frases simples, rotinas e mensagens do dia a dia.',
                            'B1: intermediário/independente. Compreende pontos principais, produz textos simples e expressa opiniões e planos.',
                            'B2: intermediário avançado.'
                        ],
                        groups: [
                            {
                                title: 'Pontuação flexível',
                                image: {
                                    src: 'img/cam-pontuacao.svg',
                                    alt: 'Se superar o nível, A2 pode virar B1 e B1 pode virar B2. Se ficar abaixo, B1 vira A2 e A2 vira A1. Cada habilidade vale 25 por cento.',
                                    w: 760,
                                    h: 280
                                },
                                paragraphs: [
                                    'A prova mede o desempenho exato e atesta o nível real.'
                                ],
                                items: [
                                    'Se superar as expectativas: na prova A2, um resultado excepcional pode gerar certificado B1. Na prova B1, um resultado muito bom pode gerar certificado B2.',
                                    'Se a nota ficar abaixo do mínimo do nível inscrito, o certificado sai no nível imediatamente inferior. Quem faz B1 pode receber A2. Quem faz A2 pode receber A1. Ninguém sai sem certificado.',
                                    'As quatro habilidades têm o mesmo peso: Reading, Writing, Listening e Speaking valem 25% cada.'
                                ]
                            }
                        ]
                    },
                    {
                        title: 'Estrutura dos exames',
                        image: {
                            src: 'img/cam-exames.svg',
                            alt: 'A2 Key em cerca de 1 hora e 40, B1 Preliminary em cerca de 2 horas e 10, e MET Go digital em cerca de 2 horas e 30',
                            w: 760,
                            h: 250
                        },
                        groups: [
                            {
                                title: 'Cambridge em papel, na escola',
                                paragraphs: [
                                    'A prova em papel acontece na escola quando há no mínimo 15 alunos inscritos. O Speaking é presencial.'
                                ]
                            },
                            {
                                title: 'A2 Key for Schools (KET)',
                                paragraphs: ['Duração de cerca de 1h40.'],
                                items: [
                                    'Reading e Writing (1 hora, 50% da nota): avisos, e-mails e textos curtos; mensagens simples e uma história a partir de imagens.',
                                    'Listening (30 minutos, 25% da nota): 5 partes, áudios do dia a dia tocados duas vezes.',
                                    'Speaking (8 a 10 minutos em dupla, 25% da nota): perguntas pessoais e discussão de imagens com o examinador.'
                                ]
                            },
                            {
                                title: 'B1 Preliminary for Schools (PET)',
                                paragraphs: ['Duração de cerca de 2h10.'],
                                items: [
                                    'Reading (45 minutos, 25% da nota): artigos, cartas e textos mais elaborados.',
                                    'Writing (45 minutos, 25% da nota): resposta a um e-mail de cerca de 100 palavras e um artigo ou uma história.',
                                    'Listening (30 minutos, 25% da nota): conversas e entrevistas mais longas.',
                                    'Speaking (10 a 12 minutos em dupla, 25% da nota): entrevista individual, descrição de foto e debate sobre uma situação hipotética.'
                                ]
                            },
                            {
                                title: 'MET Go! Digital (Michigan)',
                                paragraphs: [
                                    'Usado quando a escola não tem o mínimo de inscritos da Cambridge, ou no formato 100% digital. É multinível, do A1 ao B1, e dura cerca de 2h30.'
                                ],
                                items: [
                                    'Reading (30 minutos): lacunas de gramática, vocabulário e textos narrativos ou informativos.',
                                    'Writing (30 minutos): história a partir de tirinha, relato de experiência pessoal e opinião com justificativa.',
                                    'Listening (30 minutos): identificação de imagens, diálogos e anúncios.',
                                    'Speaking (10 a 12 minutos): respostas gravadas na plataforma, com aquecimento, comparação de imagens e perguntas de opinião.'
                                ]
                            }
                        ]
                    },
                    {
                        title: 'Estratégias por habilidade',
                        groups: [
                            {
                                title: 'Reading',
                                items: [
                                    'Leia a pergunta antes do texto.',
                                    'Skimming: leitura rápida para a ideia geral. Scanning: busca por nomes, datas e números.',
                                    'Deduza a palavra desconhecida pelo contexto. Não trave nela.',
                                    'Chute consciente: não deixe questão em branco. Erro não tira ponto.'
                                ]
                            },
                            {
                                title: 'Writing',
                                items: [
                                    'Faça o esqueleto: início, meio e fim em tópicos, em vez de um rascunho longo.',
                                    'Use conectores simples: and, but, so, because, then.',
                                    'Varie o vocabulário. Evite repetir nice, good e interesting.',
                                    'Cumpra a contagem de palavras pedida para não perder ponto de estrutura.'
                                ]
                            },
                            {
                                title: 'Listening',
                                items: [
                                    'O áudio toca exatamente duas vezes. A primeira para responder, a segunda para confirmar.',
                                    'O sotaque é sobretudo britânico, com variações internacionais do dia a dia.',
                                    'Leia o enunciado antes de o áudio começar.'
                                ]
                            },
                            {
                                title: 'Speaking',
                                items: [
                                    'A nota é individual. Na Cambridge em dupla, o desempenho da dupla não muda a sua nota.',
                                    'Responda com frases completas, não só Yes ou No. Use I think... e In my opinion...',
                                    'Se travar, peça Could you repeat, please? e continue. O foco é a comunicação fluida.'
                                ]
                            }
                        ]
                    },
                    {
                        title: 'Checklist do dia da prova',
                        groups: [
                            {
                                title: 'Na noite anterior',
                                items: [
                                    'Durma bem e faça refeições leves.',
                                    'Separe roupas confortáveis.'
                                ]
                            },
                            {
                                title: 'Material obrigatório',
                                items: [
                                    'Documento físico original com foto (RG ou passaporte). Cópia, foto e versão no celular não valem, e sem o documento não dá para fazer a prova.',
                                    'A2 Key: lápis e borracha.',
                                    'B1 Preliminary: caneta azul ou preta para o Writing, além de lápis e borracha.',
                                    'Água em garrafa transparente, sem rótulo e sem palavras em inglês.',
                                    'Não coma durante a prova, para não sujar gabarito ou teclado.'
                                ]
                            },
                            {
                                title: 'MET Go! em casa (At Home)',
                                items: [
                                    'Ambiente silencioso e individual.',
                                    'Computador com webcam comum. 720p basta para o monitoramento.',
                                    'Teste microfone, áudio e tenha um fone reserva.'
                                ]
                            }
                        ]
                    },
                    {
                        title: 'Ferramentas gratuitas',
                        items: [
                            'Write & Improve (Cambridge): corrige o texto na hora, de graça.',
                            'Speak & Improve (Cambridge): o robô Sandi pratica a fala e devolve uma nota na escala CEFR.',
                            'Learning English: atividades gratuitas de leitura e escuta, separadas por nível.'
                        ]
                    },
                    {
                        title: 'Prazos, resultados e faltas',
                        items: [
                            'Notas online: cerca de 1 mês a 1 mês e meio depois do exame.',
                            'Certificado físico da Cambridge: chega à escola em cerca de 2 meses e meio a 3 meses.',
                            'MET Go!: relatório e certificado digital vão para a coordenação da escola.',
                            'Falta sem justificativa cancela a inscrição, porque a escola e a Arco pagam o exame.',
                            'Falta por saúde exige atestado médico para tentar remarcar com a aplicadora.'
                        ]
                    },
                    {
                        title: 'Plano B se der branco',
                        items: [
                            'Respire e pare por 5 segundos.',
                            'Releia o comando da questão com calma.',
                            'Use o contexto para deduzir o significado.',
                            'Se continuar em dúvida, pule e volte no final. Não deixe questão em branco.'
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

    function activityText(item) {
        var parts = [];
        function walk(value) {
            if (value == null) return;
            if (typeof value === 'string' || typeof value === 'number') {
                parts.push(String(value));
                return;
            }
            if (Array.isArray(value)) {
                value.forEach(walk);
                return;
            }
            if (typeof value === 'object') {
                ['title', 'desc', 'alt', 'paragraphs', 'items', 'prompt', 'answer', 'text', 'groups', 'sections', 'questions'].forEach(function (key) {
                    if (value[key] != null) walk(value[key]);
                });
            }
        }
        walk(item.desc);
        walk(item.resumo);
        walk(item.questions);
        return parts.join(' ');
    }

    function searchItems() {
        return ATIVIDADES.filter(function (item) { return !item.demo; }).map(function (item) {
            return {
                id: item.id,
                title: item.title,
                subject: item.subject,
                emoji: item.emoji,
                type: item.type,
                text: activityText(item)
            };
        });
    }

    window.GalileuAtividades = {
        getPendingTitles: getPendingTitles,
        searchItems: searchItems,
        open: openDetail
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
    var listAnimate = false;
    var tabPill = null;

    function moveTabPill(animate) {
        var bar = document.getElementById('ativTabs');
        if (!bar || !tabPill) return;
        var tab = bar.querySelector('.tab--active');
        if (!tab || !tab.offsetWidth) return;
        var reduce = window.GalileuMotion && window.GalileuMotion.reduced;
        if (!animate || reduce) {
            tabPill.style.transition = 'none';
            tabPill.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
            tabPill.style.width = tab.offsetWidth + 'px';
            void tabPill.offsetWidth;
            tabPill.style.transition = '';
            return;
        }
        tabPill.style.transform = 'translateX(' + tab.offsetLeft + 'px)';
        tabPill.style.width = tab.offsetWidth + 'px';
    }

    (function setupTabPill() {
        var bar = document.getElementById('ativTabs');
        if (!bar || !tabs.length) return;
        tabPill = document.createElement('span');
        tabPill.className = 'tabs__pill';
        tabPill.setAttribute('aria-hidden', 'true');
        bar.insertBefore(tabPill, bar.firstChild);
        if (window.ResizeObserver) {
            var tabObserver = new ResizeObserver(function () { moveTabPill(false); });
            tabObserver.observe(bar);
        }
        moveTabPill(false);
    })();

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
            if (section.image) {
                body += '<img class="ativ-block__img" src="' + esc(section.image.src) + '" alt="' + esc(section.image.alt) + '" width="' + esc(section.image.w) + '" height="' + esc(section.image.h) + '" loading="lazy">';
            }
            (section.paragraphs || []).forEach(function (paragraph) {
                body += '<p>' + esc(paragraph) + '</p>';
            });
            body += renderList(section.items);
            (section.groups || []).forEach(function (group) {
                body += '<h4>' + esc(group.title) + '</h4>';
                if (group.image) {
                    body += '<img class="ativ-block__img" src="' + esc(group.image.src) + '" alt="' + esc(group.image.alt) + '" width="' + esc(group.image.w) + '" height="' + esc(group.image.h) + '" loading="lazy">';
                }
                (group.paragraphs || []).forEach(function (paragraph) {
                    body += '<p>' + esc(paragraph) + '</p>';
                });
                body += renderList(group.items);
            });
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
        if (detailBody) {
            detailBody.innerHTML = item.resumo ? renderResumo(item.resumo) : renderAnswers(item);
            detailBody.classList.remove('ativ-answers--in');
        }

        if (browse) browse.hidden = true;
        if (pageHead) pageHead.hidden = true;
        detail.hidden = false;
        if (detailBody && !(window.GalileuMotion && window.GalileuMotion.reduced)) {
            void detailBody.offsetWidth;
            detailBody.classList.add('ativ-answers--in');
        }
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
            if (listAnimate) cls += ' ativ-card--in';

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
        if (listAnimate && !(window.GalileuMotion && window.GalileuMotion.reduced)) {
            var fresh = list.querySelectorAll('.ativ-card--in');
            fresh.forEach(function (card, index) {
                card.style.animationDelay = (Math.min(index, 6) * 0.04) + 's';
            });
            window.setTimeout(function () {
                fresh.forEach(function (card) {
                    card.classList.remove('ativ-card--in');
                    card.style.animationDelay = '';
                });
            }, 520);
        }
        listAnimate = false;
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
            moveTabPill(true);
            listAnimate = true;
            render();
        });
    });

    if (search) search.addEventListener('input', render);

    list.addEventListener('click', function (e) {
        var el = e.target.nodeType === 1 ? e.target : e.target.parentElement;
        var card = el && el.closest('[data-ativ-id]');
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
