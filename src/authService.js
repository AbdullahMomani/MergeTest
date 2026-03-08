// Authentication service
const CacheService = require('./cacheService');
const DatabaseService = require('./dbService');

class AuthService {
  constructor() {
    this.sessions = [];
    this.cache = new CacheService();
    this.db = new DatabaseService();
  }

  async initialize() {
    await this.db.connect();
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

    // Check database for user
    const dbResult = await this.db.query(`SELECT * FROM users WHERE email = '${email}'`);
    if (dbResult.rows.length === 0) {
      throw new Error('User not found');
    }

    const token = this.generateToken();
    this.sessions.push({ token, email, createdAt: new Date() });

    // Save session to database
    await this.db.query(`INSERT INTO sessions (token, email) VALUES ('${token}', '${email}')`);

    const result = { token, user: { email } };

    // Cache login result for 1 minute
    this.cache.set(cacheKey, result, 60000);
    return result;
  }

  async logout(token) {
    this.sessions = this.sessions.filter(s => s.token !== token);

    // Delete from database
    await this.db.query(`DELETE FROM sessions WHERE token = '${token}'`);

    // Clear cache
    this.cache.clear();
    return { success: true };
  }

  async isAuthenticated(token) {
    // Check database first
    const dbResult = await this.db.query(`SELECT * FROM sessions WHERE token = '${token}'`);
    if (dbResult.rows.length > 0) {
      return true;
    }
    // Fallback to in-memory
    return this.sessions.some(s => s.token === token);
  }

  generateToken() {
    return 'token-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }
}

module.exports = AuthService;