// User service for managing users
class UserService {
  constructor() {
    this.users = [];
  }

  async createUser(userData) {
    try {
      const user = {
        id: Date.now(),
        ...userData,
        createdAt: new Date()
      };
      this.users.push(user);
      return user;
    } catch (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }
  }

  async getUserById(id) {
    try {
      const user = this.users.find(u => u.id === id);
      if (!user) {
        throw new Error(`User with ID ${id} not found`);
      }
      return user;
    } catch (error) {
      throw new Error(`Failed to get user: ${error.message}`);
    }
  }

  async getAllUsers() {
    try {
      return this.users;
    } catch (error) {
      throw new Error(`Failed to get users: ${error.message}`);
    }
  }
}

module.exports = UserService;
