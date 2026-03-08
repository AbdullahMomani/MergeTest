// Test file for conflict testing
function greet(name) {
    // Add validation
    if (!name || name.trim() === '') {
        throw new Error('Name is required');
    }
    if (name.length > 50) {
        throw new Error('Name is too long');
    }
    return `Hello, ${name}!`;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

module.exports = { greet, validateEmail };
