const AppError = require("../utils/AppError");

function notFoundHandler(request, _response, next) {
  next(
    new AppError(
      `API route not found: ${request.method} ${request.originalUrl}`,
      404
    )
  );
}

module.exports = notFoundHandler;
