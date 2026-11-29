"use client";

import Image from "next/image";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="contact" className="w-full text-white">
      {/* ── Top CTA Banner ── */}
      <div className="relative w-full overflow-hidden py-24 lg:py-28">
        {/* Background photo */}
        <div
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=1800&q=80')",
          }}
          aria-hidden="true"
        />

        {/* Deep navy overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(8, 20, 55, 0.86)" }}
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 text-center">
          <p className="flex items-center justify-center gap-2 mb-4">
            <span className="block w-2 h-2 rounded-full bg-[#4f8ef7]" />
            <span className="text-[#4f8ef7] text-xs font-semibold tracking-[0.3em] uppercase">
              Let&apos;s Talk
            </span>
          </p>

          <h2
            className="font-black uppercase leading-tight tracking-tight text-white mb-7"
            style={{ fontSize: "clamp(2.25rem, 5.5vw, 4rem)" }}
          >
            Have a Project in Mind?
          </h2>

          {/* Socials + contact inline row */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm text-white/85">
            {/* Social icons */}
            <div className="flex items-center gap-3.5">
              {/* Instagram */}
              <a
                href="#contact"
                aria-label="Instagram"
                className="text-white/80 hover:text-[#4f8ef7] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              {/* X */}
              <a
                href="#contact"
                aria-label="X"
                className="text-white/80 hover:text-[#4f8ef7] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* Behance */}
              <a
                href="#contact"
                aria-label="Behance"
                className="text-white/80 hover:text-[#4f8ef7] transition-colors font-black text-xs tracking-tight"
              >
                Bē
              </a>
              {/* Phone / WhatsApp */}
              <a
                href="tel:+12345678910"
                aria-label="Phone"
                className="text-white/80 hover:text-[#4f8ef7] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.37 2 2 0 0 1 3.6 1.17h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 5.37 5.37l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            </div>

            <span className="hidden sm:inline text-white/25">|</span>

            <a
              href="mailto:info@qurevista.com"
              className="hover:text-[#4f8ef7] transition-colors"
            >
              info@qurevista.com
            </a>

            <span className="hidden sm:inline text-white/25">|</span>

            <a
              href="tel:+12345678910"
              className="hover:text-[#4f8ef7] transition-colors"
            >
              +(1) 234 567 8910
            </a>

            <span className="hidden sm:inline text-white/25">|</span>

            <a
              href="mailto:info@qurevista.com"
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#4f8ef7] transition-colors"
            >
              Contact
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 -rotate-45">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div className="bg-[#050d24]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {/* Column 1: Brand */}
            <div>
              <a href="#home" className="inline-flex items-center gap-3 mb-5">
                <span className="relative w-10 h-10 shrink-0 overflow-hidden rounded bg-white">
                  <Image
                    src="/qureVistaLogo.jpeg"
                    alt="Qure Vista Logo"
                    fill
                    sizes="40px"
                    className="scale-[1.4] object-contain"
                  />
                </span>
                <span className="text-xl font-black uppercase tracking-tight text-white">
                  Qure <span className="text-[#4f8ef7]">Vista</span>
                </span>
              </a>

              <p className="text-white/55 text-sm leading-relaxed max-w-xs mb-6">
                A graphic design studio crafting brand identities, packaging, and
                visual systems built to stand out across print and digital.
              </p>

              {/* Circular social icons */}
              <div className="flex items-center gap-3">
                <a
                  href="#contact"
                  aria-label="X"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white/75 hover:bg-[#4f8ef7] hover:border-[#4f8ef7] hover:text-white transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white/75 hover:bg-[#4f8ef7] hover:border-[#4f8ef7] hover:text-white transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  aria-label="YouTube"
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white/75 hover:bg-[#4f8ef7] hover:border-[#4f8ef7] hover:text-white transition-all duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="text-white font-black uppercase text-base tracking-wider mb-5">
                Quick Links
              </h3>
              <ul className="space-y-3 text-sm text-white/60">
                <li>
                  <a href="#about" className="hover:text-[#4f8ef7] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#4f8ef7] transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-[#4f8ef7] transition-colors">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#4f8ef7] transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Subscribe */}
            <div>
              <h3 className="text-white font-black uppercase text-base tracking-wider mb-5">
                Subscribe
              </h3>
              <p className="text-white/55 text-sm leading-relaxed mb-5">
                Want to be notified about our services? Just sign up and we&apos;ll
                send you a notification by email.
              </p>

              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className="w-full h-12 rounded-full bg-white/[0.04] border border-white/15 pl-5 pr-14 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#4f8ef7] transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1.5 flex items-center justify-center w-9 h-9 rounded-full bg-[#4f8ef7] text-white hover:bg-[#2d6fdf] transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 -rotate-45">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </form>

              {subscribed && (
                <p className="mt-2.5 text-xs text-[#4f8ef7]">
                  Thanks for subscribing! We&apos;ll keep you updated.
                </p>
              )}
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
            <p>
              &copy; {new Date().getFullYear()} Qure Vista. All rights reserved.
            </p>
            <p className="text-white/40">
              Graphic Design Studio
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
