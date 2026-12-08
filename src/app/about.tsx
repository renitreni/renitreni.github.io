"use client";

import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { Reveal } from "@/components";
import { GITHUB_USER } from "@/data/github";

const CHECKS = [
  "10+ years shipping production web systems for AU / US / PH teams",
  "Backend-heavy: Laravel APIs, PostgreSQL data modelling, cloud infra",
  "AI-native delivery: Claude Code, Cursor & Copilot under human review",
];

const BADGES = [
  { label: "hireable", value: "true", valueColor: "bg-gh-greendim" },
  { label: "location", value: "PH", valueColor: "bg-gh-blue" },
  { label: "since", value: "2016", valueColor: "bg-gh-purple" },
];

function CodeLine({ children }: { children: React.ReactNode }) {
  return <div className="whitespace-pre-wrap">{children}</div>;
}

function About() {
  return (
    <section id="about" className="border-t border-gh-border px-8 py-20">
      <div className="container mx-auto">
        {/* file header */}
        <Reveal>
          <div className="mb-10 flex items-center gap-3 font-mono text-sm text-gh-muted">
            <span className="rounded border border-gh-border bg-gh-surface px-3 py-1.5">
              {GITHUB_USER} / <span className="text-gh-text">README.md</span>
            </span>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* left: about copy */}
          <div>
            <Reveal>
              <p className="font-mono text-xs tracking-[0.2em] text-gh-green">
                README · PROFILE
              </p>
              <h2 className="mt-2 text-3xl font-bold">About Me</h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-5 leading-relaxed text-gh-muted">
                Senior full-stack engineer and AI-native technical leader. I
                spend most of my time designing Laravel APIs, modelling
                PostgreSQL schemas, and keeping cloud infrastructure boring —
                in the best possible way. I care about clean architecture,
                honest tests, and docs people actually read.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <blockquote className="mt-6 border-l-2 border-gh-green pl-4 italic text-gh-muted">
                &ldquo;Ship code that outlives the sprint — boring technology,
                interesting problems.&rdquo;
              </blockquote>
            </Reveal>
            <Reveal delay={220}>
              <ul className="mt-8 space-y-4">
                {CHECKS.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-gh-green" />
                    <span className="text-gh-text">{c}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={280}>
              <div className="mt-8 flex flex-wrap gap-2">
                {BADGES.map((b) => (
                  <div
                    key={b.label}
                    className="flex overflow-hidden rounded-md border border-gh-border font-mono text-xs"
                  >
                    <span className="bg-gh-surface2 px-2.5 py-1.5 text-gh-muted">
                      {b.label}
                    </span>
                    <span className={`px-2.5 py-1.5 text-white ${b.valueColor}`}>
                      {b.value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* right: code block */}
          <Reveal delay={150}>
            <div className="overflow-hidden rounded-lg border border-gh-border bg-gh-surface shadow-xl">
              <div className="flex items-center gap-2 border-b border-gh-border bg-gh-surface2 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
                <span className="ml-3 font-mono text-xs text-gh-muted">
                  renier.ts
                </span>
              </div>
              <div className="p-5 font-mono text-sm leading-8">
                <CodeLine>
                  <span className="text-gh-purple">const</span>{" "}
                  <span className="text-gh-blue">renier</span>{" "}
                  <span className="text-gh-muted">= {"{"}</span>
                </CodeLine>
                <CodeLine>
                  {"  "}
                  <span className="text-gh-blue">role</span>
                  <span className="text-gh-muted">:</span>{" "}
                  <span className="text-gh-orange">
                    &quot;Senior AI Solutions Architect&quot;
                  </span>
                  <span className="text-gh-muted">,</span>
                </CodeLine>
                <CodeLine>
                  {"  "}
                  <span className="text-gh-blue">location</span>
                  <span className="text-gh-muted">:</span>{" "}
                  <span className="text-gh-orange">&quot;Cavite, PH&quot;</span>
                  <span className="text-gh-muted">,</span>
                </CodeLine>
                <CodeLine>
                  {"  "}
                  <span className="text-gh-blue">backend</span>
                  <span className="text-gh-muted">:</span>{" "}
                  <span className="text-gh-muted">[</span>
                  <span className="text-gh-orange">&quot;Laravel&quot;</span>
                  <span className="text-gh-muted">,</span>{" "}
                  <span className="text-gh-orange">&quot;PHP 8&quot;</span>
                  <span className="text-gh-muted">,</span>{" "}
                  <span className="text-gh-orange">&quot;Python&quot;</span>
                  <span className="text-gh-muted">],</span>
                </CodeLine>
                <CodeLine>
                  {"  "}
                  <span className="text-gh-blue">frontend</span>
                  <span className="text-gh-muted">:</span>{" "}
                  <span className="text-gh-muted">[</span>
                  <span className="text-gh-orange">&quot;React&quot;</span>
                  <span className="text-gh-muted">,</span>{" "}
                  <span className="text-gh-orange">&quot;Angular&quot;</span>
                  <span className="text-gh-muted">,</span>{" "}
                  <span className="text-gh-orange">&quot;Vue&quot;</span>
                  <span className="text-gh-muted">,</span>{" "}
                  <span className="text-gh-orange">&quot;Next.js&quot;</span>
                  <span className="text-gh-muted">],</span>
                </CodeLine>
                <CodeLine>
                  {"  "}
                  <span className="text-gh-blue">data</span>
                  <span className="text-gh-muted">:</span>{" "}
                  <span className="text-gh-muted">[</span>
                  <span className="text-gh-orange">&quot;PostgreSQL&quot;</span>
                  <span className="text-gh-muted">,</span>{" "}
                  <span className="text-gh-orange">&quot;Redis&quot;</span>
                  <span className="text-gh-muted">,</span>{" "}
                  <span className="text-gh-orange">&quot;Docker&quot;</span>
                  <span className="text-gh-muted">],</span>
                </CodeLine>
                <CodeLine>
                  {"  "}
                  <span className="text-gh-blue">hireable</span>
                  <span className="text-gh-muted">:</span>{" "}
                  <span className="text-gh-purple">true</span>
                  <span className="text-gh-muted">,</span>
                </CodeLine>
                <CodeLine>
                  <span className="text-gh-muted">{"}"};</span>
                </CodeLine>
                <CodeLine>&nbsp;</CodeLine>
                <CodeLine>
                  <span className="text-gh-green">
                    {"// compiled with 0 errors, 0 warnings"}
                  </span>
                </CodeLine>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
