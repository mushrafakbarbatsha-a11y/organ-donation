const healthModel = require("../models/healthModel");
const AppError = require("../utils/AppError");

async function getReadiness() {
  try {
    await healthModel.pingDatabase();
    return {
      api: "ready",
      database: "connected",
    };
  } catch (error) {
    throw new AppError("Database is unavailable", 503, {
      code: error.code || "DB_UNAVAILABLE",
      database: "disconnected",
    });
  }
}

module.exports = {
  getReadiness,
};
