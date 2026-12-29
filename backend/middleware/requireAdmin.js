const crypto = require("crypto");
const rateLimit = require("express-rate-limit");

// Slows down key guessing: 10 wrong keys per 15 minutes per IP. Correct requests don't count.
const guessLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: "Too many failed attempts. Please try again in 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  requestWasSuccessful: (req, res) => res.statusCode !== 401,
});

// Compares in constant time, so response timing gives nothing away about the key
function keysMatch(a, b) {
  const hash = (value) => crypto.createHash("sha256").update(value).digest();
  return crypto.timingSafeEqual(hash(a), hash(b));
}

// Set ADMIN_KEY in .env, then send it as the x-admin-key header.
function checkKey(req, res, next) {
  const providedKey = req.headers["x-admin-key"];
  const expectedKey = process.env.ADMIN_KEY;

  if (!expectedKey) {
    return res.status(503).json({ success: false, message: "ADMIN_KEY is not configured on the server." });
  }
  if (!providedKey || !keysMatch(providedKey, expectedKey)) {
    return res.status(401).json({ success: false, message: "That admin key isn't right." });
  }
  return next();
}

module.exports = [guessLimiter, checkKey];
