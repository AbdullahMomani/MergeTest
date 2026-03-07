// Authentication service
const logger = require('./logger');

class AuthService {
  constructor() {
    this.sessions = [];
    logger.info('AuthService initialized');
  }

  async login(email, password) {
    logger.info('Login attempt', { email });
    if (!email || !password) {
      logger.error('Login failed: missing credentials');
      throw new Error('Email and password are required');
    }
    
    const token = this.generateToken();
    this.sessions.push({ token, email, createdAt: new Date() });
    logger.info('Login successful', { email, token });
    return { token, user: { email } };
  }

  async logout(token) {
    logger.info('Logout request', { token });
    this.sessions = this.sessions.filter(s => s.token !== token);
    logger.debug('Logout successful');
    return { success: true };
  }

  generateToken() {
    return 'token-' + Date.now();
  }
}

module.exports = AuthService;
