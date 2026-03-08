// User service for managing users
const CacheService = require('./cacheService');
const DatabaseService = require('./dbService');

class UserService {
  constructor() {
    this.users = [];
    this.cache = new CacheService();
    this.db = new DatabaseService();
  }

  async initialize() {
    await this.db.connect();
  }

  async createUser(userData) {
    const user = {
      id: Date.now(),
      ...userData,
      createdAt: new Date()
    };
    this.users.push(user);
    // Save to database
    await this.db.query(`INSERT INTO users (id, email, name) VALUES (${user.id}, '${user.email}', '${user.name}')`);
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

    // Try database first
    const dbResult = await this.db.query(`SELECT * FROM users WHERE id = ${id}`);
    if (dbResult.rows.length > 0) {
      const user = dbResult.rows[0];
      // Cache for 5 minutes
      this.cache.set(`user:${id}`, user, 300000);
      return user;
    }

    // Fallback to in-memory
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

    // Try database first
    const dbResult = await this.db.query('SELECT * FROM users');
    if (dbResult.rows.length > 0) {
      const users = dbResult.rows;
      // Cache for 1 minute
      this.cache.set('users:all', users, 60000);
      return users;
    }

    // Fallback to in-memory
    const users = this.users;
    // Cache for 1 minute
    this.cache.set('users:all', users, 60000);
    return users;
  }

  async updateUser(id, updates) {
    const user = this.users.find(u => u.id === id);
    if (user) {
      Object.assign(user, updates);
      // Update database
      await this.db.query(`UPDATE users SET email = '${user.email}', name = '${user.name}' WHERE id = ${id}`);
      // Invalidate cache
      this.cache.clear();
    }
    return user;
  }

  async deleteUser(id) {
    this.users = this.users.filter(u => u.id !== id);
    // Delete from database
    await this.db.query(`DELETE FROM users WHERE id = ${id}`);
    // Invalidate cache
    this.cache.clear();
    return { success: true };
  }
}

module.exports = UserService;