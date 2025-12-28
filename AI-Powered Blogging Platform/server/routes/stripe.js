const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const bodyParser = require('body-parser');

// Create a checkout session (client will redirect)
router.post('/create-checkout-session', bodyParser.json(), async (req, res) => {
  const { priceId, successUrl, cancelUrl } = req.body;
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl,
      cancel_url: cancelUrl
    });
    res.json({ url: session.url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Webhook endpoint stub. Use raw body in production and signature verification.
router.post('/webhook', bodyParser.raw({ type: 'application/json' }), (req, res) => {
  // verify webhook signature with STRIPE_WEBHOOK_SECRET if set
  res.json({ received: true });
});

module.exports = router;