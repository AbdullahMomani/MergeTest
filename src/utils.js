// Utility functions
function formatDate(date) {
  if (!date) {
    throw new Error('Date is required');
  }
  if (!(date instanceof Date)) {
    throw new Error('Date must be a Date object');
  }
  return date.toISOString();
}

function validateEmail(email) {
  if (!email) {
    return false;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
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
  return String(input).trim().replace(/[<>]/g, '');
}

function generateId() {
  return Date.now().toString() + '-' + Math.random().toString(36).substr(2, 9);
}

module.exports = { formatDate, validateEmail, validatePassword, sanitizeInput, generateId };
