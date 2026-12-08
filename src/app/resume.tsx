"use client";

import {
  BriefcaseIcon,
  AcademicCapIcon,
  CheckBadgeIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/solid";
import { Reveal } from "@/components";

const RESUME_ITEMS = [
  {
    icon: BriefcaseIcon,
    children:
      "Senior Developer — AI-Accelerated Delivery at 30KFT (Australia, remote): shipping Laravel 11 + Angular features 2–3× faster with Claude Code and Cursor under rigorous human-in-the-loop review.",
  },
  {
    icon: BriefcaseIcon,
    children:
      "Previously: Senior PHP Developer at 30KFT, Laravel Backend Developer at CreateApe Inc. (US), Senior Software Engineer at Object Bright Inc., and Software Engineer at Medilink Healthcare.",
  },
  {
    icon: CheckBadgeIcon,
    children:
      "Certified in Quality-Focused R&D Through Effective Code Reviews and Cursor AI — AI-Assisted Development (Arcadea Group, 2025).",
  },
  {
    icon: AcademicCapIcon,
    children:
      "Bachelor of Science in Information Technology — De La Salle University, Dasmariñas City, Philippines.",
  },
];

export function Resume() {
  return (
    <section id="resume" className="border-t border-gh-border px-8 py-20">
      <div className="container mx-auto grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="font-mono text-xs tracking-[0.2em] text-gh-green">
              HISTORY
            </p>
            <h2 className="mt-2 text-3xl font-bold">My Resume</h2>
            <p className="mt-4 max-w-md text-gh-muted">
              Senior full-stack engineer and AI-native technical leader with{" "}
              {new Date().getUTCFullYear() - 2015}+ years of experience
              designing, building, and scaling SaaS-grade applications for
              teams across Australia, the US, and the Philippines.
            </p>
            <a
              href="/Renier_Trenuela_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gh-blue transition-colors hover:text-gh-text"
            >
              download full cv
              <ArrowRightIcon strokeWidth={3} className="h-3.5 w-3.5" />
            </a>
          </Reveal>
        </div>
        <div className="grid gap-y-6">
          {RESUME_ITEMS.map((item, idx) => (
            <Reveal key={idx} delay={idx * 80}>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-gh-border bg-gh-surface2 text-gh-text">
                  <item.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <p className="text-gh-muted">{item.children}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Resume;
