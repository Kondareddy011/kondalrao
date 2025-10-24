const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';
const TOKEN_EXPIRES_IN = '7d';

const sanitizeUser = (user) => {
  const { passwordHash, ...safe } = user;
  return safe;
};

router.post('/register', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, userType, farmName, location, password } = req.body;

    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const normalizedEmail = String(email).toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const doc = await User.create({
      firstName,
      lastName,
      email: normalizedEmail,
      phone: phone || '',
      userType: userType || 'farmer',
      farmName: farmName || '',
      location: location || '',
      passwordHash
    });

    const token = jwt.sign({ sub: doc.id, email: doc.email }, JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN });

    return res.status(201).json({ user: sanitizeUser(doc.toObject()), token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' });
    }
    const normalizedEmail = String(email).toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN });
    return res.json({ user: sanitizeUser(user.toObject()), token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
 

