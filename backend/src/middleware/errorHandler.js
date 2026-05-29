export function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  if (res.fail) {
    res.fail(message, statusCode);
    return;
  }

  res.status(statusCode).json({ success: false, error: message });
}

export default errorHandler;
