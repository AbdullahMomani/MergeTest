// Authentication service
const CacheService = require('./cacheService');

class AuthService {
  constructor() {
    this.sessions = [];
    this.cache = new CacheService();
  }

  async login(email, password) {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    
    // Check cache for recent login attempts
    const cacheKey = `login:${email}`;
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }
    
    const token = this.generateToken();
    this.sessions.push({ token, email, createdAt: new Date() });
    const result = { token, user: { email } };
    
    // Cache login result for 1 minute
    this.cache.set(cacheKey, result, 60000);
    return result;
  }

  async logout(token) {
    this.sessions = this.sessions.filter(s => s.token !== token);
    // Clear cache
    this.cache.clear();
    return { success: true };
  }

  async isAuthenticated(token) {
    // Check cache first
    const cacheKey = `auth:${token}`;
    const cached = this.cache.get(cacheKey);
    if (cached !== null) {
      return cached;
    }
    
    const authenticated = this.sessions.some(s => s.token === token);
    // Cache for 5 minutes
    this.cache.set(cacheKey, authenticated, 300000);
    return authenticated;
  }

  generateToken() {
    return 'token-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }
}

module.exports = AuthService;
