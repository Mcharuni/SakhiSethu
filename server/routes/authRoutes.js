const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const protectAdmin = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/auth/login — Authenticate admin user and issue JWT
router.post('/login', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const admin = await User.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role, name: admin.name, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// GET /api/auth/me — Verify current JWT and return admin profile
router.get('/me', protectAdmin, async (req, res) => {
  try {
    const admin = await User.findById(req.admin.id).select('-password');
    if (!admin) {
      return res.status(404).json({ message: 'Admin user not found' });
    }
    res.json({ admin });
  } catch (error) {
    res.status(500).json({ message: 'Failed to verify admin session' });
  }
});

module.exports = router;
