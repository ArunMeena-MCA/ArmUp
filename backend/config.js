// Websites allowed to call this API, from CLIENT_ORIGIN (comma-separated). A trailing slash is
// dropped because browsers never send one.
const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5180")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

module.exports = { allowedOrigins };
