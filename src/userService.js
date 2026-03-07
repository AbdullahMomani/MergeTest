// User service for managing users
const logger = require('./logger');

class UserService {
  constructor() {
    this.users = [];
    logger.info('UserService initialized');
  }

  async createUser(userData) {
    logger.info('Creating new user', { email: userData.email });
    // Add validation
    if (!userData.email) {
      throw new Error('Email is required');
    }
    if (!userData.name) {
      throw new Error('Name is required');
    }
    if (userData.email && !userData.email.includes('@')) {
      throw new Error('Invalid email format');
    }
    
    const user = {
      id: Date.now(),
      ...userData,
      createdAt: new Date(),
      validated: true
    };
    this.users.push(user);
    logger.debug('User created successfully', { userId: user.id });
    return user;
  }

  async getUserById(id) {
    if (!id) {
      throw new Error('User ID is required');
    }
    logger.debug('Fetching user by ID', { id });
    const user = this.users.find(u => u.id === id);
    if (!user) {
      logger.warn('User not found', { id });
    }
    return user;
  }

  async getAllUsers() {
    logger.info('Fetching all users');
    return this.users;
  }

  async validateUser(user) {
    return user && user.email && user.name;
  }
}

module.exports = UserService;