// API routes
const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

router.get('/users', (req, res) => {
  res.json({ users: [] });
});

router.post('/users', (req, res) => {
  // Validate request body
  if (!req.body.email) {
    return res.status(400).json({ error: 'Email is required' });
  }
  if (!req.body.name) {
    return res.status(400).json({ error: 'Name is required' });
  }
  res.json({ success: true });
});

router.get('/auth/status', (req, res) => {
  res.json({ authenticated: false });
});

module.exports = router;
