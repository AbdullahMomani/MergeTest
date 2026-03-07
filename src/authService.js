const CacheService = require('./cacheService');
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