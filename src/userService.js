// User service for managing users
class UserService {
  constructor() {
    this.users = [];
  }

  async createUser(userData) {
    const user = {
      id: Date.now(),
      ...userData,
      createdAt: new Date()
    };
    this.users.push(user);
    return user;
  }

  async getUserById(id) {
    return this.users.find(u => u.id === id);
  }

  async getAllUsers() {
    return this.users;
  }

  async updateUser(id, updates) {
    const user = this.users.find(u => u.id === id);
    if (user) {
      Object.assign(user, updates);
    }
    return user;
  }

  async deleteUser(id) {
    this.users = this.users.filter(u => u.id !== id);
    return { success: true };
  }
}

module.exports = UserService;
