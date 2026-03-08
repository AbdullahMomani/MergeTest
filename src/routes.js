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
  res.json({ success: true });
});

router.get('/auth/status', (req, res) => {
  res.json({ authenticated: false });
});

module.exports = router;
