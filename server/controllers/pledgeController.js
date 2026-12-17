const pledgeService = require("../services/pledgeService");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");

const createPledge = asyncHandler(async (request, response) => {
  const pledge = await pledgeService.createPledge({
    userId: request.user.id,
    preferences: request.body.preferences,
    consentAcknowledged: request.body.consent_acknowledged,
  });
  return sendSuccess(response, { pledge }, "Pledge recorded", 201);
});

const getPledges = asyncHandler(async (request, response) => {
  const pledges = await pledgeService.getPledges(request.user.id);
  return sendSuccess(response, { pledges }, "Pledge history");
});

const getPledge = asyncHandler(async (request, response) => {
  const pledge = await pledgeService.getPledge({
    pledgeId: request.params.id,
    userId: request.user.id,
  });
  return sendSuccess(response, { pledge }, "Pledge details");
});

const updatePledge = asyncHandler(async (request, response) => {
  const preferences = await pledgeService.updatePledge({
    pledgeId: request.params.id,
    userId: request.user.id,
    preferences: request.body.preferences,
  });
  return sendSuccess(response, { preferences }, "Pledge preferences updated");
});

const withdrawPledge = asyncHandler(async (request, response) => {
  const result = await pledgeService.withdrawPledge({
    pledgeId: request.params.id,
    userId: request.user.id,
  });
  return sendSuccess(response, result, "Pledge withdrawn");
});

const verifyPledge = asyncHandler(async (request, response) => {
  const pledge = await pledgeService.verifyPledge(request.params.code);
  return sendSuccess(response, { pledge }, "Acknowledgement verified");
});

module.exports = {
  createPledge,
  getPledges,
  getPledge,
  updatePledge,
  withdrawPledge,
  verifyPledge,
};
