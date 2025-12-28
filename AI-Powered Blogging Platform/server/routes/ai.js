const express = require('express');
const axios = require('axios');
const router = express.Router();
const auth = require('../middleware/auth');

// Simple AI suggestion endpoint.
// Accepts { draft, prompt, type } where type can be "expand", "title", "seo"
router.post('/suggest', auth, async (req, res) => {
  const { draft = '', prompt = '', type = 'expand' } = req.body;
  try {
    const system = `You are an assistant that helps blog authors. Provide helpful, SEO-friendly output. Respond in JSON where applicable.`;
    const userMessage = `Type: ${type}\nDraft: ${draft}\nPrompt: ${prompt}\nReturn a concise result suitable for insertion into a markdown editor.`;

    const oresp = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o-mini', // swap to the model you prefer
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: userMessage }
      ],
      max_tokens: 500,
      temperature: 0.8
    }, {
      headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }
    });

    const aiText = oresp.data?.choices?.[0]?.message?.content || '';
    res.json({ suggestion: aiText });
  } catch (err) {
    console.error('AI error', err?.response?.data || err.message);
    res.status(500).json({ error: 'AI request failed', details: err?.response?.data || err.message });
  }
});

module.exports = router;