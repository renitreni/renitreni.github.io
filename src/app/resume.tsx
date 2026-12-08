"use client";

import { Typography, Button } from "@material-tailwind/react";
import {
  BriefcaseIcon,
  AcademicCapIcon,
  CheckBadgeIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/solid";
import { ResumeItem } from "@/components";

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
    <section id="resume" className="px-8 py-24">
      <div className="container mx-auto grid w-full grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <div className="col-span-1">
          <Typography placeholder={''} variant="h2" color="blue-gray">
            My Resume
          </Typography>
          <Typography placeholder={''} className="mb-4 mt-3 w-9/12 font-normal !text-gray-500">
            Senior full-stack engineer and AI-native technical leader with {(new Date().getUTCFullYear()) - 2015}+ years of
            experience designing, building, and scaling SaaS-grade applications
            for teams across Australia, the US, and the Philippines.
          </Typography>
          <a href="/Renier_Trenuela_CV.pdf" target="_blank" rel="noopener noreferrer">
            <Button placeholder={''}
              variant="text"
              color="gray"
              className="flex items-center gap-2"
            >
              download full cv
              <ArrowRightIcon
                strokeWidth={3}
                className="h-3.5 w-3.5 text-gray-900"
              />
            </Button>
          </a>
        </div>
        <div className="col-span-1 grid gap-y-6 lg:ml-auto pr-0 lg:pr-12 xl:pr-32">
          {RESUME_ITEMS.map((props, idx) => (
            <ResumeItem key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Resume;
