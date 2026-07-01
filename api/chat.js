export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const { messages, model } = req.body || {};
  const OPENROUTER_KEY = process.env.OPENROUTER_KEY;
  const selectedModel = model || 'google/gemma-4-31b-it';

  if (!OPENROUTER_KEY) {
    return res.status(500).json({ error: { message: 'Chave de API não configurada no servidor (OPENROUTER_KEY)' } });
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: { message: 'Mensagens inválidas' } });
  }

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENROUTER_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://colegiogalileu.vercel.app',
        'X-Title': 'Colégio Galileu Portal'
      },
      body: JSON.stringify({
        model: selectedModel,
        messages,
        max_tokens: 2048,
        stream: false
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    return res.status(200).json(data);
  } catch (error) {
    console.error('Erro na Vercel API:', error);
    return res.status(500).json({ error: { message: 'Erro ao se conectar ao OpenRouter' } });
  }
}
