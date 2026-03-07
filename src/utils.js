// Utility functions
const logger = require('./logger');

function formatDate(date) {
  logger.debug('Formatting date', { date });
  return date.toISOString();
}

function validateEmail(email) {
  const isValid = email.includes('@');
  logger.debug('Validating email', { email, isValid });
  return isValid;
}

function logActivity(activity, data) {
  logger.info('Activity logged', { activity, ...data });
}

module.exports = { formatDate, validateEmail, logActivity };
