const pledgeModel = require("../models/pledgeModel");
const AppError = require("../utils/AppError");
const { createRawToken } = require("../utils/tokens");

function normalizePreferences(preferences) {
  return {
    organDonation: Boolean(preferences?.organDonation),
    tissueDonation: Boolean(preferences?.tissueDonation),
    familyDiscussion: Boolean(preferences?.familyDiscussion),
  };
}

function createAcknowledgementNumber() {
  const year = new Date().getUTCFullYear();
  const random = createRawToken().slice(0, 10).toUpperCase();
  return `OC-${year}-${random}`;
}

async function createPledge({ userId, preferences, consentAcknowledged }) {
  if (!consentAcknowledged) {
    throw new AppError("Consent acknowledgement is required", 400);
  }

  const verificationCode = createRawToken();
  const acknowledgementNumber = createAcknowledgementNumber();
  const normalizedPreferences = normalizePreferences(preferences);

  const pledgeId = await pledgeModel.createPledge({
    userId,
    preferences: normalizedPreferences,
    verificationCode,
    acknowledgementNumber,
  });

  return {
    id: pledgeId,
    status: "submitted",
    preferences: normalizedPreferences,
    acknowledgementNumber,
    verificationCode,
  };
}

async function getPledges(userId) {
  return pledgeModel.findPledgesByUserId(userId);
}

async function getPledge({ pledgeId, userId }) {
  const pledge = await pledgeModel.findPledgeByIdForUser({
    pledgeId,
    userId,
  });

  if (!pledge) {
    throw new AppError("Pledge not found", 404);
  }

  return pledge;
}

async function updatePledge({ pledgeId, userId, preferences }) {
  const normalizedPreferences = normalizePreferences(preferences);
  const updated = await pledgeModel.updatePledge({
    pledgeId,
    userId,
    preferences: normalizedPreferences,
  });

  if (!updated) {
    throw new AppError("Pledge cannot be edited", 404);
  }

  return normalizedPreferences;
}

async function withdrawPledge({ pledgeId, userId }) {
  const withdrawn = await pledgeModel.withdrawPledge({ pledgeId, userId });

  if (!withdrawn) {
    throw new AppError("Pledge cannot be withdrawn", 404);
  }

  return { withdrawn: true };
}

async function verifyPledge(verificationCode) {
  const pledge = await pledgeModel.findPledgeByVerificationCode(
    verificationCode
  );

  if (!pledge) {
    throw new AppError("Acknowledgement could not be verified", 404);
  }

  return {
    acknowledgementNumber: pledge.acknowledgement_number,
    status: pledge.status,
    createdAt: pledge.created_at,
  };
}

module.exports = {
  createPledge,
  getPledges,
  getPledge,
  updatePledge,
  withdrawPledge,
  verifyPledge,
};
