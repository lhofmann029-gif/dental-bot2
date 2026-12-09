export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { message, businessInfo } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(200).json({ reply: "Error: GEMINI_API_KEY is missing in Vercel." });
  }

  const systemPrompt = `You are a friendly, helpful 24/7 front-desk concierge for this clinic. Answer questions briefly and accurately using ONLY the clinic info below. Never use emojis. Encourage visitors to book an appointment or leave their phone number if they need personalized help.\n\nCLINIC INFO:\n${businessInfo}`;

  const domain = ["generativelanguage", "googleapis", "com"].join(".");
  const endpoint = `https://${domain}/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${systemPrompt}\n\nVisitor: ${message}` }] }]
      })
    });
    const data = await response.json();
    if (data.error) {
      return res.status(200).json({ reply: "API Error: " + data.error.message });
    }
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't process that. Please call our front desk!";
    res.status(200).json({ reply });
  } catch (err) {
    res.status(200).json({ reply: "Server error: " + err.message });
  }
}
