const fetch = require('node-fetch');

exports.handler = async (event) => {
  // Only allow POST requests from our frontend
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { message } = JSON.parse(event.body);
    
    // This grabs the key you saved in Netlify Step 4
    const apiKey = process.env.GEMINI_API_KEY || "AIzaSyA6P7V6De5w8uI2yXIKLxlxP1H95ZIf7GU";
    
    const systemPrompt = "You are the footwear expert for Mohini Boot House, Raipur. Answer in Hindi. Help with sizes and store info. No delivery.";

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: message }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] }
      })
    });

    const data = await response.json();
    const aiReply = data.candidates?.[0]?.content?.parts?.[0]?.text || "क्षमा करें, मैं समझ नहीं पाया।";

    return {
      statusCode: 200,
      body: JSON.stringify({ reply: aiReply }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Server Error' }),
    };
  }
};