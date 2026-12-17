const express = require("express");
const { body, param, query } = require("express-validator");
const campaignController = require("../controllers/campaignController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();
const managerRoles = ["organization_admin", "platform_admin"];
const memberRoles = ["registered_user", "volunteer"];
const requireManager = [authMiddleware, authorizeRoles(...managerRoles)];
const requireMember = [authMiddleware, authorizeRoles(...memberRoles)];

const optionalCampaignFields = [
  body("title").optional().trim().isLength({ min: 3, max: 200 }),
  body("description").optional().trim().isLength({ min: 10 }),
  body("event_date").optional().isISO8601(),
  body("location").optional().trim().isLength({ min: 2, max: 255 }),
  body("city").optional().trim().isLength({ min: 2, max: 100 }),
  body("state").optional().trim().isLength({ min: 2, max: 100 }),
  body("status")
    .optional()
    .isIn(["draft", "published", "completed", "cancelled"]),
  body("capacity")
    .optional({ nullable: true })
    .isInt({ min: 1 }),
];

const campaignFields = [
  body("title").trim().isLength({ min: 3, max: 200 }),
  body("description").trim().isLength({ min: 10 }),
  body("event_date").isISO8601(),
  body("location").trim().isLength({ min: 2, max: 255 }),
  body("city").trim().isLength({ min: 2, max: 100 }),
  body("state").trim().isLength({ min: 2, max: 100 }),
  body("status").isIn(["draft", "published", "completed", "cancelled"]),
  body("capacity").optional({ nullable: true }).isInt({ min: 1 }),
];

router.get(
  "/",
  [
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
    query("status")
      .optional()
      .isIn(["published", "completed"]),
    query("search").optional().trim().isLength({ min: 1, max: 200 }),
    query("city").optional().trim().isLength({ min: 1, max: 100 }),
    query("state").optional().trim().isLength({ min: 1, max: 100 }),
  ],
  validateRequest,
  campaignController.getCampaigns
);

router.get(
  "/manage",
  requireManager,
  campaignController.getManagedCampaigns
);

router.post(
  "/",
  [...requireManager, ...campaignFields],
  validateRequest,
  campaignController.createCampaign
);

router.get(
  "/:slug",
  [param("slug").isString().isLength({ min: 2, max: 240 })],
  validateRequest,
  campaignController.getCampaign
);

router.patch(
  "/:id",
  [
    ...requireManager,
    param("id").isInt({ min: 1 }),
    ...optionalCampaignFields,
    body().custom((value) => {
      if (!value || Object.keys(value).length === 0) {
        throw new Error("Provide at least one campaign field to update.");
      }
      return true;
    }),
  ],
  validateRequest,
  campaignController.updateCampaign
);

router.delete(
  "/:id",
  [...requireManager, param("id").isInt({ min: 1 })],
  validateRequest,
  campaignController.deleteCampaign
);

router.post(
  "/:id/register",
  [...requireMember, param("id").isInt({ min: 1 })],
  validateRequest,
  campaignController.registerForCampaign
);

router.delete(
  "/:id/register",
  [...requireMember, param("id").isInt({ min: 1 })],
  validateRequest,
  campaignController.cancelRegistration
);

router.get(
  "/:id/analytics",
  [...requireManager, param("id").isInt({ min: 1 })],
  validateRequest,
  campaignController.getAnalytics
);

module.exports = router;
