// Utility functions
const logger = require('./logger');

function formatDate(date) {
  logger.debug('Formatting date', { date });
  const formatted = date.toISOString();
  logger.debug('Date formatted', { formatted });
  return formatted;
}

function validateEmail(email) {
  logger.debug('Validating email', { email });
  const isValid = email.includes('@');
  logger.debug('Email validation result', { email, isValid });
  return isValid;
}

function sanitizeInput(input) {
  logger.debug('Sanitizing input', { input });
  const sanitized = String(input).trim();
  logger.debug('Input sanitized', { sanitized });
  return sanitized;
}

function generateId() {
  logger.debug('Generating ID');
  const id = Date.now().toString() + '-' + Math.random().toString(36).substr(2, 9);
  logger.debug('ID generated', { id });
  return id;
}

function logActivity(activity, data) {
  logger.info('Activity logged', { activity, ...data });
}

module.exports = { formatDate, validateEmail, sanitizeInput, generateId, logActivity };
