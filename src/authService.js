// Authentication service
const logger = require('./logger');

class AuthService {
  constructor() {
    this.sessions = [];
    logger.info('AuthService initialized');
  }

  async login(email, password) {
    logger.info('Login attempt', { email });
    // Enhanced validation
    if (!email || !password) {
      logger.error('Login failed: missing credentials');
      throw new Error('Email and password are required');
    }
    if (!email.includes('@')) {
      logger.error('Login failed: invalid email format', { email });
      throw new Error('Invalid email format');
    }
    if (password.length < 8) {
      logger.error('Login failed: password too short');
      throw new Error('Password must be at least 8 characters');
    }
    
    // Validate credentials
    const isValid = await this.validateCredentials(email, password);
    if (!isValid) {
      logger.error('Login failed: invalid credentials', { email });
      throw new Error('Invalid credentials');
    }
    
    const token = this.generateToken();
    this.sessions.push({ token, email, createdAt: new Date() });
    logger.info('Login successful', { email, token });
    return { token, user: { email } };
  }

  async logout(token) {
    logger.info('Logout request', { token });
    if (!token) {
      throw new Error('Token is required');
    }
    this.sessions = this.sessions.filter(s => s.token !== token);
    logger.debug('Logout successful');
    return { success: true };
  }

  async validateCredentials(email, password) {
    // Mock validation
    return true;
  }

  generateToken() {
    return 'token-' + Date.now();
  }
}

module.exports = AuthService;