// User service for managing users
const logger = require('./logger');

class UserService {
  constructor() {
    this.users = [];
    logger.info('UserService initialized');
  }

  async createUser(userData) {
    logger.info('Creating new user', { email: userData.email, name: userData.name });
    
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
    logger.debug('User created successfully', { userId: user.id, email: user.email });
    return user;
  }

  async getUserById(id) {
    logger.debug('Fetching user by ID', { id });
    
    if (!id) {
      throw new Error('User ID is required');
    }
    if (typeof id !== 'number' && typeof id !== 'string') {
      throw new Error('Invalid user ID type');
    }
    
    const user = this.users.find(u => u.id === id);
    if (!user) {
      logger.warn('User not found', { id });
    } else {
      logger.debug('User found', { id, email: user.email });
    }
    return user;
  }

  async getAllUsers() {
    logger.info('Fetching all users', { count: this.users.length });
    return this.users;
  }

  async updateUser(id, updates) {
    logger.info('Updating user', { id, updates });
    
    if (!id) {
      throw new Error('User ID is required');
    }
    if (!updates || typeof updates !== 'object') {
      throw new Error('Updates must be an object');
    }
    if (updates.email && !updates.email.includes('@')) {
      throw new Error('Invalid email format');
    }
    
    const user = this.users.find(u => u.id === id);
    if (user) {
      Object.assign(user, updates);
      logger.debug('User updated successfully', { id });
    } else {
      logger.warn('User not found for update', { id });
      throw new Error('User not found');
    }
    return user;
  }

  async deleteUser(id) {
    logger.info('Deleting user', { id });
    
    if (!id) {
      throw new Error('User ID is required');
    }
    
    const beforeCount = this.users.length;
    this.users = this.users.filter(u => u.id !== id);
    const afterCount = this.users.length;
    
    if (beforeCount > afterCount) {
      logger.debug('User deleted successfully', { id });
    } else {
      logger.warn('User not found for deletion', { id });
    }
    return { success: true };
  }

  async validateUser(user) {
    return user && user.email && user.name && user.email.includes('@');
  }
}

module.exports = UserService;