// User service for managing users
const logger = require('./logger');

class UserService {
  constructor() {
    this.users = [];
    logger.info('UserService initialized');
  }

  async createUser(userData) {
    logger.info('Creating new user', { email: userData.email });
    const user = {
      id: Date.now(),
      ...userData,
      createdAt: new Date()
    };
    this.users.push(user);
    logger.debug('User created successfully', { userId: user.id });
    return user;
  }

  async getUserById(id) {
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
}

module.exports = UserService;
