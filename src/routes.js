// API routes
const express = require('express');
const logger = require('./logger');
const router = express.Router();

router.get('/health', (req, res) => {
  try {
    logger.info('Health check requested');
    res.json({ status: 'ok' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/users', async (req, res) => {
  try {
    logger.info('Users list requested');
    res.json({ users: [] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/users', async (req, res) => {
  try {
    logger.info('User creation requested', { body: req.body });
    // Validate request body
    if (!req.body.email) {
      return res.status(400).json({ error: 'Email is required' });
    }
    if (!req.body.name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/auth/status', (req, res) => {
  try {
    logger.info('Auth status requested');
    res.json({ authenticated: false });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Error handling middleware
router.use((error, req, res, next) => {
  res.status(500).json({ error: error.message });
});

module.exports = router;