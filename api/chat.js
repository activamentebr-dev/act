// Função serverless da Vercel.
// Fica em /api/chat porque o arquivo está em api/chat.js.
// Guarda a chave da Anthropic em segredo (variável de ambiente ANTHROPIC_API_KEY)
// e repassa a conversa pra API oficial.

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Método não permitido' });
    return;
  }

  const { system, messages } = req.body || {};

  if (!system || !messages) {
    res.status(400).json({ error: 'Faltou system ou messages no corpo da requisição' });
    return;
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    res.status(500).json({ error: 'ANTHROPIC_API_KEY não configurada nas variáveis de ambiente da Vercel' });
    return;
  }

  try {
    const resposta = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-5', // modelo atual da API da Anthropic (ajuste aqui se quiser trocar depois)
        max_tokens: 1500,
        system,
        messages,
        tools: [
          { type: 'web_search_20250305', name: 'web_search' }
        ],
      }),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      res.status(resposta.status).json({ error: 'Erro retornado pela Anthropic', detalhe: dados });
      return;
    }

    res.status(200).json(dados);
  } catch (erro) {
    res.status(500).json({ error: 'Erro ao falar com o modelo', detalhe: String(erro) });
  }
};
