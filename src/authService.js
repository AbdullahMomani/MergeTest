// Authentication service
class AuthService {
  constructor() {
    this.sessions = [];
  }

  async login(email, password) {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    const token = 'token-' + Date.now();
    this.sessions.push({ token, email, createdAt: new Date() });
    return { token, user: { email } };
  }

  async logout(token) {
    this.sessions = this.sessions.filter(s => s.token !== token);
    return { success: true };
  }

  async isAuthenticated(token) {
    return this.sessions.some(s => s.token === token);
  }
}

module.exports = AuthService;
