module.exports = (err, req, res, next) => {
  console.error("ERROR MIDDLEWARE:", err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};
