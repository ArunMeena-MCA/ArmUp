require("dotenv").config();
const express = require("express");
const cors = require("cors");

const contactRoute = require("./routes/contact");
const leadsRoute = require("./routes/leads");

const app = express();
const PORT = process.env.PORT || 5000;

// Allow the frontend origin(s) defined in .env, comma-separated
const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: allowedOrigins,
  })
);
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "Server is running." });
});

app.use("/api/contact", contactRoute);
app.use("/api/leads", leadsRoute);

// Fallback for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
