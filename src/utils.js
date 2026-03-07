// Utility functions
const logger = require('./logger');

function formatDate(date) {
  if (!date) {
    throw new Error('Date is required');
  }
  logger.debug('Formatting date', { date });
  return date.toISOString();
}

function validateEmail(email) {
  if (!email) {
    return false;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = emailRegex.test(email);
  logger.debug('Validating email', { email, isValid });
  return isValid;
}

function validatePassword(password) {
  if (!password) {
    return false;
  }
  return password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password);
}

function logActivity(activity, data) {
  logger.info('Activity logged', { activity, ...data });
}

function sanitizeInput(input) {
  return String(input).trim();
}

function generateId() {
  return Date.now().toString();
}

module.exports = { formatDate, validateEmail, validatePassword, logActivity, sanitizeInput, generateId };