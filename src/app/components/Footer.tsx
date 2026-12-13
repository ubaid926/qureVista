"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { antonio } from "@/app/fonts";
import footerBanner from "@/assets/footerBannerWide.png";
import { phoneHref, phoneNumber } from "../contact/contactDetails";
import BrandMark from "./BrandMark";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/qurevista",
    icon: (
      <path fill="currentColor" d="M14 22v-9h3l.5-3H14V8c0-1 .3-2 2-2h2V3.3c-.4-.1-1.5-.3-2.8-.3C12.4 3 11 4.7 11 7.8V10H8v3h3v9z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/qurevista/",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </g>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/qurevista",
    icon: (
      <path fill="currentColor" d="M6.5 8.5a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5zM5 10h3v9H5zm5 0h3v1.2c.5-.8 1.4-1.4 2.8-1.4 2.4 0 3.2 1.5 3.2 3.8V19h-3v-4.8c0-1.2-.2-2-1.4-2-1.3 0-1.6 1-1.6 2V19h-3z" />
    ),
  },
];

function SocialLinks({ className }: { className: string }) {
  return socialLinks.map(({ label, href, icon }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={className}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
        {icon}
      </svg>
    </a>
  ));
}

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
        className="relative isolate grid min-h-[360px] place-items-center overflow-hidden bg-neutral-950 px-5 py-20 md:min-h-[max(400px,32vw)] lg:py-24"
      >
        <Image
          src={footerBanner}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[55%_center]"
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
              <SocialLinks className="transition-colors hover:text-[#4f8ef7]" />
            </div>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-white/30 md:block"
            />

            <a
              href={phoneHref}
              className="whitespace-nowrap transition-colors hover:text-[#4f8ef7]"
            >
              {phoneNumber}
            </a>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-white/30 md:block"
            />

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#4f8ef7]"
            >
              Contact <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Main Footer ── */}
      {/* Main Footer */}
      <div className="relative bg-black pt-6 text-white md:pt-8">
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
                  onDarkBackground
                  className="h-auto w-60 max-w-full"
                  sizes="240px"
                />
              </Link>

              <p className="mt-4 max-w-[365px] text-base leading-7 text-white/65">
                A graphic design studio crafting brand identities, packaging, and
                visual systems built to stand out across print and digital.
              </p>

              <div className="mt-4 flex items-center gap-2">
                <SocialLinks className="grid h-12 w-12 place-items-center rounded-full bg-[#171717] text-white transition-colors hover:text-[#4f8ef7]" />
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
                  // {
                  //   label: "Terms & Conditions",
                  //   href: "/terms-and-conditions",
                  // },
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
      </div>
    </footer>
  );
}
