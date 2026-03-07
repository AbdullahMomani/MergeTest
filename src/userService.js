// User service for managing users
class UserService {
  constructor() {
    this.users = [];
  }

  async createUser(userData) {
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
    return user;
  }

  async getUserById(id) {
    if (!id) {
      throw new Error('User ID is required');
    }
    return this.users.find(u => u.id === id);
  }

  async getAllUsers() {
    return this.users;
  }

  async validateUser(user) {
    return user && user.email && user.name;
  }
}

module.exports = UserService;
