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
      if (!id) {
        throw new Error('User ID is required');
      }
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

  async updateUser(id, updates) {
    try {
      if (!id) {
        throw new Error('User ID is required');
      }
      const user = this.users.find(u => u.id === id);
      if (!user) {
        throw new Error(`User with ID ${id} not found`);
      }
      Object.assign(user, updates);
      return user;
    } catch (error) {
      throw new Error(`Failed to update user: ${error.message}`);
    }
  }

  async deleteUser(id) {
    try {
      if (!id) {
        throw new Error('User ID is required');
      }
      const userExists = this.users.some(u => u.id === id);
      if (!userExists) {
        throw new Error(`User with ID ${id} not found`);
      }
      this.users = this.users.filter(u => u.id !== id);
      return { success: true };
    } catch (error) {
      throw new Error(`Failed to delete user: ${error.message}`);
    }
  }
}

module.exports = UserService;
