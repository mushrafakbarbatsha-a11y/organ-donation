const express = require("express");
const healthRoutes = require("./healthRoutes");
const authRoutes = require("./authRoutes");
const pledgeRoutes = require("./pledgeRoutes");
const campaignRoutes = require("./campaignRoutes");
const volunteerRoutes = require("./volunteerRoutes");

const router = express.Router();

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/pledges", pledgeRoutes);
router.use("/campaigns", campaignRoutes);
router.use("/volunteers", volunteerRoutes);

module.exports = router;
