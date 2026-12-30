export function notFound(req, res) {
  res.status(404).json({ success: false, error: 'Not found' });
}

// Log only the error name and status, never the request body.
export function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  console.error(err.name, status);
  res.status(status).json({ success: false, error: status < 500 ? 'Invalid request' : 'Server error' });
}
