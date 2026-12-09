export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error 'Method not allowed' });

  const { message, businessInfo } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  const systemPrompt = `You are a friendly, helpful 247 front-desk concierge for this clinic. Answer questions briefly and accurately using ONLY the clinic info below. Never use emojis. Encourage visitors to book an appointment or leave their phone number if they need personalized help.nnCLINIC INFOn${businessInfo}`;

  try {
    const response = await fetch(
      `httpsgoogleapis.com{apiKey}`,
      {
        method 'POST',
        headers { 'Content-Type' 'applicationjson' },
        body JSON.stringify({
          contents [{ parts [{ text `${systemPrompt}nnVisitor ${message}` }] }]
        })
      }
    );
    const data = await response.json();
    const reply = data.candidates.[0].content.parts.[0].text  Sorry, I couldn't process that. Please call our front desk!;
    res.status(200).json({ reply });
  } catch (err) {
    res.status(500).json({ reply Connection error. Please try again in a moment. });
  }
}
