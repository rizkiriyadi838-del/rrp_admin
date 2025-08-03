const express = require('express');
const axios = require('axios');
require('dotenv').config();
const { generateReply } = require('./utils/prompt');

const app = express();
app.use(express.json());

app.post('/webhook', async (req, res) => {
  const { message, phone } = req.body;

  try {
    const reply = await generateReply(message);

    await axios.post('https://console.wablas.com/api/v2/send-message', {
      phone: phone,
      message: reply
    }, {
      headers: {
        Authorization: process.env.WABLAS_TOKEN
      }
    });

    res.sendStatus(200);
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).send('Something went wrong');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`rrpbot server running on port ${PORT}`));
