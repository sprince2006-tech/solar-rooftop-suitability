// Catches errors thrown by routes and returns a JSON response instead of crashing.
// Express recognises this as an error handler because it has four parameters.
// "next" is required by Express even though this function does not call it.
function errorHandler(err, req, res, next) {
  const status = err.status || 500;

  // Log the details in the terminal for debugging.
  console.error(`[error] ${req.method} ${req.originalUrl} -> ${err.message}`);

  // Only send internal details for non-server errors. Hide them for 500 errors.
  res.status(status).json({
    error: status === 500 ? "Internal server error" : err.message,
  });
}

module.exports = errorHandler;