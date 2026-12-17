function toNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function requireProductionValue(name) {
  if (
    !Object.prototype.hasOwnProperty.call(process.env, name) ||
    !String(process.env[name]).trim()
  ) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
}

const isProduction = process.env.NODE_ENV === "production";

if (isProduction) {
  [
    "DB_HOST",
    "DB_USER",
    "DB_PASSWORD",
    "DB_NAME",
    "JWT_SECRET",
    "CLIENT_ORIGIN",
    "APP_URL",
    "SMTP_HOST",
    "EMAIL_FROM",
  ].forEach(requireProductionValue);
}

module.exports = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: toNumber(process.env.PORT, 5000),
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
  appUrl: process.env.APP_URL || "http://localhost:3000",
  jwt: {
    secret: process.env.JWT_SECRET || "development-only-secret-change-me",
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    cookieName: process.env.COOKIE_NAME || "organconnect_session",
  },
  email: {
    host: process.env.SMTP_HOST || "",
    port: toNumber(process.env.SMTP_PORT, 587),
    secure: process.env.SMTP_SECURE === "true",
    user: process.env.SMTP_USER || "",
    password: process.env.SMTP_PASS || "",
    from: process.env.EMAIL_FROM || "OrganConnect <no-reply@example.org>",
  },
  database: {
    host: process.env.DB_HOST || "127.0.0.1",
    port: toNumber(process.env.DB_PORT, 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "organconnect_dev",
    connectionLimit: toNumber(process.env.DB_CONNECTION_LIMIT, 10),
    queueLimit: toNumber(process.env.DB_QUEUE_LIMIT, 0),
  },
};
