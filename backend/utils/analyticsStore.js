const { createStore } = require("./store");

// Daily totals only: no IP addresses, cookies or anything that identifies a visitor.
// Shape: { "2026-12-30": { views, visitors, returning, sources: {}, devices: {}, zones: {}, sections: {}, clicks: {} } }
const TIME_ZONE = "Asia/Kolkata"; // decides when a day starts; same value in frontend/src/lib/track.js
const KEEP_DAYS = 400;
const MAX_KEYS = 40; // per list per day; the rest is counted as "other"
const SAVE_EVERY_MS = 5000;

const store = createStore("analytics", {});
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: TIME_ZONE }); // YYYY-MM-DD

let pending = {}; // counted but not saved yet
let timer = null;

function merge(target, source) {
  for (const [key, value] of Object.entries(source)) {
    if (typeof value === "number") {
      const known = Object.hasOwn(target, key) || Object.keys(target).length < MAX_KEYS;
      const slot = known ? key : "other";
      target[slot] = (Object.hasOwn(target, slot) ? target[slot] : 0) + value;
    } else {
      target[key] = merge(target[key] || {}, value);
    }
  }
  return target;
}

function mergeDays(target, source) {
  for (const [day, counts] of Object.entries(source)) target[day] = merge(target[day] || {}, counts);
}

// Visits are saved in small batches rather than one database write each
function count(counts) {
  mergeDays(pending, { [today()]: counts });
  if (!timer) timer = setTimeout(() => flush().catch((err) => console.error("Analytics not saved yet:", err.message)), SAVE_EVERY_MS);
}

async function flush() {
  clearTimeout(timer);
  timer = null;
  if (Object.keys(pending).length === 0) return;
  const batch = pending;
  pending = {};
  try {
    await store.update((days) => {
      mergeDays(days, batch);
      for (const day of Object.keys(days).sort().slice(0, -KEEP_DAYS)) delete days[day];
    });
  } catch (err) {
    mergeDays(pending, batch); // keep the counts for the next attempt
    throw err;
  }
}

async function readDays() {
  await flush();
  return { today: today(), days: await store.read() };
}

module.exports = { count, flush, readDays };
