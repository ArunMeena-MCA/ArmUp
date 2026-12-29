// Turns the API's daily totals into what the dashboard shows. Days are "YYYY-MM-DD" strings.
const DAY_MS = 86_400_000;

export const shiftDay = (day, by) => new Date(Date.parse(day) + by * DAY_MS).toISOString().slice(0, 10);

export const formatDay = (day, options = { day: "numeric", month: "short" }) =>
  new Date(day).toLocaleDateString("en-IN", { ...options, timeZone: "UTC" });

const LISTS = ["sources", "devices", "zones", "sections", "clicks"];

export function summarise(days, leads, end, length) {
  const range = Array.from({ length }, (_, i) => shiftDay(end, i - length + 1));
  const totals = { views: 0, visitors: 0, returning: 0, projectTypes: {} };
  LISTS.forEach((list) => (totals[list] = {}));

  const daily = range.map((day) => {
    const counts = days[day] || {};
    for (const key of ["views", "visitors", "returning"]) totals[key] += counts[key] || 0;
    for (const list of LISTS) {
      for (const [key, value] of Object.entries(counts[list] || {})) {
        totals[list][key] = (totals[list][key] || 0) + value;
      }
    }
    return { day, visitors: counts.visitors || 0, views: counts.views || 0 };
  });

  const inRange = leads.filter((lead) => {
    const day = new Date(lead.submittedAt).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    return day >= range[0] && day <= end;
  });
  for (const { projectType } of inRange) {
    const key = projectType || "Not selected";
    totals.projectTypes[key] = (totals.projectTypes[key] || 0) + 1;
  }

  const { whatsapp = 0, email = 0, phone = 0 } = totals.clicks;
  return { ...totals, daily, messages: inRange.length, contactClicks: whatsapp + email + phone };
}
