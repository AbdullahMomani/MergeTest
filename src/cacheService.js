// Cache service
class CacheService {
  constructor() {
    this.cache = {};
  }

  set(key, value, ttl) {
    this.cache[key] = { value, expires: Date.now() + (ttl || 3600000) };
  }

  get(key) {
    const item = this.cache[key];
    if (!item) return null;
    if (Date.now() > item.expires) {
      delete this.cache[key];
      return null;
    }
    return item.value;
  }

  clear() {
    this.cache = {};
  }
}

module.exports = CacheService;
