"use client";

import Image from "next/image";
import { Input, Button, Typography } from "@material-tailwind/react";
import Link from "next/link";

const SOCIALS = [
  {
    logo: "github",
    title: "Github",
    href: "https://github.com/renitreni",
    textColor: "text-gray-900",
  },
  {
    logo: "linkedin",
    title: "LinkedIn",
    href: "https://www.linkedin.com/in/renier-trenuela-ii-33b4b9123/",
    textColor: "text-blue-900",
  },
];
function Hero() {
  return (
    <header className="bg-white p-8">
      <div className="container mx-auto grid h-full gap-10 min-h-[60vh] w-full grid-cols-1 items-center lg:grid-cols-2">
        <div className="row-start-2 lg:row-auto">
          <Typography
            variant="h1"
            color="blue-gray"
            className="mb-4 lg:text-5xl !leading-tight text-3xl"
            placeholder={"undefined"}
          >
            Hi, I&apos;m Renier Trenuela <br /> Senior AI Solutions Architect
          </Typography>
          <Typography
            variant="lead"
            className="mb-4 !text-gray-500 md:pr-16 xl:pr-28"
            placeholder={"undefined"}
          >
            AI-native full-stack technical leader with 10+ years designing,
            building, and scaling SaaS-grade applications for teams across
            Australia, the US, and the Philippines — Laravel/PHP APIs, React and
            Angular frontends, and PostgreSQL/MySQL data modelling, shipped
            2–3× faster with disciplined AI-assisted development.
          </Typography>
          <div className="mb-6 flex flex-wrap gap-3">
            <a href="/Renier_Trenuela_CV.pdf" target="_blank" rel="noopener noreferrer">
              <Button placeholder={"undefined"} color="gray" size="md">
                Download CV
              </Button>
            </a>
            <Link href="mailto:renier.trenuela@gmail.com">
              <Button placeholder={"undefined"} variant="outlined" color="gray" size="md">
                Hire Me
              </Button>
            </Link>
          </div>
          <div className="flex">
            {SOCIALS.map((value, key) => (
              <Typography
                key={key}
                variant="small"
                className={"mb-2 font-medium mx-2"}
                placeholder={"undefined"}
              >
                <a className="flex flex-row items-center" href={value.href} target="_blank">
                  <Image
                    key={key}
                    alt={value.logo}
                    width={32}
                    height={32}
                    className={`w-6 ${value.textColor}`}
                    src={`/logos/logo-${value.logo}.svg`}
                  />
                  <span className="ml-2 font-sans font-bold">{value.title}</span>
                </a>
              </Typography>
            ))}
          </div>
        </div>
        <Image
          width={1024}
          height={1024}
          alt="team work"
          src="/image/ins.jpg"
          className="h-[36rem] w-full rounded-xl object-cover"
        />
      </div>
    </header>
  );
}

export default Hero;
