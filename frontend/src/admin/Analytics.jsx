import { useCallback, useEffect, useState } from "react";
import { HiOutlineRefresh } from "react-icons/hi";
import { api } from "../lib/api";
import { isOptedOut, setOptedOut } from "../lib/track";
import { formatDay, shiftDay, summarise } from "./analyticsData";
import VisitorsChart from "./VisitorsChart";

const RANGES = [7, 30, 90];
const SECTIONS = ["about", "services", "process", "team", "toolkit", "partners", "testimonials", "faq", "contact"];
const NAMES = {
  direct: "Direct or unknown",
  start_project: "Start a project",
  whatsapp: "WhatsApp",
  email: "Email",
  phone: "Phone",
  faq: "FAQ",
};
const nameOf = (key) => NAMES[key] || key.charAt(0).toUpperCase() + key.slice(1);

export default function Analytics({ adminKey, onUnauthorized }) {
  const [report, setReport] = useState(null); // { leads, days, today, persistent }
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [length, setLength] = useState(30);
  const [skipMe, setSkipMe] = useState(isOptedOut);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [analytics, { leads }] = await Promise.all([
        api("/api/analytics", { adminKey }),
        api("/api/leads", { adminKey }),
      ]);
      setReport({ ...analytics, leads });
    } catch (err) {
      if (err.status === 401) return onUnauthorized("Your admin key is no longer valid. Please sign in again.");
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [adminKey, onUnauthorized]);

  useEffect(() => {
    load();
  }, [load]);

  if (!report) {
    return <p className={`glass rounded-panel p-7 ${error ? "text-danger" : "text-muted"}`} role="status">{error || "Loading analytics…"}</p>;
  }

  const { days, leads, today, persistent } = report;
  const now = summarise(days, leads, today, length);
  const before = summarise(days, leads, shiftDay(today, -length), length);
  const firstDay = Object.keys(days).sort()[0];
  // comparing with a period that wasn't fully recorded would be misleading
  const comparable = Boolean(firstDay) && firstDay <= shiftDay(today, 1 - 2 * length);

  const tiles = [
    { label: "Visitors", key: "visitors", note: `${now.returning} had visited before` },
    { label: "Page views", key: "views" },
    { label: "Contact clicks", key: "contactClicks", note: "WhatsApp, email and phone" },
    { label: "Messages", key: "messages", note: "From the contact form" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
          <p className="mt-1 text-sm text-muted">
            {firstDay ? `Recording since ${formatDay(firstDay, { day: "numeric", month: "long", year: "numeric" })}` : "No visits recorded yet"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-line p-1" role="group" aria-label="Time range">
            {RANGES.map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => setLength(range)}
                aria-pressed={length === range}
                className={`rounded-full px-4 py-1.5 text-sm transition-colors ${length === range ? "bg-violet/15 font-medium" : "text-muted hover:text-ink"}`}
              >
                {range} days
              </button>
            ))}
          </div>
          <button type="button" onClick={load} disabled={loading} aria-label="Refresh" title="Refresh" className="chip-round !h-10 !w-10 disabled:opacity-50">
            <HiOutlineRefresh />
          </button>
        </div>
      </div>

      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      {!persistent && (
        <p className="rounded-2xl border border-amber/50 bg-amber/10 px-5 py-4 text-sm leading-relaxed">
          Data is being saved to files. That&rsquo;s fine on your own computer, but free hosting deletes them on every
          restart. Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN on the server to keep it for good.
        </p>
      )}

      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map(({ label, key, note }) => (
          <div key={key} className="glass rounded-panel p-5 sm:p-6">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-2">
              <span className="text-4xl font-semibold tracking-[-0.04em]">{now[key].toLocaleString("en-IN")}</span>
              {comparable && <Change now={now[key]} before={before[key]} length={length} />}
              {note && <span className="mt-2 block text-sm text-muted">{note}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <div className="glass rounded-panel p-6 sm:p-7">
        <VisitorsChart daily={now.daily} />
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <BarList title="Where visitors come from" counts={now.sources} format={(source) => NAMES[source] || source} />
        <BarList title="Sections people read" counts={now.sections} order={SECTIONS} outOf={now.views} note="Share of page views that reached each section" />
        <BarList title="Buttons they click" counts={now.clicks} />
        <BarList title="What they ask for" counts={now.projectTypes} note="Project type in contact messages" />
        <BarList title="Devices" counts={now.devices} />
        <BarList title="Time zones" counts={now.zones} note="A rough guide to location" format={(zone) => zone.replaceAll("_", " ")} />
      </div>

      <label className="flex w-fit cursor-pointer items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={skipMe}
          onChange={(e) => {
            setOptedOut(e.target.checked);
            setSkipMe(e.target.checked);
          }}
          className="h-4 w-4 accent-[rgb(var(--c-violet))]"
        />
        Don&rsquo;t count my visits from this browser
      </label>
    </div>
  );
}

function Change({ now, before, length }) {
  if (before === 0) return null;
  const percent = Math.round(((now - before) / before) * 100);
  const text = percent === 0 ? "No change" : `${percent > 0 ? "Up" : "Down"} ${Math.abs(percent)}%`;
  return (
    <span className="ml-2.5 inline-block whitespace-nowrap text-sm text-muted" title={`${before} in the previous ${length} days`}>
      {text}
    </span>
  );
}

// Ranked bars, or bars in a fixed `order`. With `outOf`, values show as a share of that total.
function BarList({ title, note, counts, order, outOf, format = nameOf }) {
  const keys = order
    ? order.filter((key) => counts[key])
    : Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 8);
  const top = outOf || Math.max(...keys.map((key) => counts[key]));

  return (
    <section className="glass rounded-panel p-6">
      <h2 className="font-semibold tracking-tight">{title}</h2>
      {note && <p className="mt-1 text-sm text-muted">{note}</p>}
      {keys.length === 0 ? (
        <p className="mt-5 text-sm text-muted">Nothing in this period yet.</p>
      ) : (
        <ul className="mt-5 space-y-3.5">
          {keys.map((key) => {
            const share = Math.min(100, (counts[key] / top) * 100);
            return (
              <li key={key} title={`${format(key)}: ${counts[key]}`}>
                <div className="flex justify-between gap-4 text-sm">
                  <span className="truncate">{format(key)}</span>
                  <span className="font-mono">{outOf ? `${Math.round(share)}%` : counts[key]}</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-line">
                  <div className="h-full rounded-full bg-violet" style={{ width: `${share}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
