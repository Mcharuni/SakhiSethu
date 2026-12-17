const jwt = require('jsonwebtoken');

const extractAndVerify = (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Not authorized, token missing' });
    return null;
  }

  try {
    const token = authHeader.split(' ')[1];
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
    return null;
  }
};

const protectUser = (req, res, next) => {
  const decoded = extractAndVerify(req, res);
  if (!decoded) return;
  req.user = decoded;
  if (decoded.role === 'admin') {
    req.admin = decoded;
  }
  next();
};

const protectAdmin = (req, res, next) => {
  const decoded = extractAndVerify(req, res);
  if (!decoded) return;

  if (decoded.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden: admin access required' });
  }

  req.user = decoded;
  req.admin = decoded;
  next();
};

module.exports = { protectUser, protectAdmin };
