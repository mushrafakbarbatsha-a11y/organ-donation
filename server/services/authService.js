const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const env = require("../config/env");
const authModel = require("../models/authModel");
const emailService = require("./emailService");
const AppError = require("../utils/AppError");
const { createRawToken, hashToken } = require("../utils/tokens");

const VERIFICATION_EXPIRY_MS = 24 * 60 * 60 * 1000;
const RESET_EXPIRY_MS = 60 * 60 * 1000;

function createSessionToken(user) {
  return jwt.sign(
    {
      sub: String(user.id),
      role: user.role_name,
    },
    env.jwt.secret,
    {
      expiresIn: env.jwt.expiresIn,
    }
  );
}

async function register({ email, password, fullName, language }) {
  const existingUser = await authModel.findUserByEmail(email);

  if (existingUser) {
    throw new AppError("An account with this email already exists", 409);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const account = await authModel.createAccount({
    email,
    passwordHash,
    fullName,
    language,
  });
  const rawToken = createRawToken();

  await authModel.createEmailVerificationToken({
    userId: account.id,
    tokenHash: hashToken(rawToken),
    expiresAt: new Date(Date.now() + VERIFICATION_EXPIRY_MS),
  });
  await emailService.sendVerificationEmail({
    to: account.email,
    token: rawToken,
  });

  return {
    email: account.email,
    message: "Account created. Verify your email before signing in.",
  };
}

async function login({ email, password }) {
  const user = await authModel.findUserByEmail(email);

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    throw new AppError("Email or password is incorrect", 401);
  }

  if (user.status !== "active") {
    throw new AppError("This account is unavailable", 403);
  }

  if (!user.email_verified_at) {
    throw new AppError("Verify your email before signing in", 403);
  }

  await authModel.updateLastLogin(user.id);

  return {
    token: createSessionToken(user),
    user: {
      id: user.id,
      email: user.email,
      role: user.role_name,
    },
  };
}

async function getCurrentUser(userId) {
  const user = await authModel.findUserById(userId);

  if (!user) {
    throw new AppError("Account not found", 404);
  }

  return {
    id: user.id,
    email: user.email,
    fullName: user.full_name,
    language: user.language,
    role: user.role_name,
  };
}

async function verifyEmail(rawToken) {
  const verified = await authModel.consumeEmailVerificationToken(
    hashToken(rawToken)
  );

  if (!verified) {
    throw new AppError("Verification link is invalid or expired", 400);
  }

  return { verified: true };
}

async function resendVerification(email) {
  const user = await authModel.findUserByEmail(email);

  if (!user || user.email_verified_at) {
    return;
  }

  const rawToken = createRawToken();
  await authModel.createEmailVerificationToken({
    userId: user.id,
    tokenHash: hashToken(rawToken),
    expiresAt: new Date(Date.now() + VERIFICATION_EXPIRY_MS),
  });
  await emailService.sendVerificationEmail({
    to: user.email,
    token: rawToken,
  });
}

async function forgotPassword(email) {
  const user = await authModel.findUserByEmail(email);

  if (user) {
    const rawToken = createRawToken();
    await authModel.createPasswordResetToken({
      userId: user.id,
      tokenHash: hashToken(rawToken),
      expiresAt: new Date(Date.now() + RESET_EXPIRY_MS),
    });
    await emailService.sendPasswordResetEmail({
      to: user.email,
      token: rawToken,
    });
  }

  return {
    message:
      "If an account exists for that email, password-reset instructions have been sent.",
  };
}

async function resetPassword({ rawToken, password }) {
  const passwordHash = await bcrypt.hash(password, 12);
  const reset = await authModel.consumePasswordResetToken({
    tokenHash: hashToken(rawToken),
    passwordHash,
  });

  if (!reset) {
    throw new AppError("Reset link is invalid or expired", 400);
  }

  return { reset: true };
}

module.exports = {
  register,
  login,
  getCurrentUser,
  verifyEmail,
  resendVerification,
  forgotPassword,
  resetPassword,
};
