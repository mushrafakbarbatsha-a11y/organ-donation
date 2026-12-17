const healthService = require("../services/healthService");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");

const getHealth = (_request, response) => {
  return sendSuccess(
    response,
    {
      api: "healthy",
      timestamp: new Date().toISOString(),
    },
    "OrganConnect API is healthy"
  );
};

const getReadiness = asyncHandler(async (_request, response) => {
  const readiness = await healthService.getReadiness();
  return sendSuccess(
    response,
    {
      ...readiness,
      timestamp: new Date().toISOString(),
    },
    "OrganConnect API is ready"
  );
});

module.exports = {
  getHealth,
  getReadiness,
};
