/**
 * Razorpay order creation server (test mode).
 * Set env: RAZORPAY_KEY_ID=rzp_test_xxx, RAZORPAY_KEY_SECRET=your_test_secret
 * Run: npm run dev (from server folder)
 */
import express from 'express';
import cors from 'cors';
import Razorpay from 'razorpay';

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

const keyId = process.env.RAZORPAY_KEY_ID;
const keySecret = process.env.RAZORPAY_KEY_SECRET;

const razorpay = keyId && keySecret
  ? new Razorpay({ key_id: keyId, key_secret: keySecret })
  : null;

app.post('/api/create-order', async (req, res) => {
  if (!razorpay) {
    return res.status(503).json({
      message: 'Razorpay not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in server/.env',
    });
  }
  try {
    const { amount, currency = 'INR', receipt } = req.body;
    const order = await razorpay.orders.create({
      amount: Number(amount),
      currency: currency === 'INR' ? 'INR' : 'USD',
      receipt: receipt || `simsfer_${Date.now()}`,
    });
    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (err) {
    console.error('Razorpay order error:', err);
    res.status(500).json({
      message: err.error?.description || err.message || 'Order creation failed',
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Order server running at http://localhost:${PORT}`);
  if (!razorpay) {
    console.warn('Razorpay keys not set. Create server/.env with RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET');
  }
});
