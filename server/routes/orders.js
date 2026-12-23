const router = require('express').Router();
const Product = require('../models/Product');
const Order = require('../models/Order');
const { optionalAuth, requireAuth, requireAdmin } = require('../middleware/auth');

const METHODS = ['UPI', 'Card', 'Cash'];

// The total is ALWAYS recalculated from database prices. Never trust the browser.
router.post('/', optionalAuth, async (req, res, next) => {
  try {
    const { items, method, billNo } = req.body;
    if (!Array.isArray(items) || !items.length || items.length > 100) return res.status(400).json({ message: 'Cart is empty' });
    if (!METHODS.includes(method)) return res.status(400).json({ message: 'Invalid payment method' });

    const lines = [];
    for (const it of items) {
      const qty = Number(it.qty);
      if (!Number.isInteger(qty) || qty < 1 || qty > 99) return res.status(400).json({ message: 'Invalid quantity' });
      const p = await Product.findOne({ name: String(it.name) });
      if (!p) return res.status(400).json({ message: `Unknown product: ${it.name}` });
      if (p.stock < qty) return res.status(409).json({ message: `Not enough stock: ${p.name}` });
      lines.push({ p, qty });
    }

    const total = lines.reduce((n, l) => n + l.p.price * l.qty, 0);
    await Product.bulkWrite(lines.map((l) => ({ updateOne: { filter: { _id: l.p._id }, update: { $inc: { stock: -l.qty } } } })));
    const order = await Order.create({
      billNo: /^FSM-\d{6}$/.test(billNo || '') ? billNo : 'FSM-' + Date.now().toString().slice(-6),
      user: req.user?.id,
      items: lines.map((l) => ({ name: l.p.name, price: l.p.price, qty: l.qty })),
      total, method,
    });
    res.status(201).json(order);
  } catch (e) { next(e); }
});

router.get('/mine', requireAuth, async (req, res, next) => {
  try { res.json(await Order.find({ user: req.user.id }).sort('-createdAt')); } catch (e) { next(e); }
});
router.get('/', requireAdmin, async (req, res, next) => {
  try { res.json(await Order.find().sort('-createdAt').limit(200)); } catch (e) { next(e); }
});

module.exports = router;
