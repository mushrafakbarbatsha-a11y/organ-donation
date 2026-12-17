const { validationResult } = require("express-validator");
const AppError = require("../utils/AppError");

function validateRequest(request, _response, next) {
  const result = validationResult(request);

  if (result.isEmpty()) {
    return next();
  }

  return next(
    new AppError(
      "Request validation failed",
      422,
      result.array().map(({ path, msg }) => ({
        field: path,
        message: msg,
      }))
    )
  );
}

module.exports = validateRequest;
