const errorHandler = (err, req, res, next) => {
  if (err && err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid resource ID',
    });
  }

  if (err && err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: 'A record with this value already exists',
    });
  }

  if (err && err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((item) => item.message);
    return res.status(400).json({
      success: false,
      message: messages.join('. '),
    });
  }

  const statusCode = err && err.statusCode ? err.statusCode : 500;
  if (statusCode >= 500) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }

  return res.status(statusCode).json({
    success: false,
    message: err && err.message ? err.message : 'Request failed',
  });
};

module.exports = errorHandler;
