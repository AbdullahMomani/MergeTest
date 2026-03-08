// Utility functions
const logger = require('./logger');

function formatDate(date) {
  if (!date) {
    throw new Error('Date is required');
  }
  if (!(date instanceof Date)) {
    throw new Error('Date must be a Date object');
  }
  logger.debug('Formatting date', { date });
  const formatted = date.toISOString();
  logger.debug('Date formatted', { formatted });
  return formatted;
}

function validateEmail(email) {
  if (!email) {
    return false;
  }
  logger.debug('Validating email', { email });
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = emailRegex.test(email) && email.includes('@');
  logger.debug('Email validation result', { email, isValid });
  return isValid;
}

function validatePassword(password) {
  if (!password) {
    return false;
  }
  if (password.length < 8) {
    return false;
  }
  if (!/[A-Z]/.test(password)) {
    return false;
  }
  if (!/[0-9]/.test(password)) {
    return false;
  }
  return true;
}

function sanitizeInput(input) {
  if (input === null || input === undefined) {
    return '';
  }
  logger.debug('Sanitizing input', { input });
  const sanitized = String(input).trim().replace(/[<>]/g, '');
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

module.exports = { formatDate, validateEmail, validatePassword, sanitizeInput, generateId, logActivity };