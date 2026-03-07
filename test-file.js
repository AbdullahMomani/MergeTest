// Test file for conflict testing
const logger = require('./logger');

function greet(name) {
    // Add logging
    logger.info(`Greeting user: ${name}`);
    const message = `Hello, ${name}!`;
    logger.debug(`Greeting message: ${message}`);
    return message;
}

function logActivity(activity) {
    logger.info(`Activity: ${activity}`);
}

module.exports = { greet, logActivity };
