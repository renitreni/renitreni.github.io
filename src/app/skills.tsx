"use client";

import { Reveal } from "@/components";
import { LANGUAGES, PROFICIENCY, TOOLBOX } from "@/data/github";

function Skills() {
  return (
    <section id="skills" className="border-t border-gh-border px-8 py-20">
      <div className="container mx-auto">
        <Reveal>
          <p className="font-mono text-xs tracking-wider text-gh-muted">
            Repositories / <span className="text-gh-green">skills.md</span>
          </p>
          <h2 className="mt-2 text-3xl font-bold">Tech Radar</h2>
          <p className="mt-2 font-mono text-sm text-gh-muted">
            {"// languages & tools I reach for daily"}
          </p>
        </Reveal>

        {/* language breakdown bar */}
        <Reveal delay={100}>
          <div className="mt-8 flex h-2 w-full overflow-hidden rounded-full">
            {LANGUAGES.map((l) => (
              <div
                key={l.name}
                style={{ width: `${l.pct}%`, backgroundColor: l.color }}
                title={`${l.name} ${l.pct}%`}
              />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {LANGUAGES.map((l) => (
              <span key={l.name} className="flex items-center gap-2 text-sm">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: l.color }}
                />
                <span className="text-gh-text">{l.name}</span>
                <span className="text-xs text-gh-muted">{l.pct}%</span>
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-2">
          {/* proficiency bars */}
          <div>
            <Reveal>
              <p className="font-mono text-xs tracking-[0.2em] text-gh-blue">
                CORE PROFICIENCY
              </p>
            </Reveal>
            <div className="mt-6 space-y-6">
              {PROFICIENCY.map((p, i) => (
                <Reveal key={p.name} delay={i * 60}>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gh-text">{p.name}</span>
                    <span className="font-mono text-xs text-gh-muted">
                      {p.pct}%
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gh-surface2">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${p.pct}%`, backgroundColor: p.color }}
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* toolbox */}
          <div>
            <Reveal>
              <p className="font-mono text-xs tracking-[0.2em] text-gh-purple">
                TOOLBOX
              </p>
            </Reveal>
            <div className="mt-6 flex flex-wrap gap-2">
              {TOOLBOX.map((t, i) => (
                <Reveal key={t} delay={i * 40}>
                  <span className="rounded-md border border-gh-border bg-gh-surface px-3.5 py-2 text-sm text-gh-text transition-colors hover:border-gh-muted hover:bg-gh-surface2">
                    {t}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
