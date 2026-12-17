const crypto = require("crypto");
const campaignModel = require("../models/campaignModel");
const AppError = require("../utils/AppError");

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function createSlug(title) {
  const suffix = crypto.randomBytes(4).toString("hex");
  return `${slugify(title) || "campaign"}-${suffix}`;
}

function validateEventDate(eventDate) {
  const parsed = new Date(eventDate);

  if (Number.isNaN(parsed.getTime()) || parsed <= new Date()) {
    throw new AppError("Event date must be a valid future date", 400);
  }

  return parsed;
}

async function getCampaigns(options) {
  return campaignModel.findCampaigns(options);
}

async function getCampaignBySlug(slug) {
  const campaign = await campaignModel.findCampaignBySlug(slug);

  if (!campaign) {
    throw new AppError("Campaign not found", 404);
  }

  return campaign;
}

async function createCampaign({ userId, campaign }) {
  const eventDate = validateEventDate(campaign.eventDate);
  const id = await campaignModel.createCampaign({
    createdBy: userId,
    title: campaign.title,
    slug: createSlug(campaign.title),
    description: campaign.description,
    eventDate,
    location: campaign.location,
    city: campaign.city,
    state: campaign.state,
    status: campaign.status,
    capacity: campaign.capacity,
  });
  return campaignModel.findCampaignById(id);
}

async function updateCampaign({ id, userId, role, campaign }) {
  const eventDate = campaign.eventDate
    ? validateEventDate(campaign.eventDate)
    : undefined;
  const updated = await campaignModel.updateCampaign({
    id,
    userId,
    role,
    campaign: {
      ...campaign,
      eventDate,
    },
  });

  if (!updated) {
    throw new AppError("Campaign not found or not editable", 404);
  }

  return campaignModel.findCampaignById(id);
}

async function deleteCampaign({ id, userId, role }) {
  const deleted = await campaignModel.deleteCampaign({ id, userId, role });

  if (!deleted) {
    throw new AppError("Campaign not found or not editable", 404);
  }

  return { deleted: true };
}

async function getManagedCampaigns({ userId, role }) {
  return campaignModel.findManagedCampaigns({ userId, role });
}

async function registerForCampaign({ campaignId, userId }) {
  const result = await campaignModel.registerForCampaign({
    campaignId,
    userId,
  });

  if (result.reason === "unavailable") {
    throw new AppError("Campaign is not available for registration", 409);
  }

  if (result.reason === "duplicate") {
    throw new AppError("You are already registered for this campaign", 409);
  }

  if (result.reason === "capacity") {
    throw new AppError("Campaign capacity is full", 409);
  }

  return { registered: true };
}

async function cancelRegistration({ campaignId, userId }) {
  const cancelled = await campaignModel.cancelRegistration({
    campaignId,
    userId,
  });

  if (!cancelled) {
    throw new AppError("Campaign registration not found", 404);
  }

  return { cancelled: true };
}

async function getAnalytics({ campaignId, userId, role }) {
  const campaign = await campaignModel.findCampaignById(campaignId);

  if (
    !campaign ||
    (role !== "platform_admin" && campaign.created_by !== userId)
  ) {
    throw new AppError("Campaign analytics not found or not accessible", 404);
  }

  return campaignModel.getAnalytics(campaignId);
}

module.exports = {
  getCampaigns,
  getCampaignBySlug,
  createCampaign,
  updateCampaign,
  deleteCampaign,
  getManagedCampaigns,
  registerForCampaign,
  cancelRegistration,
  getAnalytics,
};
