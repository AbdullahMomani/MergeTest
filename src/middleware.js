// Express middleware
function requestLogger(req, res, next) {
  try {
    console.log(`${req.method} ${req.path}`);
    next();
  } catch (error) {
    next(error);
  }
}

function errorHandler(err, req, res, next) {
  console.error('Error:', err);
  res.status(500).json({ error: err.message });
}

function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

module.exports = { requestLogger, errorHandler, asyncHandler };
