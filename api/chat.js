export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const { messages, model } = req.body;
  const OPENROUTER_KEY = process.env.OPENROUTER_KEY || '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';
  const NEMOTRON_KEY = process.env.NEMOTRON_KEY || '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';

  const selectedModel = model || "google/gemma-4-26b-a4b-it";
  const activeKey = selectedModel.includes('nemotron') ? NEMOTRON_KEY : OPENROUTER_KEY;

  if (!activeKey) {
    return res.status(500).json({ error: 'Chave de API não configurada no servidor' });
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${activeKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://colegiogalileu.vercel.app",
        "X-Title": "Colégio Galileu Portal"
      },
      body: JSON.stringify({
        model: model || "google/gemma-4-26b-a4b-it",
        messages: messages
      })
    });

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error("Erro na Vercel API:", error);
    return res.status(500).json({ error: 'Erro ao se conectar ao OpenRouter' });
  }
}
