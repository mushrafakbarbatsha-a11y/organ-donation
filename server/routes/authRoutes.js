const express = require("express");
const { body } = require("express-validator");
const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();
const emailRule = body("email")
  .isEmail()
  .withMessage("Enter a valid email address.")
  .normalizeEmail();
const passwordRule = body("password")
  .isLength({ min: 8 })
  .withMessage("Password must be at least 8 characters.")
  .matches(/[a-z]/)
  .withMessage("Password must include a lowercase letter.")
  .matches(/[A-Z]/)
  .withMessage("Password must include an uppercase letter.")
  .matches(/[0-9]/)
  .withMessage("Password must include a number.");

router.post(
  "/register",
  [
    body("full_name")
      .trim()
      .isLength({ min: 2, max: 150 })
      .withMessage("Full name must be between 2 and 150 characters."),
    emailRule,
    passwordRule,
    body("language")
      .isIn(["en", "ta", "hi"])
      .withMessage("Choose a valid preferred language."),
  ],
  validateRequest,
  authController.register
);

router.post(
  "/login",
  [emailRule, body("password").isString().notEmpty()],
  validateRequest,
  authController.login
);

router.post("/logout", authController.logout);
router.get("/me", authMiddleware, authController.me);

router.post(
  "/verify-email",
  [body("token").isString().isLength({ min: 64, max: 64 })],
  validateRequest,
  authController.verifyEmail
);

router.post(
  "/resend-verification",
  [emailRule],
  validateRequest,
  authController.resendVerification
);

router.post(
  "/forgot-password",
  [emailRule],
  validateRequest,
  authController.forgotPassword
);

router.post(
  "/reset-password",
  [
    body("token").isString().isLength({ min: 64, max: 64 }),
    passwordRule,
  ],
  validateRequest,
  authController.resetPassword
);

module.exports = router;
