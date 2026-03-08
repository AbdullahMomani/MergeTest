// Utility functions
function formatDate(date) {
  return date.toISOString();
}

function validateEmail(email) {
  return email.includes('@');
}

function sanitizeInput(input) {
  return String(input).trim();
}

function generateId() {
  return Date.now().toString();
}

module.exports = { formatDate, validateEmail, sanitizeInput, generateId };
