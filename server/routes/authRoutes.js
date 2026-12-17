const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const { protectUser } = require('../middleware/authMiddleware');

const router = express.Router();

const serializeUser = (userDoc) => ({
  id: userDoc._id,
  name: userDoc.name,
  email: userDoc.email,
  role: userDoc.role,
  savedResources: (userDoc.savedResources || []).map((id) => id.toString())
});

const signUserToken = (userDoc) =>
  jwt.sign(
    { id: userDoc._id, role: userDoc.role, name: userDoc.name, email: userDoc.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

// POST /api/auth/register — Register a new normal visitor user in MongoDB
router.post('/register', async (req, res) => {
  try {
    const name = (req.body.name || '').trim();
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';

    if (name.length < 2) {
      return res.status(400).json({ message: 'Name must be at least 2 characters long' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists. Please sign in.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const createdUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'user',
      savedResources: []
    });

    const token = signUserToken(createdUser);
    res.status(201).json({
      token,
      user: serializeUser(createdUser)
    });
  } catch (error) {
    console.error('Register error:', error.message);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// POST /api/auth/login — Authenticate visitor (or admin) and issue JWT
router.post('/login', async (req, res) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const password = req.body.password || '';

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const account = await User.findOne({ email });
    if (!account) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, account.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = signUserToken(account);
    const serialized = serializeUser(account);

    res.json({
      token,
      user: serialized,
      ...(account.role === 'admin' ? { admin: serialized } : {})
    });
  } catch (error) {
    console.error('Login error:', error.message);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// POST /api/auth/admin/login — Strictly authenticate Admin accounts only
router.post('/admin/login', async (req, res) => {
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

    if (admin.role !== 'admin') {
      return res.status(403).json({ message: 'This account does not have administrator privileges' });
    }

    const token = signUserToken(admin);
    const serialized = serializeUser(admin);
    res.json({ token, user: serialized, admin: serialized });
  } catch (error) {
    console.error('Admin login error:', error.message);
    res.status(500).json({ message: 'Server error during admin login' });
  }
});

// GET /api/auth/me — Verify active JWT and return profile
router.get('/me', protectUser, async (req, res) => {
  try {
    const account = await User.findById(req.user.id).select('-password');
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }
    const serialized = serializeUser(account);
    res.json({
      user: serialized,
      ...(account.role === 'admin' ? { admin: serialized } : {})
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to verify session' });
  }
});

// PUT /api/auth/bookmarks/:resourceId — Toggle saved resource in MongoDB for logged-in user
router.put('/bookmarks/:resourceId', protectUser, async (req, res) => {
  try {
    const { resourceId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(resourceId)) {
      return res.status(400).json({ message: 'Invalid resource ID' });
    }

    const account = await User.findById(req.user.id);
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    const exists = (account.savedResources || []).some((id) => id.toString() === resourceId);
    if (exists) {
      account.savedResources = account.savedResources.filter((id) => id.toString() !== resourceId);
    } else {
      account.savedResources.push(resourceId);
    }

    await account.save();
    res.json({
      savedResources: account.savedResources.map((id) => id.toString())
    });
  } catch (error) {
    console.error('Bookmark error:', error.message);
    res.status(500).json({ message: 'Failed to update saved resources' });
  }
});

module.exports = router;
