const authService = require("../services/authService");
const env = require("../config/env");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");

function setSessionCookie(response, token) {
  response.cookie(env.jwt.cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: env.nodeEnv === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });
}

const register = asyncHandler(async (request, response) => {
  const result = await authService.register({
    email: request.body.email,
    password: request.body.password,
    fullName: request.body.full_name,
    language: request.body.language,
  });
  return sendSuccess(response, result, "Account created", 201);
});

const login = asyncHandler(async (request, response) => {
  const result = await authService.login({
    email: request.body.email,
    password: request.body.password,
  });
  setSessionCookie(response, result.token);
  return sendSuccess(
    response,
    { user: result.user },
    "Signed in successfully"
  );
});

const logout = (_request, response) => {
  response.clearCookie(env.jwt.cookieName, {
    httpOnly: true,
    sameSite: "lax",
    secure: env.nodeEnv === "production",
    path: "/",
  });
  return sendSuccess(response, null, "Signed out successfully");
};

const me = asyncHandler(async (request, response) => {
  const user = await authService.getCurrentUser(request.user.id);
  return sendSuccess(response, { user }, "Authenticated account");
});

const verifyEmail = asyncHandler(async (request, response) => {
  const result = await authService.verifyEmail(request.body.token);
  return sendSuccess(response, result, "Email verified");
});

const resendVerification = asyncHandler(async (request, response) => {
  await authService.resendVerification(request.body.email);
  return sendSuccess(
    response,
    null,
    "If the account exists and is unverified, instructions have been sent."
  );
});

const forgotPassword = asyncHandler(async (request, response) => {
  const result = await authService.forgotPassword(request.body.email);
  return sendSuccess(response, result, result.message);
});

const resetPassword = asyncHandler(async (request, response) => {
  const result = await authService.resetPassword({
    rawToken: request.body.token,
    password: request.body.password,
  });
  return sendSuccess(response, result, "Password reset successfully");
});

module.exports = {
  register,
  login,
  logout,
  me,
  verifyEmail,
  resendVerification,
  forgotPassword,
  resetPassword,
};
