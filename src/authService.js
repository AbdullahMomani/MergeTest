// Authentication service
class AuthService {
  constructor() {
    this.sessions = [];
  }

  async login(email, password) {
    // Enhanced validation
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    if (!email.includes('@')) {
      throw new Error('Invalid email format');
    }
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }
    if (!/[A-Z]/.test(password)) {
      throw new Error('Password must contain at least one uppercase letter');
    }
    if (!/[0-9]/.test(password)) {
      throw new Error('Password must contain at least one number');
    }
    
    const isValid = await this.validateCredentials(email, password);
    if (!isValid) {
      throw new Error('Invalid credentials');
    }
    
    const token = this.generateToken();
    this.sessions.push({ token, email, createdAt: new Date() });
    return { token, user: { email } };
  }

  async logout(token) {
    if (!token) {
      throw new Error('Token is required');
    }
    this.sessions = this.sessions.filter(s => s.token !== token);
    return { success: true };
  }

  async isAuthenticated(token) {
    if (!token) {
      return false;
    }
    return this.sessions.some(s => s.token === token);
  }

  async validateCredentials(email, password) {
    // Mock validation
    return true;
  }

  generateToken() {
    return 'token-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }
}

module.exports = AuthService;
