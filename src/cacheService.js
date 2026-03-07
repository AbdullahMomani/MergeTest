// Cache service
class CacheService {
  constructor() {
    this.cache = {};
    this.stats = {
      hits: 0,
      misses: 0
    };
  }

  set(key, value, ttl) {
    this.cache[key] = { 
      value, 
      expires: Date.now() + (ttl || 3600000),
      createdAt: Date.now()
    };
  }

  get(key) {
    const item = this.cache[key];
    if (!item) {
      this.stats.misses++;
      return null;
    }
    if (Date.now() > item.expires) {
      delete this.cache[key];
      this.stats.misses++;
      return null;
    }
    this.stats.hits++;
    return item.value;
  }

  clear() {
    this.cache = {};
  }

  getStats() {
    return { ...this.stats };
  }
}

module.exports = CacheService;
