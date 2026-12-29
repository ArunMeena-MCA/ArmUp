const express = require("express");
const rateLimit = require("express-rate-limit");
const { allowedOrigins } = require("../config");
const asyncHandler = require("../middleware/asyncHandler");
const requireAdmin = require("../middleware/requireAdmin");
const { count, readDays } = require("../utils/analyticsStore");
const { isPersistent } = require("../utils/store");

const router = express.Router();

const SECTIONS = ["about", "services", "process", "team", "toolkit", "partners", "testimonials", "faq", "contact"];
const CLICKS = ["start_project", "whatsapp", "email", "phone"];
const DEVICES = ["mobile", "tablet", "desktop"];
const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|python/i;

const limiter = rateLimit({ windowMs: 60 * 1000, max: 60, standardHeaders: false, legacyHeaders: false });

const one = (allowed, value) => (allowed.includes(value) ? { [value]: 1 } : {});

function cleanSource(value) {
  const source = String(value || "").toLowerCase().replace(/^www\./, "");
  return /^[a-z0-9][a-z0-9._-]{0,59}$/.test(source) ? source : "direct";
}

function cleanZone(value) {
  try {
    new Intl.DateTimeFormat("en", { timeZone: value });
  } catch {
    return "unknown";
  }
  return typeof value === "string" && value ? value.replace("Asia/Calcutta", "Asia/Kolkata") : "unknown";
}

// The site sends plain text rather than JSON, which spares browsers an extra CORS request per visit
router.post("/", limiter, express.text({ type: "text/plain", limit: "2kb" }), (req, res) => {
  res.status(204).end(); // the visitor never waits on this

  if (!allowedOrigins.includes(req.headers.origin) || BOTS.test(req.headers["user-agent"] || "bot")) return;
  let event;
  try {
    event = JSON.parse(req.body);
  } catch {
    return;
  }

  if (event?.type === "view") {
    count({
      views: 1,
      visitors: event.firstToday === true ? 1 : 0,
      returning: event.firstToday === true && event.returning === true ? 1 : 0,
      sources: { [cleanSource(event.source)]: 1 },
      devices: one(DEVICES, event.device),
      zones: { [cleanZone(event.zone)]: 1 },
    });
  } else if (event?.type === "click") {
    count({ clicks: one(CLICKS, event.name) });
  } else if (event?.type === "sections" && Array.isArray(event.names)) {
    count({ sections: Object.fromEntries(SECTIONS.filter((name) => event.names.includes(name)).map((name) => [name, 1])) });
  }
});

router.get("/", requireAdmin, asyncHandler(async (req, res) => {
  res.set("Cache-Control", "no-store");
  res.status(200).json({ success: true, persistent: isPersistent, ...(await readDays()) });
}));

module.exports = router;
