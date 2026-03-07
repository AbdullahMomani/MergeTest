// API routes
const express = require('express');
const logger = require('./logger');
const router = express.Router();

router.get('/health', (req, res) => {
  logger.info('Health check requested');
  res.json({ status: 'ok' });
});

router.get('/users', (req, res) => {
  logger.info('Users list requested');
  res.json({ users: [] });
});

router.post('/users', (req, res) => {
  logger.info('User creation requested', { body: req.body });
  res.json({ success: true });
});

router.get('/auth/status', (req, res) => {
  logger.info('Auth status requested');
  res.json({ authenticated: false });
});

module.exports = router;
