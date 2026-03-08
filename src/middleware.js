// Express middleware
function requestLogger(req, res, next) {
  console.log(`${req.method} ${req.path}`);
  next();
}

function errorHandler(err, req, res, next) {
  res.status(500).json({ error: err.message });
}

module.exports = { requestLogger, errorHandler };
