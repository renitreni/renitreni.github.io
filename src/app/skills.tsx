"use client";

import { Typography } from "@material-tailwind/react";
import {
  RectangleGroupIcon,
  SparklesIcon,
  CircleStackIcon,
} from "@heroicons/react/24/solid";
import { SkillCard } from "@/components";

const SKILLS = [
  {
    icon: SparklesIcon,
    title: "AI-Native Engineering",
    children:
      "Daily practitioner of AI-assisted development with Claude Code, Cursor, and GitHub Copilot — defining reusable prompts, agent workflows, and human-in-the-loop review standards that ship production features 2–3× faster without sacrificing correctness or security.",
  },
  {
    icon: RectangleGroupIcon,
    title: "Full-Stack Web Development",
    children:
      "Architect–builder hybrid across Laravel v4–v11, PHP 8, CodeIgniter, and Python on the backend, with React, Angular, Vue.js, and Next.js on the frontend — from solution design through production for SaaS and enterprise clients.",
  },
  {
    icon: CircleStackIcon,
    title: "Data Architecture & DevOps",
    children:
      "Deep relational data modelling with PostgreSQL, MySQL, and Redis — indexing, query optimisation, and multi-tenant design — backed by Docker, CI/CD with GitHub Actions, AWS S3, and event-driven processing with queues and scheduled jobs.",
  },
];

export function Skills() {
  return (
    <section className="px-8">
      <div className="container mx-auto mb-20 text-center">
        <Typography
          placeholder={""}
          color="blue-gray"
          className="mb-2 font-bold uppercase"
        >
          my skills
        </Typography>
        <Typography
          placeholder={""}
          variant="h1"
          color="blue-gray"
          className="mb-4"
        >
          What I do
        </Typography>
        <Typography
          placeholder={""}
          variant="lead"
          className="mx-auto w-full !text-gray-500 lg:w-10/12"
        >
          Senior full-stack engineer and AI-native technical leader with 10+
          years of experience designing, building, and scaling SaaS-grade
          applications. Discover below how I can help you.
        </Typography>
      </div>
      <div className="container mx-auto grid grid-cols-1 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((props, idx) => (
          <SkillCard key={idx} {...props} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
