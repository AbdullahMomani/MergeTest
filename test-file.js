// Test file for conflict testing
const logger = require('./logger');

function greet(name) {
    // Add validation
    if (!name || name.trim() === '') {
        throw new Error('Name is required');
    }
    if (name.length > 50) {
        throw new Error('Name is too long');
    }
    // Add logging
    logger.info(`Greeting user: ${name}`);
    const message = `Hello, ${name}!`;
    logger.debug(`Greeting message: ${message}`);
    return message;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function logActivity(activity) {
    logger.info(`Activity: ${activity}`);
}

module.exports = { greet, validateEmail, logActivity };