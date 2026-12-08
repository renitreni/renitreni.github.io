"use client";

import React from "react";
import { XMarkIcon, Bars3Icon } from "@heroicons/react/24/solid";
import { GITHUB_USER, REPOS_URL, PROFILE } from "@/data/github";

const NAV_MENU = [
  { name: "Overview", href: "#overview", active: true },
  { name: "Skills", href: "#skills", active: false },
  { name: "Repositories", href: "#repos", active: false },
  { name: "Work", href: "#projects", active: false },
  { name: "Contact", href: "#contact", active: false },
];

function GitHubMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`fill-current ${className}`}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.49-.09-.23-.56-.49-.56-.49-.45-.31-.09-.43-.09-.43.5-.04.76.51.76.51.45.77 1.17.55 1.45.42.04-.33.17-.55.31-.68-1.6-.18-3.27-.8-3.27-3.55 0-.79.28-1.42.74-1.93-.07-.18-.32-.91.07-1.9 0 0 .61-.2 2 .74a6.6 6.6 0 0 1 1.82-.25c.62 0 1.24.09 1.83.25 1.38-.94 1.99-.74 1.99-.74.39.99.14 1.72.07 1.9.46.51.74 1.14.74 1.93 0 2.76-1.68 3.37-3.28 3.55.18.15.34.45.34.91 0 .65-.01 1.18-.01 1.34 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export function Navbar() {
  const [open, setOpen] = React.useState(false);

  // Mobile menu: close before scrolling so the collapsing menu doesn't skew the anchor position
  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => {
      document
        .getElementById(href.slice(1))
        ?.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", href);
    });
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-gh-border bg-gh-surface/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center gap-6 px-8">
        <a
          href="#overview"
          className="flex items-center gap-3 text-gh-text"
          aria-label="Back to top"
        >
          <GitHubMark />
          <span className="font-mono text-base font-bold">{GITHUB_USER}</span>
        </a>

        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_MENU.map((item) => (
            <li key={item.name} className="relative">
              <a
                href={item.href}
                className={`py-5 text-sm transition-colors ${
                  item.active
                    ? "text-gh-text"
                    : "text-gh-muted hover:text-gh-text"
                }`}
              >
                {item.name}
                {item.active && (
                  <span className="absolute -bottom-[13px] left-1/2 h-[3px] w-full -translate-x-1/2 rounded-full bg-gh-orange" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto hidden items-center gap-3 lg:flex">
          <a
            href={REPOS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md border border-gh-border bg-gh-bg px-3 py-1.5 font-mono text-xs text-gh-muted transition-colors hover:border-gh-muted hover:text-gh-text"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 fill-none stroke-current"
              strokeWidth={2}
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            Type / to search
          </a>
          <a
            href={PROFILE.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-gh-green/60 bg-gh-greendim px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-gh-green"
          >
            Download CV
          </a>
        </div>

        <button
          onClick={() => setOpen((cur) => !cur)}
          className="ml-auto rounded-md p-2 text-gh-muted transition-colors hover:bg-gh-surface2 hover:text-gh-text lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? (
            <XMarkIcon strokeWidth={2} className="h-6 w-6" />
          ) : (
            <Bars3Icon strokeWidth={2} className="h-6 w-6" />
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-gh-border px-8 pb-4 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {NAV_MENU.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => handleMobileNavClick(e, item.href)}
                  className="block py-3 text-sm text-gh-muted transition-colors hover:text-gh-text"
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href={PROFILE.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block rounded-md border border-gh-green/60 bg-gh-greendim px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-gh-green"
              >
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
