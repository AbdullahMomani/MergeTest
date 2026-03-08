if (input === null || input === undefined) {
    return '';
  }
  return String(input).trim().replace(/[<>]/g, '');
}

function generateId() {
  return Date.now().toString() + '-' + Math.random().toString(36).substr(2, 9);
}

module.exports = { formatDate, validateEmail, validatePassword, sanitizeInput, generateId };