/**
 * Authentication module
 * VERSION: feature/add-auth branch
 * This version adds complete authentication system
 */

class Auth {
  constructor() {
    this.users = [];
    this.sessions = new Map();
  }

  register(username, password, email) {
    // Register new user
    const user = { username, password, email, id: Date.now() };
    this.users.push(user);
    return { success: true, user: { id: user.id, username } };
  }

  login(username, password) {
    // Authenticate user
    const user = this.users.find(u => u.username === username && u.password === password);
    if (!user) {
      return { success: false, error: 'Invalid credentials' };
    }
    
    const sessionId = `session-${Date.now()}`;
    this.sessions.set(sessionId, user);
    return { success: true, user: { id: user.id, username }, sessionId };
  }

  logout(sessionId) {
    // End session
    this.sessions.delete(sessionId);
    return { success: true };
  }

  isAuthenticated(sessionId) {
    return this.sessions.has(sessionId);
  }
}

module.exports = Auth;
