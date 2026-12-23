const router = require('express').Router();
const Product = require('../models/Product');
const { requireAdmin } = require('../middleware/auth');

router.get('/', async (req, res, next) => {
  try {
    const f = {};
    if (req.query.category) f.category = req.query.category;
    if (req.query.q) f.name = new RegExp(String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    res.json(await Product.find(f).sort('category name'));
  } catch (e) { next(e); }
});

router.post('/', requireAdmin, async (req, res, next) => {
  try { res.status(201).json(await Product.create(req.body)); } catch (e) { next(e); }
});

router.patch('/:id', requireAdmin, async (req, res, next) => {
  try {
    const { price, stock } = req.body;
    const p = await Product.findByIdAndUpdate(req.params.id, { ...(price != null && { price }), ...(stock != null && { stock }) }, { new: true, runValidators: true });
    p ? res.json(p) : res.status(404).json({ message: 'Not found' });
  } catch (e) { next(e); }
});

router.delete('/:id', requireAdmin, async (req, res, next) => {
  try { await Product.findByIdAndDelete(req.params.id); res.json({ ok: true }); } catch (e) { next(e); }
});

module.exports = router;
