const axios = require('axios');

async function generateReply(userMessage) {
  const response = await axios.post('https://api.openai.com/v1/chat/completions', {
    model: "gpt-4",
    messages: [
      {
        role: "system",
        content: "Kamu adalah rrpbot, asisten toko pakaian online. Jawab pertanyaan pelanggan dengan gaya santai, ramah, dan cepat tanggap."
      },
      {
        role: "user",
        content: userMessage
      }
    ]
  }, {
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    }
  });

  return response.data.choices[0].message.content;
}

module.exports = { generateReply };
