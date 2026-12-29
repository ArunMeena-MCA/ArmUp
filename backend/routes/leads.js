const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const requireAdmin = require("../middleware/requireAdmin");
const { readLeads } = require("../utils/leadsStore");

const router = express.Router();

router.get("/", requireAdmin, asyncHandler(async (req, res) => {
  res.set("Cache-Control", "no-store");
  res.status(200).json({ success: true, leads: await readLeads() });
}));

module.exports = router;
