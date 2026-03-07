// User service for managing users
class UserService {
  constructor() {
    this.users = [];
  }

  async createUser(userData) {
    // Comprehensive validation
    if (!userData.email) {
      throw new Error('Email is required');
    }
    if (!userData.name) {
      throw new Error('Name is required');
    }
    if (!userData.email.includes('@')) {
      throw new Error('Invalid email format');
    }
    if (userData.name.length < 2) {
      throw new Error('Name must be at least 2 characters');
    }
    if (userData.email.length > 100) {
      throw new Error('Email is too long');
    }
    
    const user = {
      id: Date.now(),
      ...userData,
      createdAt: new Date(),
      validated: true
    };
    this.users.push(user);
    return user;
  }

  async getUserById(id) {
    if (!id) {
      throw new Error('User ID is required');
    }
    if (typeof id !== 'number' && typeof id !== 'string') {
      throw new Error('Invalid user ID type');
    }
    return this.users.find(u => u.id === id);
  }

  async getAllUsers() {
    return this.users;
  }

  async updateUser(id, updates) {
    if (!id) {
      throw new Error('User ID is required');
    }
    if (!updates || typeof updates !== 'object') {
      throw new Error('Updates must be an object');
    }
    const user = this.users.find(u => u.id === id);
    if (!user) {
      throw new Error('User not found');
    }
    if (updates.email && !updates.email.includes('@')) {
      throw new Error('Invalid email format');
    }
    Object.assign(user, updates);
    return user;
  }

  async deleteUser(id) {
    if (!id) {
      throw new Error('User ID is required');
    }
    this.users = this.users.filter(u => u.id !== id);
    return { success: true };
  }

  async validateUser(user) {
    return user && user.email && user.name && user.email.includes('@');
  }
}

module.exports = UserService;
