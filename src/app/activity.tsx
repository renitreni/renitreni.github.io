"use client";

import { useMemo } from "react";
import { Reveal } from "@/components";
import { ACTIVITY, ACTIVITY_STATS, GITHUB_URL } from "@/data/github";

const LEVELS = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];
const MONTHS = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
];

// Deterministic pseudo-random so SSR and client render match
function seededLevel(col: number, row: number): number {
  const x = Math.sin(col * 374761 + row * 66879) * 43758.5453;
  const r = x - Math.floor(x);
  if (row >= 5 && r < 0.42) return 0; // quieter weekends
  if (r < 0.3) return 0;
  if (r < 0.55) return 1;
  if (r < 0.77) return 2;
  if (r < 0.92) return 3;
  return 4;
}

function Heatmap() {
  const cells = useMemo(() => {
    const out: { col: number; row: number; level: number }[] = [];
    for (let col = 0; col < 53; col++) {
      for (let row = 0; row < 7; row++) {
        out.push({ col, row, level: seededLevel(col, row) });
      }
    }
    return out;
  }, []);

  return (
    <div className="overflow-x-auto">
      <div
        className="grid min-w-[680px] gap-[3px]"
        style={{ gridTemplateColumns: "repeat(53, minmax(0, 1fr))" }}
      >
        {cells.map((c) => (
          <div
            key={`${c.col}-${c.row}`}
            className="aspect-square rounded-[2px] transition-transform hover:scale-125"
            style={{ backgroundColor: LEVELS[c.level] }}
            title={`${LEVELS[c.level]} · week ${c.col + 1}, day ${c.row + 1}`}
          />
        ))}
      </div>
      <div className="mt-3 flex justify-between font-mono text-[10px] text-gh-muted">
        {MONTHS.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 font-mono text-[10px] text-gh-muted">
        <span>Less</span>
        {LEVELS.map((c) => (
          <span
            key={c}
            className="h-2.5 w-2.5 rounded-[2px]"
            style={{ backgroundColor: c }}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

function Activity() {
  return (
    <section id="activity" className="border-t border-gh-border px-8 py-20">
      <div className="container mx-auto">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-wider text-gh-muted">
                Overview / <span className="text-gh-green">activity</span>
              </p>
              <h2 className="mt-2 text-3xl font-bold">Contribution Activity</h2>
              <p className="mt-2 font-mono text-sm text-gh-muted">
                {"// heatmap is illustrative; recent pushes below are live data"}
              </p>
            </div>
            <span className="rounded-full border border-gh-border bg-gh-surface px-4 py-2 font-mono text-sm text-gh-text">
              2026
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_320px]">
          <Reveal delay={100}>
            <Heatmap />
          </Reveal>

          {/* recent activity timeline */}
          <div>
            <Reveal delay={150}>
              <p className="font-mono text-xs tracking-[0.2em] text-gh-blue">
                RECENT ACTIVITY
              </p>
            </Reveal>
            <ol className="relative ml-2 mt-6 space-y-7 border-l border-gh-border pl-6">
              {ACTIVITY.map((a, i) => (
                <Reveal key={a.repo + a.when} delay={200 + i * 80}>
                  <li>
                    <span className="absolute -left-[5px] mt-1.5 h-2.5 w-2.5 rounded-full bg-gh-green" />
                    <a
                      href={`${GITHUB_URL}/${a.repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-gh-text hover:text-gh-blue hover:underline"
                    >
                      {a.repo}
                    </a>
                    <p className="mt-0.5 font-mono text-xs text-gh-muted">
                      pushed to {a.ref}
                    </p>
                    <p className="font-mono text-[11px] text-gh-muted">
                      {a.when}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        {/* stats */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-gh-border pt-10 md:grid-cols-3">
          {ACTIVITY_STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <p className="text-3xl font-bold text-gh-text">{s.value}</p>
              <p className="mt-1 font-mono text-sm text-gh-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Activity;
