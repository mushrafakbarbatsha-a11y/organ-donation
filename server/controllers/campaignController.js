const campaignService = require("../services/campaignService");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");

const getCampaigns = asyncHandler(async (request, response) => {
  const result = await campaignService.getCampaigns({
    search: request.query.search,
    status: request.query.status || "published",
    city: request.query.city,
    state: request.query.state,
    page: Number(request.query.page) || 1,
    limit: Number(request.query.limit) || 12,
  });
  return sendSuccess(response, result, "Campaigns loaded");
});

const getCampaign = asyncHandler(async (request, response) => {
  const campaign = await campaignService.getCampaignBySlug(request.params.slug);
  return sendSuccess(response, { campaign }, "Campaign details");
});

const createCampaign = asyncHandler(async (request, response) => {
  const campaign = await campaignService.createCampaign({
    userId: request.user.id,
    campaign: {
      title: request.body.title,
      description: request.body.description,
      eventDate: request.body.event_date,
      location: request.body.location,
      city: request.body.city,
      state: request.body.state,
      status: request.body.status,
      capacity:
        request.body.capacity === undefined
          ? undefined
          : request.body.capacity ?? null,
    },
  });
  return sendSuccess(response, { campaign }, "Campaign created", 201);
});

const updateCampaign = asyncHandler(async (request, response) => {
  const campaign = await campaignService.updateCampaign({
    id: request.params.id,
    userId: request.user.id,
    role: request.user.role_name,
    campaign: {
      title: request.body.title,
      description: request.body.description,
      eventDate: request.body.event_date,
      location: request.body.location,
      city: request.body.city,
      state: request.body.state,
      status: request.body.status,
      capacity:
        request.body.capacity === undefined
          ? undefined
          : request.body.capacity ?? null,
    },
  });
  return sendSuccess(response, { campaign }, "Campaign updated");
});

const deleteCampaign = asyncHandler(async (request, response) => {
  const result = await campaignService.deleteCampaign({
    id: request.params.id,
    userId: request.user.id,
    role: request.user.role_name,
  });
  return sendSuccess(response, result, "Campaign deleted");
});

const getManagedCampaigns = asyncHandler(async (request, response) => {
  const campaigns = await campaignService.getManagedCampaigns({
    userId: request.user.id,
    role: request.user.role_name,
  });
  return sendSuccess(response, { campaigns }, "Managed campaigns");
});

const registerForCampaign = asyncHandler(async (request, response) => {
  const result = await campaignService.registerForCampaign({
    campaignId: request.params.id,
    userId: request.user.id,
  });
  return sendSuccess(response, result, "Campaign registration confirmed");
});

const cancelRegistration = asyncHandler(async (request, response) => {
  const result = await campaignService.cancelRegistration({
    campaignId: request.params.id,
    userId: request.user.id,
  });
  return sendSuccess(response, result, "Campaign registration cancelled");
});

const getAnalytics = asyncHandler(async (request, response) => {
  const analytics = await campaignService.getAnalytics({
    campaignId: request.params.id,
    userId: request.user.id,
    role: request.user.role_name,
  });
  return sendSuccess(response, { analytics }, "Campaign analytics");
});

module.exports = {
  getCampaigns,
  getCampaign,
  createCampaign,
  updateCampaign,
  deleteCampaign,
  getManagedCampaigns,
  registerForCampaign,
  cancelRegistration,
  getAnalytics,
};
