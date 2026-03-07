const logger = require('./logger');

class UserService {
  constructor() {
    this.users = [];
    logger.info('UserService initialized');
  }

  async createUser(userData) {
    logger.info('Creating new user', { email: userData.email, name: userData.name });
    const user = {
      id: Date.now(),
      ...userData,
      createdAt: new Date()
    };
    this.users.push(user);
    logger.debug('User created successfully', { userId: user.id, email: user.email });
    logger.debug('Fetching user by ID', { id });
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
    logger.info('Updating user', { id, updates });
    const user = this.users.find(u => u.id === id);
    if (user) {
      Object.assign(user, updates);
      logger.debug('User updated successfully', { id });
    } else {
      logger.warn('User not found for update', { id });
    }
    logger.info('Deleting user', { id });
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