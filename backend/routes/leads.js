const express = require("express");
const { readLeads } = require("../utils/leadsStore");

const router = express.Router();

// Basic protection so random visitors can't view submitted leads.
// Set ADMIN_KEY in your .env, then request with header: x-admin-key: <your key>
router.get("/", (req, res) => {
  const providedKey = req.headers["x-admin-key"];
  const expectedKey = process.env.ADMIN_KEY;

  if (!expectedKey) {
    return res.status(503).json({ success: false, message: "ADMIN_KEY is not configured on the server." });
  }
  if (!providedKey || providedKey !== expectedKey) {
    return res.status(401).json({ success: false, message: "Unauthorized." });
  }

  return res.status(200).json({ success: true, leads: readLeads() });
});

module.exports = router;
