"use client";

import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { antonio } from "@/app/fonts";

// Optional same-origin subscription endpoint. Only an explicit confirmation counts.
const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_PATH;

export default function Newsletter() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function subscribe(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = form.elements.namedItem("email") as HTMLInputElement;
    if (!input.validity.valid || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value)) {
      input.focus();
      setMessage("Enter a valid email address.");
      return;
    }
    if (!endpoint || new URL(endpoint, location.origin).origin !== location.origin) {
      setMessage("Subscriptions are unavailable. Your email has not been submitted.");
      return;
    }
    setPending(true);
    setMessage("Subscribing…");
    try {
      const response = await fetch(endpoint, {
        method: "POST", redirect: "error", signal: AbortSignal.timeout(15000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: input.value }),
      });
      if (!response.ok || (await response.json()).subscribed !== true) throw new Error();
      form.reset();
      setMessage("Thanks for subscribing!");
    } catch {
      setMessage("We couldn’t confirm your subscription. Please try again later.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section aria-labelledby="newsletter-title" className="mt-12 grid items-center gap-6 border-t border-white/15 py-9 md:grid-cols-2 md:gap-12">
      <div>
        <h3 id="newsletter-title" className={`${antonio.className} mb-3 text-2xl font-bold uppercase text-white`}>Get Design Tips</h3>
        <p className="max-w-md leading-7">Get branding and design tips straight to your inbox. No spam, unsubscribe anytime.</p>
      </div>
      <form method="post" noValidate onSubmit={subscribe} className="w-full max-w-xl">
        <div className="relative">
          <label htmlFor="newsletter-email" className="sr-only">Newsletter email address</label>
          <input id="newsletter-email" name="email" type="email" required autoComplete="email" readOnly={pending}
            placeholder="Enter your email address" aria-describedby="newsletter-status"
            onChange={() => setMessage("")}
            className="h-[60px] w-full rounded-full border border-white/25 bg-transparent pl-5 pr-16 text-sm text-white placeholder:text-white/75 focus:border-[#4f8ef7] focus:outline-none sm:text-base" />
          <button type="submit" disabled={pending} aria-label="Subscribe to newsletter"
            className="absolute right-1 top-1/2 grid size-[50px] -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-[#171717] text-xl text-white transition-colors hover:bg-[#4f8ef7] hover:text-black disabled:cursor-wait">
            <span aria-hidden="true">{pending ? "…" : "↗"}</span>
          </button>
        </div>
        <p className="mt-3 text-sm">By subscribing, you agree to our <Link className="underline hover:text-[#4f8ef7]" href="/privacy-policy">Privacy Policy</Link>.</p>
        <p id="newsletter-status" role="status" className="text-sm text-[#a4c3ff] empty:hidden mt-2">{message}</p>
      </form>
    </section>
  );
}
