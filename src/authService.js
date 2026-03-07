// Authentication service
class AuthService {
  constructor() {
    this.sessions = [];
  }

  async login(email, password) {
    try {
      if (!email || !password) {
        throw new Error('Email and password are required');
      }
      const token = this.generateToken();
      this.sessions.push({ token, email, createdAt: new Date() });
      return { token, user: { email } };
    } catch (error) {
      throw new Error(`Login failed: ${error.message}`);
    }
  }

  async logout(token) {
    try {
      this.sessions = this.sessions.filter(s => s.token !== token);
      return { success: true };
    } catch (error) {
      throw new Error(`Logout failed: ${error.message}`);
    }
  }

  generateToken() {
    return 'token-' + Date.now();
  }
}

module.exports = AuthService;
