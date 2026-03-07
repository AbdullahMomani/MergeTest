// Authentication service
class AuthService {
  constructor() {
    this.sessions = [];
  }

  async login(email, password) {
    // Basic login logic
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    return { token: 'mock-token', user: { email } };
  }

  async logout(token) {
    this.sessions = this.sessions.filter(s => s.token !== token);
    return { success: true };
  }
}

module.exports = AuthService;
