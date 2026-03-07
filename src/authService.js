const logger = require('./logger');

// Authentication service
class AuthService {
  constructor() {
    this.sessions = [];
    logger.info('AuthService initialized');
  }

  async login(email, password) {
    try {
      logger.info('Login attempt', { email });
      if (!email || !password) {
        logger.error('Login failed: missing credentials');
        throw new Error('Email and password are required');
      }
      const token = this.generateToken();
      this.sessions.push({ token, email, createdAt: new Date() });
      logger.info('Login successful', { email, token: token.substring(0, 10) + '...' });
      return { token, user: { email } };
    } catch (error) {
      throw new Error(`Login failed: ${error.message}`);
    }
  }

  async logout(token) {
    try {
      logger.info('Logout request', { token: token ? token.substring(0, 10) + '...' : 'null' });
      if (!token) {
        throw new Error('Token is required');
      }
      const beforeCount = this.sessions.length;
      this.sessions = this.sessions.filter(s => s.token !== token);
      const afterCount = this.sessions.length;
      if (beforeCount > afterCount) {
        logger.debug('Logout successful');
      } else {
        logger.warn('Token not found for logout');
      }
      return { success: true };
    } catch (error) {
      throw new Error(`Logout failed: ${error.message}`);
    }
  }

  async isAuthenticated(token) {
    try {
      logger.debug('Checking authentication', { token: token ? token.substring(0, 10) + '...' : 'null' });
      if (!token) {
        return false;
      }
      const authenticated = this.sessions.some(s => s.token === token);
      logger.debug('Authentication check result', { authenticated });
      return authenticated;
    } catch (error) {
      return false;
    }
  }

  generateToken() {
    return 'token-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }
}

module.exports = AuthService;