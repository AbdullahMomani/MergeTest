// Utility functions
function formatDate(date) {
  if (!date) {
    throw new Error('Date is required');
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
  return password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password);
}

module.exports = { formatDate, validateEmail, validatePassword };
