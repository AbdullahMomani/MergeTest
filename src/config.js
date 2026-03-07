// Application configuration
module.exports = {
  port: process.env.PORT || 3000,
  env: process.env.NODE_ENV || 'development',
  database: {
    host: 'localhost',
    port: 5432
  },
  api: {
    version: 'v1',
    timeout: 5000
  }
};
