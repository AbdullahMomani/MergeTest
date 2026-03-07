// User service for managing users
const CacheService = require('./cacheService');

class UserService {
  constructor() {
    this.users = [];
    this.cache = new CacheService();
  }

  async createUser(userData) {
    const user = {
      id: Date.now(),
      ...userData,
      createdAt: new Date()
    };
    this.users.push(user);
    // Invalidate cache
    this.cache.clear();
    return user;
  }

  async getUserById(id) {
    // Check cache first
    const cached = this.cache.get(`user:${id}`);
    if (cached) {
      return cached;
    }
    
    const user = this.users.find(u => u.id === id);
    if (user) {
      // Cache for 5 minutes
      this.cache.set(`user:${id}`, user, 300000);
    }
    return user;
  }

  async getAllUsers() {
    // Check cache first
    const cached = this.cache.get('users:all');
    if (cached) {
      return cached;
    }
    
    const users = this.users;
    // Cache for 1 minute
    this.cache.set('users:all', users, 60000);
    return users;
  }

  async updateUser(id, updates) {
    const user = this.users.find(u => u.id === id);
    if (user) {
      Object.assign(user, updates);
      // Invalidate cache
      this.cache.clear();
    }
    return user;
  }

  async deleteUser(id) {
    this.users = this.users.filter(u => u.id !== id);
    // Invalidate cache
    this.cache.clear();
    return { success: true };
  }
}

module.exports = UserService;
