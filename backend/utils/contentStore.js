const crypto = require("crypto");
const { createStore } = require("./jsonStore");

// What the admin page can manage. Types: text (default), url, list (array of short strings).
// frontend/src/admin/collections.js holds the matching form fields.
const COLLECTIONS = {
  members: {
    name: { max: 80, required: true },
    designation: { max: 120, required: true },
    currentJob: { max: 160 },
    education: { max: 160 },
    achievements: { type: "list", max: 240, maxItems: 6 },
    github: { type: "url", max: 300 },
    linkedin: { type: "url", max: 300 },
    website: { type: "url", max: 300 },
  },
  partners: {
    name: { max: 80, required: true },
    website: { type: "url", max: 300 },
  },
  testimonials: {
    quote: { max: 600, required: true },
    name: { max: 80, required: true },
    role: { max: 120 },
  },
};
const MAX_ITEMS = 200;

const store = createStore("content.json", {});

function readContent() {
  const saved = store.read();
  return Object.fromEntries(Object.keys(COLLECTIONS).map((key) => [key, saved[key] || []]));
}

const tidy = (value) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "");

// Only http(s) links are accepted: a "javascript:" link would run code in visitors' browsers
function isWebUrl(value) {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function validateItem(collection, body) {
  const item = {};
  const errors = {};
  for (const [field, rule] of Object.entries(COLLECTIONS[collection])) {
    const raw = body?.[field];
    if (rule.type === "list") {
      item[field] = (Array.isArray(raw) ? raw : []).map(tidy).filter(Boolean);
      if (item[field].length > rule.maxItems) errors[field] = `Add at most ${rule.maxItems} lines.`;
      else if (item[field].some((line) => line.length > rule.max)) errors[field] = `Keep each line under ${rule.max} characters.`;
      continue;
    }
    item[field] = tidy(raw);
    if (rule.required && !item[field]) errors[field] = "This field is required.";
    else if (item[field].length > rule.max) errors[field] = `Keep this under ${rule.max} characters.`;
    else if (rule.type === "url" && item[field] && !isWebUrl(item[field])) errors[field] = "Enter a full link starting with https://";
  }
  return { item, errors };
}

function addItem(collection, item) {
  const content = readContent();
  if (content[collection].length >= MAX_ITEMS) return null;
  const saved = { id: crypto.randomUUID(), ...item };
  content[collection].push(saved);
  store.write(content);
  return saved;
}

function updateItem(collection, id, item) {
  const content = readContent();
  const index = content[collection].findIndex((entry) => entry.id === id);
  if (index === -1) return null;
  content[collection][index] = { id, ...item };
  store.write(content);
  return content[collection][index];
}

function removeItem(collection, id) {
  const content = readContent();
  const kept = content[collection].filter((entry) => entry.id !== id);
  if (kept.length === content[collection].length) return false;
  store.write({ ...content, [collection]: kept });
  return true;
}

module.exports = { COLLECTIONS, readContent, validateItem, addItem, updateItem, removeItem };
