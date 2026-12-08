"use client";

import { StarIcon, CodeBracketIcon } from "@heroicons/react/24/outline";
import { Reveal } from "@/components";
import { GITHUB_URL, REPOS_URL, REPOS } from "@/data/github";

function Repos() {
  return (
    <section id="repos" className="border-t border-gh-border px-8 py-20">
      <div className="container mx-auto">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-wider text-gh-muted">
                github.com / <span className="text-gh-blue">renitreni</span>
              </p>
              <h2 className="mt-2 text-3xl font-bold">Recent Repositories</h2>
              <p className="mt-2 font-mono text-sm text-gh-muted">
                {"// pushed to within the last two weeks"}
              </p>
            </div>
            <a
              href={REPOS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-gh-border bg-gh-surface px-4 py-2.5 text-sm text-gh-text transition-colors hover:border-gh-muted hover:bg-gh-surface2"
            >
              View all on GitHub
            </a>
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-gh-border border-y border-gh-border">
          {REPOS.map((r, i) => (
            <Reveal key={r.name} delay={i * 70}>
              <a
                href={`${GITHUB_URL}/${r.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 py-5 transition-colors hover:bg-gh-surface/50 md:flex-row md:items-start md:gap-8"
              >
                <span className="w-8 shrink-0 font-mono text-sm text-gh-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-bold text-gh-blue group-hover:underline">
                      {r.name}
                    </span>
                    <span className="rounded-full border border-gh-border px-2 py-0.5 text-[11px] text-gh-muted">
                      {r.fork ? "Fork" : "Public"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gh-muted">{r.desc}</p>
                </div>
                <div className="flex shrink-0 items-center gap-5 font-mono text-xs text-gh-muted md:mt-1.5">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: r.langColor }}
                    />
                    {r.language}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <StarIcon className="h-3.5 w-3.5 text-gh-yellow" />
                    <CodeBracketIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>pushed {r.pushed}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Repos;
