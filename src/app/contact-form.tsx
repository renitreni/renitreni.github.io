"use client";

import { useState } from "react";
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/solid";
import { Reveal } from "@/components";
import { PROFILE, GITHUB_URL } from "@/data/github";

const INTERESTS = [
  "Full-time role",
  "Contract / Consulting",
  "Project build",
  "Other",
];

const inputClass =
  "w-full rounded-md border border-gh-border bg-gh-bg px-3.5 py-2.5 text-sm text-gh-text placeholder-gh-muted transition-colors focus:border-gh-green focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: bots fill this hidden field; silently drop those submissions
    if (data.get("_honey")) return;

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: `${data.get("first-name")} ${data.get("last-name")}`.trim(),
          email: data.get("email"),
          interest: data.get("type"),
          message: data.get("message"),
          _subject: `Portfolio contact: ${data.get("type")}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json && String(json.success) === "true") {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(
          json?.message || "Unexpected response from the mail service."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error — please try again or email me directly.");
    }
  }

  return (
    <section id="contact" className="border-t border-gh-border px-8 py-20">
      <div className="container mx-auto">
        <Reveal>
          <div className="text-center">
            <p className="font-mono text-xs tracking-[0.2em] text-gh-green">
              GET IN TOUCH
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              Let&apos;s build something{" "}
              <span className="text-gh-green">worth committing.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-gh-muted">
              Open to full-time remote engagements and consulting. Feel free to
              reach out — I usually reply within 24 hours.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 overflow-hidden rounded-xl border border-gh-border lg:grid-cols-7">
            {/* contact info panel */}
            <div className="border-b border-gh-border bg-gh-surface p-8 lg:col-span-3 lg:border-b-0 lg:border-r">
              <h3 className="text-xl font-bold text-gh-text">
                Contact Information
              </h3>
              <p className="mt-2 text-sm text-gh-muted">
                Based in Cavite, Philippines — remote-ready on Australia/NZ
                hours with an async-first workflow.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4">
                  <PhoneIcon className="h-5 w-5 shrink-0 text-gh-green" />
                  <span className="text-sm text-gh-text">
                    +63 906 424 3594
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <EnvelopeIcon className="h-5 w-5 shrink-0 text-gh-green" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm text-gh-blue hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <MapPinIcon className="h-5 w-5 shrink-0 text-gh-green" />
                  <span className="text-sm text-gh-text">
                    Dasmariñas City, Cavite, Philippines
                  </span>
                </div>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gh-border bg-gh-bg text-gh-text transition-colors hover:border-gh-muted"
                  aria-label="GitHub profile"
                >
                  <svg viewBox="0 0 16 16" className="h-5 w-5 fill-current">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.49-.09-.23-.56-.49-.56-.49-.45-.31-.09-.43-.09-.43.5-.04.76.51.76.51.45.77 1.17.55 1.45.42.04-.33.17-.55.31-.68-1.6-.18-3.27-.8-3.27-3.55 0-.79.28-1.42.74-1.93-.07-.18-.32-.91.07-1.9 0 0 .61-.2 2 .74a6.6 6.6 0 0 1 1.82-.25c.62 0 1.24.09 1.83.25 1.38-.94 1.99-.74 1.99-.74.39.99.14 1.72.07 1.9.46.51.74 1.14.74 1.93 0 2.76-1.68 3.37-3.28 3.55.18.15.34.45.34.91 0 .65-.01 1.18-.01 1.34 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                  </svg>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gh-border bg-gh-bg text-gh-blue transition-colors hover:border-gh-blue/60"
                  aria-label="LinkedIn profile"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* form */}
            <div className="p-8 lg:col-span-4">
              {/* Static site: posts to FormSubmit, which forwards each message to PROFILE.email.
                  The mailto action below is only a no-JS fallback; JS prevents default. */}
              <form
                action={`mailto:${PROFILE.email}`}
                method="post"
                encType="text/plain"
                onSubmit={handleSubmit}
              >
                {/* honeypot — hidden from humans, bots fill it */}
                <input
                  type="text"
                  name="_honey"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="first-name"
                      className="mb-1.5 block text-xs text-gh-muted"
                    >
                      First Name
                    </label>
                    <input
                      id="first-name"
                      name="first-name"
                      required
                      placeholder="eg. Lucas"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="last-name"
                      className="mb-1.5 block text-xs text-gh-muted"
                    >
                      Last Name
                    </label>
                    <input
                      id="last-name"
                      name="last-name"
                      required
                      placeholder="eg. Jones"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs text-gh-muted"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="eg. lucas@mail.com"
                    className={inputClass}
                  />
                </div>
                <fieldset className="mt-6">
                  <legend className="text-xs text-gh-muted">
                    What are you interested in?
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                    {INTERESTS.map((label, i) => (
                      <label
                        key={label}
                        className="flex cursor-pointer items-center gap-2 text-sm text-gh-text"
                      >
                        <input
                          type="radio"
                          name="type"
                          value={label}
                          defaultChecked={i === 0}
                          className="h-4 w-4 accent-gh-green"
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="mt-6">
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs text-gh-muted"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className={inputClass}
                  />
                </div>
                <div className="mt-6 flex items-center justify-end gap-4">
                  {status === "sent" && (
                    <p role="status" className="text-sm text-gh-green">
                      Message sent — thanks! I&apos;ll reply within 24 hours.
                    </p>
                  )}
                  {status === "error" && (
                    <p role="alert" className="text-sm text-red-400">
                      {errorMsg}{" "}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-gh-blue hover:underline"
                      >
                        Email me directly
                      </a>
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="rounded-md border border-gh-green/60 bg-gh-greendim px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gh-green disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ContactForm;
