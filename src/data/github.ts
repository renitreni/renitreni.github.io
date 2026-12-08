// Live GitHub data — STATS/LANGUAGES/REPOS/ACTIVITY below are derived from
// github.generated.ts, regenerated at build time by scripts/fetch-github.mjs.
import { GENERATED } from "./github.generated";

export const GITHUB_USER = "renitreni";
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;
export const REPOS_URL = `${GITHUB_URL}?tab=repositories`;

export const PROFILE = {
  name: "Renier Trenuela",
  handle: GITHUB_USER,
  role: "Senior AI Solutions Architect",
  tagline: "> engineer & full-stack technical leader",
  location: "Dasmariñas, Cavite, Philippines",
  email: "renier.trenuela@gmail.com",
  avatar: "/image/gh-avatar.jpg",
  linkedin: "https://www.linkedin.com/in/renier-trenuela-ii-33b4b9123/",
  cv: "/Renier_Trenuela_CV.pdf",
};

export const STATS = [
  {
    value: String(GENERATED.publicRepos),
    label: "public repositories",
    href: REPOS_URL,
  },
  {
    value: String(GENERATED.followers),
    label: "followers",
    href: `${GITHUB_URL}?tab=followers`,
  },
  { value: GENERATED.yearsShipping, label: "years shipping software" },
];

export const LANGUAGES = GENERATED.languages;

export const PROFICIENCY = [
  { name: "Laravel & PHP 8", pct: 95, color: "#4F5D95" },
  { name: "React & Next.js", pct: 88, color: "#61dafb" },
  { name: "PostgreSQL & MySQL", pct: 90, color: "#336791" },
  { name: "Docker & GitHub Actions", pct: 85, color: "#1d63ed" },
  { name: "AI-assisted delivery", pct: 96, color: "#3fb950" },
];

export const TOOLBOX = [
  "Laravel",
  "React",
  "Angular",
  "Vue.js",
  "Next.js",
  "PostgreSQL",
  "Redis",
  "Docker",
  "AWS S3",
  "GitHub Actions",
  "Claude Code",
  "Cursor",
];

export const REPOS = GENERATED.repos;

// Real recent public push events (api.github.com/users/renitreni/events/public)
export const ACTIVITY = GENERATED.activity;

export const ACTIVITY_STATS = [
  { value: String(GENERATED.publicRepos), label: "public repos" },
  { value: String(GENERATED.pushesThisWeek), label: "pushes this week" },
  { value: GENERATED.memberSince, label: "member since" },
];
