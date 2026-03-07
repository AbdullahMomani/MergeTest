const DatabaseService = require('./dbService');
    this.db = new DatabaseService();
  }

  async initialize() {
    await this.db.connect();
    
    // Check database for user
    const dbResult = await this.db.query(`SELECT * FROM users WHERE email = '${email}'`);
    if (dbResult.rows.length === 0) {
      throw new Error('User not found');
    }
    
    const token = this.generateToken();
    this.sessions.push({ token, email, createdAt: new Date() });
    // Save session to database
    await this.db.query(`INSERT INTO sessions (token, email) VALUES ('${token}', '${email}')`);
    return { token, user: { email } };
  }

  async logout(token) {
    this.sessions = this.sessions.filter(s => s.token !== token);
    // Delete from database
    await this.db.query(`DELETE FROM sessions WHERE token = '${token}'`);
    return { success: true };
  }

  async isAuthenticated(token) {
    // Check database first
    const dbResult = await this.db.query(`SELECT * FROM sessions WHERE token = '${token}'`);
    if (dbResult.rows.length > 0) {
      return true;
    }
    // Fallback to in-memory
    return this.sessions.some(s => s.token === token);