/* =====================================================================
   Colégio Galileu — Chat Galileu AI
   Integração com OpenRouter API (client-side direto)
   ===================================================================== */
(function () {
    'use strict';

    const SYSTEM_PROMPT = `Você é o Galileu AI, assistente educacional do Colégio Galileu. Ajude os alunos com:
- Dúvidas sobre matérias (Matemática, Física, Química, Biologia, História, Geografia, Português, Inglês, Literatura, Filosofia, Redação)
- Resumos de conteúdo
- Explicações de conceitos
- Dicas de estudo e organização
- Preparação para provas

Seja amigável, didático e objetivo. Use exemplos práticos quando possível. Responda em português brasileiro. Formate com markdown quando necessário para melhor legibilidade.`;

    const MODELS = [
        { id: 'google/gemma-4-31b-it', name: 'Gemma 4 31B', desc: 'Modelo ativo do portal', available: true },
        { id: 'google/gemma-3-27b-it', name: 'Gemma 3 27B', desc: 'Indisponível no momento', available: false },
        { id: 'google/gemma-4-27b-it', name: 'Gemma 4 27B', desc: 'Indisponível no momento', available: false },
        { id: 'nvidia/llama-3.1-nemotron-70b-instruct', name: 'Nemotron 70B', desc: 'Indisponível no momento', available: false },
        { id: 'meta-llama/llama-4-maverick', name: 'Llama 4 Maverick', desc: 'Indisponível no momento', available: false }
    ];

    let currentModel = (window.CONFIG && window.CONFIG.DEFAULT_MODEL) || 'google/gemma-4-31b-it';
    let messages = [];
    let isGenerating = false;

    // DOM
    const chatMessages = document.getElementById('chatMessages');
    const chatWelcome = document.getElementById('chatWelcome');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatSettings = document.getElementById('chatSettings');
    const settingsToggle = document.getElementById('chatSettingsToggle');
    const clearBtn = document.getElementById('chatClear');
    const modelBtns = document.getElementById('chatModelBtns');

    if (!chatMessages || !chatInput) return;

    // Renderiza botões de modelos
    function renderModels() {
        if (!modelBtns) return;
        modelBtns.innerHTML = MODELS.map(function (m) {
            if (!m.available) {
                return '<button class="chat-model-btn chat-model-btn--disabled" type="button" disabled title="' + m.desc + '">' +
                    m.name + '<span class="chat-model-btn__tag">Indisponível</span></button>';
            }
            const active = m.id === currentModel ? ' chat-model-btn--active' : '';
            return '<button class="chat-model-btn' + active + '" type="button" data-model="' + m.id + '" title="' + m.desc + '">' + m.name + '</button>';
        }).join('');
    }
    renderModels();

    // Toggle settings
    if (settingsToggle && chatSettings) {
        settingsToggle.addEventListener('click', function () {
            chatSettings.classList.toggle('open');
            settingsToggle.classList.toggle('chat-header__btn--active');
        });
    }

    // Seleciona modelo
    if (modelBtns) {
        modelBtns.addEventListener('click', function (e) {
            const btn = e.target.closest('.chat-model-btn');
            if (!btn || btn.disabled || btn.classList.contains('chat-model-btn--disabled')) return;
            currentModel = btn.dataset.model;
            renderModels();
        });
    }

    // Limpar conversa
    function clearChat() {
        messages = [];
        chatMessages.innerHTML = '';
        if (chatWelcome) chatWelcome.style.display = '';
    }

    if (clearBtn) clearBtn.addEventListener('click', clearChat);

    var newBtn = document.getElementById('chatNewBtn');
    if (newBtn) newBtn.addEventListener('click', clearChat);

    // Sugestões
    document.addEventListener('click', function (e) {
        const suggest = e.target.closest('.chat-suggest');
        if (suggest) {
            chatInput.value = suggest.textContent;
            sendMessage();
        }
    });

    function syncSendButton() {
        if (!chatSend) return;
        chatSend.disabled = chatInput.value.trim() === '' || isGenerating;
    }

    function resizeChatInput() {
        chatInput.style.height = 'auto';
        chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
    }

    // Auto-resize textarea + habilita botão enviar
    chatInput.addEventListener('input', function () {
        resizeChatInput();
        syncSendButton();
    });

    chatInput.addEventListener('keyup', syncSendButton);
    chatInput.addEventListener('paste', function () {
        setTimeout(syncSendButton, 0);
    });

    // Enter para enviar (Shift+Enter para nova linha)
    chatInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Botão enviar
    if (chatSend) {
        chatSend.addEventListener('click', sendMessage);
    }

    function isChatMaintenance() {
        var overlay = document.getElementById('chatOverlay');
        return !!(overlay && overlay.classList.contains('chat-overlay--maintenance'));
    }

    function sendMessage() {
        if (isChatMaintenance()) return;
        const text = chatInput.value.trim();
        if (!text || isGenerating) return;

        if (chatWelcome) chatWelcome.style.display = 'none';

        appendMessage('user', text);
        messages.push({ role: 'user', content: text });

        chatInput.value = '';
        chatInput.style.height = 'auto';
        syncSendButton();

        generateResponse();
    }

    function appendMessage(role, content) {
        const div = document.createElement('div');
        div.className = 'chat-msg chat-msg--' + (role === 'user' ? 'user' : 'ai');

        const avatar = role === 'user' ? 'EU' : 'G';
        div.innerHTML =
            '<div class="chat-msg__avatar">' + avatar + '</div>' +
            '<div class="chat-msg__bubble">' + formatContent(content) + '</div>';

        chatMessages.appendChild(div);
        scrollToBottom();
        return div;
    }

    function appendTyping() {
        const div = document.createElement('div');
        div.className = 'chat-msg chat-msg--ai';
        div.id = 'chatTyping';
        div.innerHTML =
            '<div class="chat-msg__avatar">G</div>' +
            '<div class="chat-msg__bubble"><div class="chat-typing"><span class="chat-typing__dot"></span><span class="chat-typing__dot"></span><span class="chat-typing__dot"></span></div></div>';
        chatMessages.appendChild(div);
        scrollToBottom();
    }

    function removeTyping() {
        var el = document.getElementById('chatTyping');
        if (el) el.remove();
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function formatContent(text) {
        if (!text) return '';
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.+?)\*/g, '<em>$1</em>')
            .replace(/`(.+?)`/g, '<code style="background:var(--gray-light);padding:2px 6px;border-radius:6px;font-size:13px;">$1</code>')
            .replace(/\n/g, '<br>');
    }

    function getApiKey() {
        if (!window.CONFIG) return null;
        return window.CONFIG.OPENROUTER_KEY || null;
    }

    function extractAssistantText(data) {
        if (!data || !data.choices || !data.choices[0] || !data.choices[0].message) return '';
        var msg = data.choices[0].message;
        return msg.content || msg.reasoning || '';
    }

    function formatApiError(data, fallback) {
        if (data && data.error) {
            return data.error.message || JSON.stringify(data.error);
        }
        return fallback;
    }

    async function requestChatCompletion(payload) {
        var key = getApiKey();
        var controller = new AbortController();
        var timeoutId = setTimeout(function () { controller.abort(); }, 90000);

        try {
            var response;
            var data;

            if (key) {
                response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        Authorization: 'Bearer ' + key,
                        'Content-Type': 'application/json',
                        'HTTP-Referer': window.location.origin || 'https://colegiogalileu.vercel.app',
                        'X-Title': 'Colégio Galileu Portal'
                    },
                    body: JSON.stringify(payload),
                    signal: controller.signal
                });
                data = await response.json();
            } else {
                response = await fetch('/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                    signal: controller.signal
                });
                data = await response.json();
            }

            if (!response.ok) {
                throw new Error(formatApiError(data, 'Erro HTTP ' + response.status));
            }

            if (data.error) {
                throw new Error(formatApiError(data, 'Erro da API'));
            }

            return data;
        } finally {
            clearTimeout(timeoutId);
        }
    }

    async function generateResponse() {
        isGenerating = true;
        syncSendButton();
        appendTyping();

        if (window.location.protocol === 'file:') {
            removeTyping();
            appendMessage('ai', 'Abra o portal via servidor local (http://localhost:8765) em vez do arquivo direto no disco.');
            isGenerating = false;
            syncSendButton();
            return;
        }

        var modelConfig = MODELS.find(function (m) { return m.id === currentModel; });
        if (!modelConfig || !modelConfig.available) {
            currentModel = 'google/gemma-4-31b-it';
        }

        var payload = {
            model: currentModel,
            messages: [{ role: 'system', content: SYSTEM_PROMPT }].concat(messages),
            max_tokens: 2048,
            stream: false
        };

        if (!getApiKey() && window.location.hostname === 'localhost') {
            removeTyping();
            appendMessage('ai', 'Erro: chave de API não encontrada. Verifique se o arquivo config.js existe na pasta do projeto.');
            isGenerating = false;
            syncSendButton();
            return;
        }

        try {
            var data = await requestChatCompletion(payload);
            var aiText = extractAssistantText(data);

            removeTyping();

            if (aiText) {
                messages.push({ role: 'assistant', content: aiText });
                appendMessage('ai', aiText);
            } else {
                appendMessage('ai', 'Desculpe, não consegui gerar uma resposta. Tente novamente.');
            }
        } catch (err) {
            removeTyping();
            var msg = err.name === 'AbortError'
                ? 'A resposta demorou demais. Tente novamente.'
                : err.message;
            appendMessage('ai', 'Erro: ' + msg);
        }

        isGenerating = false;
        syncSendButton();
    }
})();
