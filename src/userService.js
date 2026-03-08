// User service for managing users
const logger = require('./logger');

class UserService {
  constructor() {
    this.users = [];
    logger.info('UserService initialized');
  }

  async createUser(userData) {
    logger.info('Creating new user', { email: userData.email, name: userData.name });
    try {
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
    } catch (error) {
      throw new Error(`Failed to create user: ${error.message}`);
    }
  }

  async getUserById(id) {
    logger.debug('Fetching user by ID', { id });
    try {
      if (!id) {
        throw new Error('User ID is required');
      }
      if (typeof id !== 'number' && typeof id !== 'string') {
        throw new Error('Invalid user ID type');
      }

      const user = this.users.find(u => u.id === id);
      if (!user) {
        logger.warn('User not found', { id });
        throw new Error(`User with ID ${id} not found`);
      }
      logger.debug('User found', { id, email: user.email });
      return user;
    } catch (error) {
      throw new Error(`Failed to get user: ${error.message}`);
    }
  }

  async getAllUsers() {
    logger.info('Fetching all users', { count: this.users.length });
    try {
      return this.users;
    } catch (error) {
      throw new Error(`Failed to get users: ${error.message}`);
    }
  }

  async updateUser(id, updates) {
    logger.info('Updating user', { id, updates });
    try {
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
      if (!user) {
        logger.warn('User not found for update', { id });
        throw new Error(`User with ID ${id} not found`);
      }
      Object.assign(user, updates);
      logger.debug('User updated successfully', { id });
      return user;
    } catch (error) {
      throw new Error(`Failed to update user: ${error.message}`);
    }
  }

  async deleteUser(id) {
    logger.info('Deleting user', { id });
    try {
      if (!id) {
        throw new Error('User ID is required');
      }

      const userExists = this.users.some(u => u.id === id);
      if (!userExists) {
        logger.warn('User not found for deletion', { id });
        throw new Error(`User with ID ${id} not found`);
      }

      this.users = this.users.filter(u => u.id !== id);
      logger.debug('User deleted successfully', { id });
      return { success: true };
    } catch (error) {
      throw new Error(`Failed to delete user: ${error.message}`);
    }
  }

  async validateUser(user) {
    return user && user.email && user.name && user.email.includes('@');
  }
}

module.exports = UserService;