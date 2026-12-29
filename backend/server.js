const path = require("path");
// Load backend/.env no matter which folder the server is started from
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const cors = require("cors");

const contactRoute = require("./routes/contact");
const leadsRoute = require("./routes/leads");
const contentRoute = require("./routes/content");

const app = express();
const PORT = process.env.PORT || 5050;

// Behind a host like Render or Railway, set TRUST_PROXY=1 so rate limiting sees each
// visitor's real IP instead of counting everyone as the proxy.
if (process.env.TRUST_PROXY) app.set("trust proxy", Number(process.env.TRUST_PROXY) || 1);
app.disable("x-powered-by");
app.set("query parser", false); // no route reads the query string

// Allow the frontend origin(s) defined in .env, comma-separated
const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5180")
  .split(",")
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: allowedOrigins,
  })
);
app.use(express.json({ limit: "32kb" }));

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "Server is running." });
});

app.use("/api/contact", contactRoute);
app.use("/api/leads", leadsRoute);
app.use("/api/content", contentRoute);

// Fallback for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// Malformed JSON, oversized bodies and anything unexpected still get a JSON reply
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (status === 500) console.error("Unhandled error:", err);
  res.status(status).json({
    success: false,
    message: status === 413 ? "That message is too long." : status === 500 ? "Something went wrong." : "Invalid request.",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
