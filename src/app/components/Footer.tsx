"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BrandMark from "./BrandMark";

import { Antonio } from "next/font/google";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="contact" className="w-full scroll-mt-20 text-white">
      {/* ── Top CTA Banner ── */}
      {/* Top CTA Banner */}
      <section
        aria-labelledby="footer-cta-title"
        className="relative isolate grid min-h-[360px] place-items-center overflow-hidden bg-neutral-950 px-5 py-20 md:min-h-[400px] lg:py-24"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=1800&q=80')",
          }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/70" />

        <div className="relative w-full max-w-6xl text-center text-white">
          <p
            className={`${antonio.className} mb-4 flex items-center justify-center gap-2 text-base font-semibold uppercase tracking-wide text-[#4f8ef7]`}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-current"
            />
            Let's Talk
          </p>

          <h2
            id="footer-cta-title"
            className={`${antonio.className} mb-5 text-[clamp(2.25rem,5.45vw,4.5rem)] font-bold uppercase leading-[1.12] tracking-tight`}
          >
            Have a Project in Mind?
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 text-base sm:text-lg">
            <div className="flex items-center gap-4">
              <a
                href="#contact"
                aria-label="Instagram"
                className="transition-colors hover:text-[#4f8ef7]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>

              <a
                href="#contact"
                aria-label="X"
                className="transition-colors hover:text-[#4f8ef7]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href="#contact"
                aria-label="Behance"
                className="text-sm font-bold transition-colors hover:text-[#4f8ef7]"
              >
                Bē
              </a>

              <a
                href="tel:+12345678910"
                aria-label="Call Qure Vista"
                className="transition-colors hover:text-[#4f8ef7]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.37 2 2 0 0 1 3.6 1.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 5.37 5.37l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            </div>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-white/30 md:block"
            />

            <a
              href="mailto:info@qurevista.com"
              className="transition-colors hover:text-[#4f8ef7]"
            >
              info@qurevista.com
            </a>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-white/30 md:block"
            />

            <a
              href="tel:+12345678910"
              className="whitespace-nowrap transition-colors hover:text-[#4f8ef7]"
            >
              +1 (234) 567-8910
            </a>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-white/30 md:block"
            />

            <a
              href="mailto:info@qurevista.com"
              className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#4f8ef7]"
            >
              Contact <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Main Footer ── */}
      {/* Main Footer */}
      <div className="relative bg-black text-white">
        <div className="mx-auto max-w-[1164px] px-6 pt-16 md:pt-24">
          <div className="grid gap-10 md:grid-cols-[5fr_3fr_4fr] md:gap-8">
            {/* Brand and social links */}
            <div>
              <Link
                href="/"
                aria-label="Qure Vista home"
                className="inline-block max-w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]"
              >
                <BrandMark
                  lightTagline
                  className="h-auto w-60 max-w-full drop-shadow-[0_0_1.5px_white]"
                  sizes="240px"
                />
              </Link>

              <p className="mt-4 max-w-[365px] text-base leading-7 text-white/65">
                A graphic design studio crafting brand identities, packaging, and
                visual systems built to stand out across print and digital.
              </p>

              <div className="mt-4 flex items-center gap-2">
                {[
                  {
                    label: "X",
                    icon: (
                      <path
                        fill="currentColor"
                        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                      />
                    ),
                  },
                  {
                    label: "Instagram",
                    icon: (
                      <g fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle
                          cx="17.5"
                          cy="6.5"
                          r="1"
                          fill="currentColor"
                          stroke="none"
                        />
                      </g>
                    ),
                  },
                  {
                    label: "YouTube",
                    icon: (
                      <>
                        <rect
                          x="1"
                          y="4"
                          width="22"
                          height="16"
                          rx="5"
                          fill="currentColor"
                        />
                        <path d="m10 8 6 4-6 4Z" fill="#171717" />
                      </>
                    ),
                  },
                ].map(({ label, icon }) => (
                  <a
                    key={label}
                    href="#contact"
                    aria-label={label}
                    className="grid h-12 w-12 place-items-center rounded-full bg-[#171717] text-white transition-colors hover:text-[#4f8ef7]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                    >
                      {icon}
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <nav aria-label="Footer quick links">
              <h3
                className={`${antonio.className} mb-5 text-2xl font-bold uppercase text-white`}
              >
                Quick Links
              </h3>

              <ul className="space-y-2.5 text-base text-white/65">
                {[
                  { label: "Contact Us", href: "#contact" },
                  { label: "Privacy Policy", href: "/privacy-policy" },
                  {
                    label: "Terms & Conditions",
                    href: "/terms-and-conditions",
                  },
                ].map(({ label, href }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="transition-colors hover:text-[#4f8ef7]"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Subscribe */}
            <div>
              <h3
                className={`${antonio.className} mb-5 text-2xl font-bold uppercase text-white`}
              >
                Subscribe
              </h3>

              <p className="text-base leading-7 text-white/65">
                Sign up for email updates about our services.
              </p>

              <form onSubmit={handleSubscribe} className="relative mt-4">
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSubscribed(false);
                  }}
                  placeholder="Email Address"
                  aria-label="Email address"
                  className="h-[60px] w-full rounded-full border border-white/15 bg-transparent pl-5 pr-16 text-base text-white placeholder:text-white/85 focus:border-[#4f8ef7] focus:outline-none"
                />

                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1 top-1/2 grid h-[50px] w-[50px] -translate-y-1/2 place-items-center rounded-full bg-[#171717] text-xl text-white transition-colors hover:bg-[#4f8ef7] hover:text-black"
                >
                  <span aria-hidden="true">↗</span>
                </button>
              </form>

              {subscribed && (
                <p role="status" className="mt-3 text-sm text-[#4f8ef7]">
                  Thanks for subscribing!
                </p>
              )}
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-16 border-t border-white/15 py-10 pr-16 text-sm text-white/65">
            © {year ?? ""} Qure Vista. All rights reserved.
          </div>
        </div>

        <button
          type="button"
          aria-label="Back to top"
          onClick={() => {
            const reduceMotion = window.matchMedia(
              "(prefers-reduced-motion: reduce)",
            ).matches;

            window.scrollTo({
              top: 0,
              behavior: reduceMotion ? "instant" : "smooth",
            });
          }}
          className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full border border-[#4f8ef7] text-[#4f8ef7] transition-colors hover:bg-[#4f8ef7] hover:text-black sm:bottom-5 sm:right-8 sm:h-14 sm:w-14"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M12 20V4m-6 6 6-6 6 6" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
