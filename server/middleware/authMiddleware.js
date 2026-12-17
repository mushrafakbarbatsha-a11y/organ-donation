const jwt = require("jsonwebtoken");
const env = require("../config/env");
const authModel = require("../models/authModel");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

const authMiddleware = asyncHandler(async (request, _response, next) => {
  const token = request.cookies[env.jwt.cookieName];

  if (!token) {
    throw new AppError("Authentication required", 401);
  }

  let payload;

  try {
    payload = jwt.verify(token, env.jwt.secret);
  } catch (_error) {
    throw new AppError("Authentication session is invalid or expired", 401);
  }

  const user = await authModel.findUserById(payload.sub);

  if (!user || user.status !== "active") {
    throw new AppError("Authentication account is unavailable", 401);
  }

  request.user = user;
  next();
});

module.exports = authMiddleware;
