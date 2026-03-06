/**
 * Authentication module
 * VERSION: feature/add-login branch
 * This version adds login with validation and JWT
 */

class Auth {
  constructor() {
    this.users = [];
  }

  async login(username, password) {
    // Enhanced login with validation
    if (!username || !password) {
      throw new Error('Username and password are required');
    }
    
    // Validate credentials
    const user = this.users.find(u => u.username === username);
    if (!user || user.password !== password) {
      return { success: false, error: 'Invalid credentials' };
    }
    
    return { success: true, user: username, token: 'jwt-token-here' };
  }

  logout() {
    // Basic logout implementation
    return { success: true };
  }
}

module.exports = Auth;
