import { API_BASE } from "./api";

// Free, first-party analytics. The backend only keeps daily totals; no cookies, no IP addresses.
// The one thing stored in the browser is the date of the last visit, to count each person once a day.
const TIME_ZONE = "Asia/Kolkata"; // same as backend/utils/analyticsStore.js
const LAST_VISIT_KEY = "armup-last-visit";
const OPT_OUT_KEY = "armup-dont-count";

const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {
      // storage blocked: nothing to remember
    }
  },
};

export const isOptedOut = () => storage.get(OPT_OUT_KEY) === "1";
export const setOptedOut = (value) => storage.set(OPT_OUT_KEY, value ? "1" : null);

function send(event) {
  if (isOptedOut() || navigator.webdriver) return;
  fetch(`${API_BASE}/api/analytics`, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(event),
    keepalive: true, // still delivered if the visitor leaves the page
  }).catch(() => {}); // analytics must never get in the visitor's way
}

// ?utm_source=instagram wins over the referring site, so links you share can be told apart
function trafficSource() {
  const tagged = new URLSearchParams(window.location.search).get("utm_source");
  if (tagged) return tagged;
  try {
    const { hostname } = new URL(document.referrer);
    return hostname === window.location.hostname ? "direct" : hostname;
  } catch {
    return "direct";
  }
}

function deviceType() {
  if (!window.matchMedia("(pointer: coarse)").matches) return "desktop";
  return Math.min(window.screen.width, window.screen.height) < 600 ? "mobile" : "tablet";
}

const CLICK_TARGETS = [
  ['a[href="#contact"]', "start_project"],
  ['a[href^="https://wa.me/"]', "whatsapp"],
  ['a[href^="mailto:"]', "email"],
  ['a[href^="tel:"]', "phone"],
];

const seen = new Set();
let unsent = [];
let started = false;

// Remembers that a section was read; sent in one go when the visitor leaves or switches tab
export function trackSection(id) {
  if (seen.has(id)) return;
  seen.add(id);
  unsent.push(id);
}

export function startTracking() {
  if (started) return;
  started = true;

  const today = new Date().toLocaleDateString("en-CA", { timeZone: TIME_ZONE });
  const lastVisit = storage.get(LAST_VISIT_KEY);
  if (!isOptedOut()) storage.set(LAST_VISIT_KEY, today);
  send({
    type: "view",
    firstToday: lastVisit !== today,
    returning: Boolean(lastVisit),
    source: trafficSource(),
    device: deviceType(),
    zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });

  document.addEventListener("click", (e) => {
    const match = CLICK_TARGETS.find(([selector]) => e.target.closest?.(selector));
    if (match) send({ type: "click", name: match[1] });
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "hidden" || unsent.length === 0) return;
    send({ type: "sections", names: unsent });
    unsent = [];
  });
}
