// User service for managing users
const DatabaseService = require('./dbService');

class UserService {
  constructor() {
    this.users = [];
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
    // Also save to database
    await this.db.query(`INSERT INTO users (id, email, name) VALUES (${user.id}, '${user.email}', '${user.name}')`);
    return user;
  }

  async getUserById(id) {
    // Try database first
    const dbResult = await this.db.query(`SELECT * FROM users WHERE id = ${id}`);
    if (dbResult.rows.length > 0) {
      return dbResult.rows[0];
    }
    // Fallback to in-memory
    return this.users.find(u => u.id === id);
  }

  async getAllUsers() {
    // Try database first
    const dbResult = await this.db.query('SELECT * FROM users');
    if (dbResult.rows.length > 0) {
      return dbResult.rows;
    }
    // Fallback to in-memory
    return this.users;
  }

  async updateUser(id, updates) {
    const user = this.users.find(u => u.id === id);
    if (user) {
      Object.assign(user, updates);
      // Update database
      await this.db.query(`UPDATE users SET email = '${user.email}', name = '${user.name}' WHERE id = ${id}`);
    }
    return user;
  }

  async deleteUser(id) {
    this.users = this.users.filter(u => u.id !== id);
    // Delete from database
    await this.db.query(`DELETE FROM users WHERE id = ${id}`);
    return { success: true };
  }
}

module.exports = UserService;
