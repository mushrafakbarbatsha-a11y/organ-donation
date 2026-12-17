const env = require("../config/env");

function errorHandler(error, _request, response, _next) {
  const statusCode =
    Number.isInteger(error.statusCode) &&
    error.statusCode >= 400 &&
    error.statusCode <= 599
      ? error.statusCode
      : 500;

  const payload = {
    success: false,
    message:
      statusCode >= 500
        ? "An unexpected server error occurred"
        : error.message,
  };

  if (error.details) {
    payload.details = error.details;
  }

  if (env.nodeEnv === "development" && error.stack) {
    payload.stack = error.stack;
  }

  if (statusCode >= 500) {
    console.error(error);
  }

  return response.status(statusCode).json(payload);
}

module.exports = errorHandler;
