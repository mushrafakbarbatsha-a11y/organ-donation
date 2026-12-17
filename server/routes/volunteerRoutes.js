const express = require("express");
const { body, param } = require("express-validator");
const volunteerController = require("../controllers/volunteerController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();
const memberRoles = ["registered_user", "volunteer"];
const adminRoles = ["organization_admin", "platform_admin"];
const requireMember = [authMiddleware, authorizeRoles(...memberRoles)];
const requireAdmin = [authMiddleware, authorizeRoles(...adminRoles)];

router.post(
  "/register",
  [
    ...requireMember,
    body("availability").trim().isLength({ min: 2, max: 255 }),
    body("skills").trim().isLength({ min: 2 }),
  ],
  validateRequest,
  volunteerController.registerVolunteer
);

router.get("/me", ...requireMember, volunteerController.getVolunteer);

router.patch(
  "/me",
  [
    ...requireMember,
    body("availability").trim().isLength({ min: 2, max: 255 }),
    body("skills").trim().isLength({ min: 2 }),
  ],
  validateRequest,
  volunteerController.updateVolunteer
);

router.get(
  "/campaign-history",
  ...requireMember,
  volunteerController.getCampaignHistory
);

router.get(
  "/certificate",
  [
    authMiddleware,
    authorizeRoles("volunteer"),
  ],
  volunteerController.getCertificate
);

router.get(
  "/manage",
  ...requireAdmin,
  volunteerController.getManagedVolunteers
);

router.patch(
  "/:id/approval",
  [
    ...requireAdmin,
    param("id").isInt({ min: 1 }),
    body("status").isIn(["approved", "rejected"]),
  ],
  validateRequest,
  volunteerController.updateApproval
);

module.exports = router;
