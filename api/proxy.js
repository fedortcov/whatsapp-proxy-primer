export default async function handler(req, res) {
  // Разрешаем запросы с вашего домена
  res.setHeader('Access-Control-Allow-Origin', 'https://fedortcov.ru');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Обрабатываем preflight запросы
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { number } = req.body;

    if (!number) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    // Делаем запрос к WhatsGate API
    const response = await fetch('https://whatsgate.ru/api/v1/check', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Api-Key': '3YWjMFwPkyBFh3WrosII8asyHHa7M-3-'
      },
      body: JSON.stringify({
        WhatsappID: '68c42b1d8cc4d',
        number: number
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${await response.text()}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: error.message });
  }
}
