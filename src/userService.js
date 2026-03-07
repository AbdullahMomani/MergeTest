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
}

module.exports = UserService;
