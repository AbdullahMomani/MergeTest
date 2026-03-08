// Authentication service
const logger = require('./logger');

class AuthService {
  constructor() {
    this.sessions = [];
    logger.info('AuthService initialized');
  }

  async login(email, password) {
    logger.info('Login attempt', { email });
    try {
      if (!email || !password) {
        logger.error('Login failed: missing credentials');
        throw new Error('Email and password are required');
      }
      if (!email.includes('@')) {
        logger.error('Login failed: invalid email format');
        throw new Error('Invalid email format');
      }
      if (password.length < 8) {
        logger.error('Login failed: password too short');
        throw new Error('Password must be at least 8 characters');
      }
      if (!/[A-Z]/.test(password)) {
        logger.error('Login failed: password missing uppercase letter');
        throw new Error('Password must contain at least one uppercase letter');
      }
      if (!/[0-9]/.test(password)) {
        logger.error('Login failed: password missing number');
        throw new Error('Password must contain at least one number');
      }

      const isValid = await this.validateCredentials(email, password);
      if (!isValid) {
        logger.error('Login failed: invalid credentials', { email });
        throw new Error('Invalid credentials');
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
    logger.info('Logout request', { token: token ? token.substring(0, 10) + '...' : 'null' });
    try {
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
    logger.debug('Checking authentication', { token: token ? token.substring(0, 10) + '...' : 'null' });
    try {
      if (!token) {
        logger.debug('Authentication check result', { authenticated: false });
        return false;
      }
      const authenticated = this.sessions.some(s => s.token === token);
      logger.debug('Authentication check result', { authenticated });
      return authenticated;
    } catch (error) {
      return false;
    }
  }

  async validateCredentials(email, password) {
    // Mock validation
    return true;
  }

  generateToken() {
    return 'token-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }
}

module.exports = AuthService;