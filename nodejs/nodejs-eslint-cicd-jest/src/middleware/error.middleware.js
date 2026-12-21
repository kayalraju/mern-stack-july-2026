
const AppError = require("../utils/AppError");

function errorMiddleware(err, req, res, next) {
  let error = err;

  // Mongoose validation error
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map(
      (item) => item.message
    );

    error = new AppError(messages.join(", "), 400);
  }

  // Invalid MongoDB ObjectId
  if (error.name === "CastError") {
    error = new AppError("Invalid resource ID", 400);
  }

  // Duplicate MongoDB key
  if (error.code === 11000) {
    error = new AppError("Duplicate field value", 409);
  }

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500 && !error.isOperational
        ? "Internal server error"
        : error.message
  });

  if (statusCode === 500) {
    return next(error); // Pass the error to the next middleware for logging
  }

  return next();
}

module.exports = errorMiddleware;
