import { Typography } from "@material-tailwind/react";

const LINKS = [
  { name: "GitHub", href: "https://github.com/renitreni" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/renier-trenuela-ii-33b4b9123/" },
  { name: "Email", href: "mailto:renier.trenuela@gmail.com" },
];
const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-10 px-8 pt-20">
      <div className="container mx-auto">
        <div className="mt-16 flex flex-wrap items-center justify-center gap-y-4 border-t border-gray-200 py-6 md:justify-between">
          <Typography placeholder={''} className="text-center font-normal !text-gray-700">
            &copy; {CURRENT_YEAR} Renier R. Trenuela II — Senior AI Solutions Architect
          </Typography>
          <ul className="flex gap-8 items-center">
            {LINKS.map((link) => (
              <li key={link.name}>
                <Typography placeholder={''}
                  as="a"
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  variant="small"
                  className="font-normal text-gray-700 hover:text-gray-900 transition-colors"
                >
                  {link.name}
                </Typography>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
