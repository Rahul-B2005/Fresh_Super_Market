const jwt = require('jsonwebtoken');

// Reads "Authorization: Bearer <token>". Sets req.user when valid.
exports.optionalAuth = (req, res, next) => {
  const h = req.headers.authorization || '';
  if (h.startsWith('Bearer ')) {
    try { req.user = jwt.verify(h.slice(7), process.env.JWT_SECRET); } catch (e) { /* ignore */ }
  }
  next();
};
exports.requireAuth = (req, res, next) => {
  exports.optionalAuth(req, res, () => (req.user ? next() : res.status(401).json({ message: 'Login required' })));
};
exports.requireAdmin = (req, res, next) => {
  exports.requireAuth(req, res, () => (req.user.role === 'admin' ? next() : res.status(403).json({ message: 'Admins only' })));
};
