const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

// Make sure the data directory + file exist before we try to read/write them
function ensureStoreExists() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

function readLeads() {
  ensureStoreExists();
  const raw = fs.readFileSync(LEADS_FILE, "utf-8");
  try {
    return JSON.parse(raw);
  } catch (err) {
    // If the file is somehow corrupted, don't crash the server - start fresh
    return [];
  }
}

function saveLead(lead) {
  ensureStoreExists();
  const leads = readLeads();
  leads.unshift(lead); // newest first
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
  return lead;
}

module.exports = { readLeads, saveLead };
