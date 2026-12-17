const volunteerService = require("../services/volunteerService");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");

const registerVolunteer = asyncHandler(async (request, response) => {
  const volunteer = await volunteerService.registerVolunteer({
    userId: request.user.id,
    availability: request.body.availability,
    skills: request.body.skills,
  });
  return sendSuccess(response, { volunteer }, "Volunteer profile submitted", 201);
});

const getVolunteer = asyncHandler(async (request, response) => {
  const volunteer = await volunteerService.getVolunteer(request.user.id);
  return sendSuccess(response, { volunteer }, "Volunteer profile");
});

const updateVolunteer = asyncHandler(async (request, response) => {
  const result = await volunteerService.updateVolunteer({
    userId: request.user.id,
    availability: request.body.availability,
    skills: request.body.skills,
  });
  return sendSuccess(response, result, "Volunteer profile updated");
});

const getManagedVolunteers = asyncHandler(async (_request, response) => {
  const volunteers = await volunteerService.getManagedVolunteers();
  return sendSuccess(response, { volunteers }, "Volunteer applications");
});

const updateApproval = asyncHandler(async (request, response) => {
  const result = await volunteerService.updateApproval({
    volunteerId: request.params.id,
    status: request.body.status,
    approvedBy: request.user.id,
  });
  return sendSuccess(response, result, "Volunteer approval updated");
});

const getCampaignHistory = asyncHandler(async (request, response) => {
  const campaigns = await volunteerService.getCampaignHistory(request.user.id);
  return sendSuccess(response, { campaigns }, "Volunteer campaign history");
});

const getCertificate = asyncHandler(async (request, response) => {
  const certificate = await volunteerService.getCertificate(request.user.id);
  return sendSuccess(response, { certificate }, "Volunteer certificate data");
});

module.exports = {
  registerVolunteer,
  getVolunteer,
  updateVolunteer,
  getManagedVolunteers,
  updateApproval,
  getCampaignHistory,
  getCertificate,
};
