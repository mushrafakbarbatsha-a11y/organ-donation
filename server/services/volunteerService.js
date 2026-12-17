const volunteerModel = require("../models/volunteerModel");
const emailService = require("./emailService");
const AppError = require("../utils/AppError");

async function registerVolunteer({ userId, availability, skills }) {
  const existing = await volunteerModel.findVolunteerByUserId(userId);

  if (existing) {
    throw new AppError("Volunteer profile already exists", 409);
  }

  const id = await volunteerModel.registerVolunteer({
    userId,
    availability,
    skills,
  });
  return { id, approvalStatus: "pending" };
}

async function getVolunteer(userId) {
  const volunteer = await volunteerModel.findVolunteerByUserId(userId);

  if (!volunteer) {
    throw new AppError("Volunteer profile not found", 404);
  }

  return volunteer;
}

async function updateVolunteer({ userId, availability, skills }) {
  const updated = await volunteerModel.updateVolunteer({
    userId,
    availability,
    skills,
  });

  if (!updated) {
    throw new AppError("Volunteer profile not found", 404);
  }

  return { updated: true };
}

async function getManagedVolunteers() {
  return volunteerModel.findManagedVolunteers();
}

async function updateApproval({ volunteerId, status, approvedBy }) {
  const volunteer = await volunteerModel.findVolunteerById(volunteerId);

  if (!volunteer) {
    throw new AppError("Volunteer profile not found", 404);
  }

  const userId = await volunteerModel.updateApproval({
    volunteerId,
    status,
    approvedBy,
  });

  await emailService.sendVolunteerStatusEmail({
    to: volunteer.email,
    status,
  });

  return { userId, status };
}

async function getCampaignHistory(userId) {
  return volunteerModel.findCampaignHistory(userId);
}

async function getCertificate(userId) {
  const volunteer = await volunteerModel.findVolunteerByUserId(userId);

  if (!volunteer || volunteer.approval_status !== "approved") {
    throw new AppError("Approved volunteer profile required", 403);
  }

  const certificate = await volunteerModel.findCertificateData(userId);

  if (certificate.campaigns.length === 0) {
    throw new AppError("No attended campaigns are available for a certificate", 404);
  }

  return certificate;
}

module.exports = {
  registerVolunteer,
  getVolunteer,
  updateVolunteer,
  getManagedVolunteers,
  updateApproval,
  getCampaignHistory,
  getCertificate,
};
