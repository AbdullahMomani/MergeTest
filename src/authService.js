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
    
    // Validate credentials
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

  async validateCredentials(email, password) {
    // Mock validation
    return true;
  }

  generateToken() {
    return 'token-' + Date.now();
  }
}

module.exports = AuthService;
