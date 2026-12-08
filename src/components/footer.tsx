import { GITHUB_URL, PROFILE } from "@/data/github";

const LINKS = [
  { name: "GitHub", href: GITHUB_URL },
  { name: "LinkedIn", href: PROFILE.linkedin },
  { name: "Email", href: `mailto:${PROFILE.email}` },
];
const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-gh-border px-8 py-8">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-y-4">
        <p className="font-mono text-xs text-gh-muted">
          &copy; {CURRENT_YEAR} Renier R. Trenuela II · built with Next.js +
          Tailwind
        </p>
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2 font-mono text-xs text-gh-muted">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-gh-green" />
            All systems operational
          </span>
          <ul className="flex gap-6">
            {LINKS.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="text-xs text-gh-muted transition-colors hover:text-gh-text"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
