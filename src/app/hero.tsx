"use client";

import Image from "next/image";
import { Reveal, ParallaxScene } from "@/components";
import { PROFILE, STATS, GITHUB_URL } from "@/data/github";

function Hero() {
  return (
    <header id="overview" className="relative overflow-hidden px-8">
      {/* ambient glow, top right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[560px] rounded-full bg-gh-green/10 blur-3xl"
      />
      {/* layered scroll + pointer parallax backdrop */}
      <ParallaxScene />
      <div className="container relative mx-auto grid min-h-[85vh] grid-cols-1 items-center gap-12 py-20 lg:grid-cols-2">
        {/* left: intro */}
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-gh-green/60 bg-gh-green/10 px-4 py-1.5">
              <span className="animate-pulse-dot h-2 w-2 rounded-full bg-gh-green" />
              <span className="font-mono text-xs tracking-wider text-gh-green">
                OPEN TO WORK
              </span>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
              {PROFILE.name.split(" ")[0]}{" "}
              <span className="text-gh-green">
                {PROFILE.name.split(" ").slice(1).join(" ")}
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-3 font-mono text-lg text-gh-green">
              {PROFILE.tagline}
            </p>
          </Reveal>
          <Reveal delay={280}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-gh-muted md:text-lg">
              AI-native full-stack technical leader with 10+ years designing,
              building, and scaling SaaS-grade applications for teams across
              Australia, the US, and the Philippines — Laravel/PHP APIs, React
              and Angular frontends, and PostgreSQL/MySQL data modelling.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PROFILE.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-gh-green/60 bg-gh-greendim px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-gh-green"
              >
                Download CV
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="rounded-md border border-gh-border bg-gh-surface px-5 py-3 text-sm font-semibold text-gh-text transition-colors hover:border-gh-muted hover:bg-gh-surface2"
              >
                Hire Me
              </a>
            </div>
          </Reveal>
        </div>

        {/* right: profile card */}
        <Reveal delay={200} className="lg:justify-self-end">
          <div className="w-full max-w-sm rounded-xl border border-gh-border bg-gh-surface p-6 shadow-2xl">
            <div className="flex items-center gap-4">
              <Image
                src={PROFILE.avatar}
                alt={`${PROFILE.name} GitHub avatar`}
                width={72}
                height={72}
                className="h-18 w-18 rounded-full border border-gh-border"
              />
              <div>
                <p className="font-bold text-gh-text">{PROFILE.name}</p>
                <p className="font-mono text-sm text-gh-muted">
                  @{PROFILE.handle}
                </p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {STATS.map((s) => {
                const inner = (
                  <>
                    <p className="font-mono text-lg font-bold text-gh-text">
                      {s.value}
                    </p>
                    <p className="text-xs text-gh-muted">{s.label}</p>
                  </>
                );
                return s.href ? (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-gh-border bg-gh-bg p-3 text-center transition-colors hover:border-gh-muted"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={s.label}
                    className="rounded-md border border-gh-border bg-gh-bg p-3 text-center"
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-md border border-gh-border bg-gh-bg px-4 py-2.5 font-mono text-sm text-gh-blue transition-colors hover:border-gh-blue/60"
            >
              github.com/{PROFILE.handle}
            </a>
          </div>
        </Reveal>
      </div>

      {/* commit strip */}
      <div className="container relative mx-auto pb-8">
        <p className="font-mono text-xs text-gh-muted">
          <span className="text-gh-green">main</span> · a1b2c3d · Last commit
          Dec 2026 · MIT License ·{" "}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gh-blue hover:underline"
          >
            renitreni.github.io
          </a>
        </p>
      </div>
    </header>
  );
}

export default Hero;
