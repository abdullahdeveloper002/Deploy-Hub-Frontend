"use client";

import { useState } from "react";

// Lines that compare how values grow. Point at it (or focus it and use the
// arrow keys) to read the numbers; they are also in a table under it.

const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

const format = (value) => value.toLocaleString("en-US");

// The first round number at or above `value`, for the top of the scale.
function roundUp(value) {
  const unit = 10 ** Math.floor(Math.log10(value));
  return [1, 2, 2.5, 4, 5, 10].map((n) => n * unit).find((n) => n >= value);
}

const Swatch = ({ n }) => (
  <span aria-hidden className="inline-block h-0.5 w-3.5 shrink-0 rounded-full" style={{ background: COLORS[n] }} />
);

export default function LineChart({ x, series, xLabel, yLabel }) {
  const [at, setAt] = useState(null);
  const max = roundUp(Math.max(...series.flatMap(([, values]) => values)));
  const left = (i) => (i / (x.length - 1)) * 100;
  const top = (value) => 100 - (value / max) * 100;
  const ticks = [1, 0.75, 0.5, 0.25, 0].map((part) => part * max);

  // Name the lines at their right end. Lines that end on the same value get no
  // name there (the legend has them), and neither does one that would overlap.
  const ends = [];
  series
    .map(([name, values], n) => ({ name, n, y: top(values.at(-1)) }))
    .filter(({ y }) => series.filter(([, values]) => top(values.at(-1)) === y).length === 1)
    .sort((a, b) => a.y - b.y)
    .forEach((end) => {
      if (!ends.length || end.y - ends.at(-1).y >= 9) ends.push(end);
    });

  function point(event) {
    const box = event.currentTarget.getBoundingClientRect();
    const share = (event.clientX - box.left) / box.width;
    setAt(Math.min(x.length - 1, Math.max(0, Math.round(share * (x.length - 1)))));
  }

  function press(event) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    setAt((now) => Math.min(x.length - 1, Math.max(0, (now ?? -step) + step)));
  }

  return (
    <div className="text-xs leading-5 text-fg-subtle">
      {series.length > 1 && (
        <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-fg-muted">
          {series.map(([name], n) => (
            <li key={name} className="inline-flex items-center gap-1.5">
              <Swatch n={n} />
              {name}
            </li>
          ))}
        </ul>
      )}

      {yLabel && <p className="mb-2">{yLabel}</p>}
      <div className="grid grid-cols-[max-content_1fr] gap-x-2 pr-20">
        <div className="flex h-56 flex-col justify-between text-right tabular-nums">
          {ticks.map((tick) => (
            <span key={tick} className="h-0 -translate-y-2.5">
              {format(tick)}
            </span>
          ))}
        </div>

        <div
          tabIndex={0}
          role="img"
          aria-label={`Line chart of ${series.map(([name]) => name).join(", ")}. Use the arrow keys to read values.`}
          className="relative h-56 touch-pan-y"
          onPointerMove={point}
          onPointerDown={point}
          onPointerLeave={() => setAt(null)}
          onKeyDown={press}
          onBlur={() => setAt(null)}
        >
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full overflow-visible">
            {ticks.map((tick) => (
              <line
                key={tick}
                x1="0"
                x2="100"
                y1={top(tick)}
                y2={top(tick)}
                className={tick ? "stroke-border" : "stroke-border-strong"}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {at !== null && (
              <line x1={left(at)} x2={left(at)} y1="0" y2="100" className="stroke-fg-faint" vectorEffect="non-scaling-stroke" />
            )}
            {series.map(([name, values], n) => (
              <polyline
                key={name}
                points={values.map((value, i) => `${left(i)},${top(value)}`).join(" ")}
                fill="none"
                stroke={COLORS[n]}
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {series.map(([name, values], n) => (
            <span
              key={name}
              className="absolute size-2 -translate-1/2 rounded-full ring-2 ring-surface"
              style={{ left: `${left(at ?? x.length - 1)}%`, top: `${top(values[at ?? x.length - 1])}%`, background: COLORS[n] }}
            />
          ))}

          {ends.map((end) => (
            <span
              key={end.name}
              className="absolute left-full ml-2 -translate-y-1/2 whitespace-nowrap text-fg-muted"
              style={{ top: `${end.y}%` }}
            >
              {end.name}
            </span>
          ))}

          {at !== null && (
            <div
              className={`pointer-events-none absolute top-0 z-10 min-w-32 rounded-lg border border-border-strong bg-surface px-3 py-2 ${at > (x.length - 1) / 2 ? "-translate-x-[calc(100%+0.5rem)]" : "translate-x-2"}`}
              style={{ left: `${left(at)}%` }}
            >
              <p className="font-medium text-foreground">
                {xLabel ? `${xLabel}: ` : ""}
                {format(x[at])}
              </p>
              {series.map(([name, values], n) => (
                <p key={name} className="flex items-center gap-1.5">
                  <Swatch n={n} />
                  <span className="flex-1 whitespace-nowrap">{name}</span>
                  <span className="tabular-nums text-foreground">{format(values[at])}</span>
                </p>
              ))}
            </div>
          )}
        </div>

        <span />
        <div className="relative mt-2 h-5 tabular-nums">
          {x.map((value, i) => (
            <span key={value} className="absolute -translate-x-1/2" style={{ left: `${left(i)}%` }}>
              {format(value)}
            </span>
          ))}
        </div>
      </div>
      {xLabel && <p className="text-center">{xLabel}</p>}

      <details className="mt-2">
        <summary className="cursor-pointer text-fg-muted">Show the numbers</summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left tabular-nums">
            <thead className="text-foreground">
              <tr>
                <th scope="col" className="py-1 pr-3 font-medium">
                  {xLabel ?? "x"}
                </th>
                {series.map(([name]) => (
                  <th key={name} scope="col" className="py-1 pr-3 font-medium">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {x.map((value, i) => (
                <tr key={value}>
                  <td className="py-1 pr-3">{format(value)}</td>
                  {series.map(([name, values]) => (
                    <td key={name} className="py-1 pr-3">
                      {format(values[i])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
