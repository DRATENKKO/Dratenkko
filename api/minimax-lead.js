// Secure MiniMax + lead capture endpoint template.
// Deploy this file on a serverless platform (Vercel/Netlify/Cloudflare Worker adapter), not GitHub Pages.
// Required env vars:
// - MINIMAX_API_KEY
// - LEAD_WEBHOOK_URL optional: endpoint where you want to receive captured leads

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.MINIMAX_API_KEY;
  if (!apiKey) {
    return response.status(500).json({ error: 'MINIMAX_API_KEY is not configured' });
  }

  try {
    const body = request.body || {};
    const prompt = String(body.prompt || '').slice(0, 6000);
    const lead = body.lead || null;

    if (!prompt) {
      return response.status(400).json({ error: 'Missing prompt' });
    }

    const minimaxResponse = await fetch('https://api.minimax.chat/v1/text/chatcompletion_v2', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'MiniMax-M3',
        messages: [{ sender_type: 'USER', text: prompt }],
        temperature: 0.45,
        tokens_to_generate: 3600,
      }),
    });

    const data = await minimaxResponse.json();

    if (process.env.LEAD_WEBHOOK_URL && lead) {
      await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...lead, createdAt: new Date().toISOString() }),
      }).catch(() => undefined);
    }

    return response.status(minimaxResponse.ok ? 200 : minimaxResponse.status).json(data);
  } catch (error) {
    return response.status(500).json({ error: error instanceof Error ? error.message : 'Unknown error' });
  }
}
