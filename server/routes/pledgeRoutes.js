const express = require("express");
const { body, param } = require("express-validator");
const pledgeController = require("../controllers/pledgeController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();
const protectedRoles = [
  "registered_user",
  "volunteer",
  "organization_admin",
  "platform_admin",
];
const requireUser = [authMiddleware, authorizeRoles(...protectedRoles)];

router.post(
  "/",
  [
    ...requireUser,
    body("consent_acknowledged").isBoolean(),
    body("preferences").isObject(),
  ],
  validateRequest,
  pledgeController.createPledge
);

router.get("/me", ...requireUser, pledgeController.getPledges);

router.get(
  "/verify/:code",
  [param("code").isString().isLength({ min: 64, max: 64 })],
  validateRequest,
  pledgeController.verifyPledge
);

router.get(
  "/:id",
  [
    ...requireUser,
    param("id").isInt({ min: 1 }),
  ],
  validateRequest,
  pledgeController.getPledge
);

router.patch(
  "/:id",
  [
    ...requireUser,
    param("id").isInt({ min: 1 }),
    body("preferences").isObject(),
  ],
  validateRequest,
  pledgeController.updatePledge
);

router.post(
  "/:id/withdraw",
  [
    ...requireUser,
    param("id").isInt({ min: 1 }),
  ],
  validateRequest,
  pledgeController.withdrawPledge
);

module.exports = router;
