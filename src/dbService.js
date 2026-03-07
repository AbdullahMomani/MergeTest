// Database service
class DatabaseService {
  constructor() {
    this.connection = null;
  }

  async connect() {
    this.connection = { connected: true };
    return this.connection;
  }

  async query(sql) {
    return { rows: [] };
  }

  async disconnect() {
    this.connection = null;
  }
}

module.exports = DatabaseService;
