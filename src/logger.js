// Logger utility
class Logger {
  info(message, data) {
    console.log(`[INFO] ${message}`, data || '');
  }

  debug(message, data) {
    console.log(`[DEBUG] ${message}`, data || '');
  }

  warn(message, data) {
    console.warn(`[WARN] ${message}`, data || '');
  }

  error(message, data) {
    console.error(`[ERROR] ${message}`, data || '');
  }
}

module.exports = new Logger();
