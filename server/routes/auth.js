const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const sign = (u) => jwt.sign({ id: u._id, role: u.role, name: u.name }, process.env.JWT_SECRET, { expiresIn: '7d' });

router.post('/register', async (req, res, next) => {
  try {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({ message: 'Name, email and a password of 8+ characters are required' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address' });
    }
    if (await User.findOne({ email })) return res.status(409).json({ message: 'Email already registered' });
    const role = email === String(process.env.ADMIN_EMAIL || '').trim().toLowerCase() ? 'admin' : 'user';
    const u = await User.create({ name, email, password: await bcrypt.hash(password, 12), role });
    res.status(201).json({ token: sign(u), user: { name: u.name, role: u.role } });
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ message: 'Email already registered' });
    next(e);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const u = await User.findOne({ email });
    if (!u || !(await bcrypt.compare(password, u.password))) {
      return res.status(401).json({ message: 'Wrong email or password' });
    }
    res.json({ token: sign(u), user: { name: u.name, role: u.role } });
  } catch (e) { next(e); }
});

module.exports = router;
