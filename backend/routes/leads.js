const express = require("express");
const requireAdmin = require("../middleware/requireAdmin");
const { readLeads } = require("../utils/leadsStore");

const router = express.Router();

router.get("/", requireAdmin, (req, res) => {
  res.set("Cache-Control", "no-store");
  res.status(200).json({ success: true, leads: readLeads() });
});

module.exports = router;
