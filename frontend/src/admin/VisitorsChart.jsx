import { useState } from "react";
import { formatDay } from "./analyticsData";

// Rounds the top of the axis up to 4, 10, 20, 50, 100...
function niceMax(value) {
  if (value <= 4) return 4;
  if (value <= 10) return 10;
  const power = 10 ** Math.floor(Math.log10(value));
  return [1, 2, 5, 10].map((step) => step * power).find((step) => step >= value);
}

export default function VisitorsChart({ daily }) {
  const [active, setActive] = useState(null);
  const max = niceMax(Math.max(...daily.map((d) => d.visitors)));
  const point = active === null ? null : daily[active];

  function onPointerMove(e) {
    const box = e.currentTarget.getBoundingClientRect();
    const index = Math.floor(((e.clientX - box.left) / box.width) * daily.length);
    setActive(Math.min(daily.length - 1, Math.max(0, index)));
  }

  return (
    <figure>
      <figcaption className="mb-6 text-lg font-semibold tracking-tight">Visitors per day</figcaption>
      <div className="flex gap-3">
        <div className="flex h-52 flex-col justify-between text-right font-mono text-xs leading-none text-muted" aria-hidden="true">
          {[max, max / 2, 0].map((tick) => <span key={tick}>{tick}</span>)}
        </div>
        <div className="min-w-0 flex-1">
          <div
            className="relative h-52"
            onPointerMove={onPointerMove}
            onPointerDown={onPointerMove}
            onPointerLeave={() => setActive(null)}
            role="img"
            aria-label={`Bar chart of visitors per day from ${formatDay(daily[0].day)} to ${formatDay(daily.at(-1).day)}. The same numbers are in the table below.`}
          >
            {[0, 50, 100].map((top) => (
              <div key={top} className="absolute inset-x-0 border-t border-line" style={{ top: `${top}%` }} />
            ))}
            <div className={`absolute inset-0 flex items-end ${daily.length > 31 ? "gap-px" : "gap-[2px]"}`}>
              {daily.map((d, i) => (
                <div key={d.day} className="flex h-full flex-1 items-end justify-center">
                  <div
                    className="w-full max-w-[28px] rounded-t bg-violet transition-opacity duration-150"
                    style={{ height: `${(d.visitors / max) * 100}%`, opacity: active === null || active === i ? 1 : 0.4 }}
                  />
                </div>
              ))}
            </div>
            {point && (
              <div
                className="glass-dense pointer-events-none absolute -top-3 z-10 whitespace-nowrap rounded-2xl px-3.5 py-2.5 text-sm"
                style={{
                  left: `${((active + 0.5) / daily.length) * 100}%`,
                  transform: `translateX(-${(active / Math.max(1, daily.length - 1)) * 100}%)`,
                }}
              >
                <p className="text-muted">{formatDay(point.day, { weekday: "short", day: "numeric", month: "short" })}</p>
                <p className="font-medium">{point.visitors} visitors, {point.views} page views</p>
              </div>
            )}
          </div>
          <div className="mt-2.5 flex justify-between text-xs text-muted" aria-hidden="true">
            {[0, Math.floor((daily.length - 1) / 2), daily.length - 1].map((i) => (
              <span key={i}>{formatDay(daily[i].day)}</span>
            ))}
          </div>
        </div>
      </div>

      <details className="mt-5 text-sm">
        <summary className="cursor-pointer text-muted hover:text-ink">Show as table</summary>
        <div className="mt-3 max-h-64 overflow-y-auto">
          <table className="w-full text-left">
            <thead className="text-muted">
              <tr>
                <th className="py-1.5 font-normal">Day</th>
                <th className="py-1.5 text-right font-normal">Visitors</th>
                <th className="py-1.5 pr-3 text-right font-normal">Page views</th>
              </tr>
            </thead>
            <tbody>
              {[...daily].reverse().map((d) => (
                <tr key={d.day} className="border-t border-line">
                  <td className="py-1.5">{formatDay(d.day)}</td>
                  <td className="py-1.5 text-right font-mono">{d.visitors}</td>
                  <td className="py-1.5 pr-3 text-right font-mono">{d.views}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
