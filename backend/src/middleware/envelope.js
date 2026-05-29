export function envelope(_req, res, next) {
  res.success = (data, statusCode = 200) => {
    res.status(statusCode).json({ success: true, data });
  };

  res.fail = (error, statusCode = 400) => {
    res.status(statusCode).json({ success: false, error });
  };

  next();
}

export default envelope;
