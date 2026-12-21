"use client";

import { useRef, useState, type SubmitEvent } from "react";
import { submitEnquiry } from "./submitEnquiry";

type ProjectInquiryProps = {
  email: string;
  services: string[];
};

const fieldClass = "block w-full rounded-[9px] border border-[#7186AB] bg-[#15274A] px-4 font-normal text-white scheme-dark transition-[border-color,box-shadow] duration-250 outline-hidden placeholder:text-[#A8B7D3] focus:border-[#5795FF] focus:ring-3 focus:ring-[#5795FF]/25";

export default function ProjectInquiry({ email, services }: ProjectInquiryProps) {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const sending = useRef(false);
  const attempt = useRef<{ id: string; time: number } | null>(null);

  async function send(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    sending.current = true;
    setPending(true);
    setStatus("");

    try {
      attempt.current ??= { id: crypto.randomUUID(), time: Date.now() };
      data.set("submissionId", attempt.current.id);
      data.set("submittedAt", String(attempt.current.time));
      const result = await submitEnquiry(data);
      if (result === "accepted") {
        form.reset();
        attempt.current = null;
        setStatus("Thank you. Your enquiry has been sent.");
      } else if (result === "invalid") {
        attempt.current = null;
        setStatus("Check your name, email address and project details, then try again.");
      } else if (result === "unavailable") {
        setStatus(`The form is unavailable. Please email ${email}.`);
      } else {
        setStatus("We couldn’t confirm your submission. Please try again.");
      }
    } catch {
      setStatus("We couldn’t confirm your submission. Please try again.");
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <form
      method="post"
      onSubmit={send}
      onChange={() => { attempt.current = null; setStatus(""); }}
      aria-busy={pending}
      aria-describedby="enquiry-status"
      className="mt-6 grid gap-4 leading-snug font-semibold sm:text-lg"
    >
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:gap-6">
        <label className="min-w-0">
          Name
          <input name="name" autoComplete="name" placeholder="Enter your full name" required pattern=".*\S.*" readOnly={pending} maxLength={100} className={`${fieldClass} mt-2 h-[54px]`} />
        </label>
        <label className="min-w-0">
          Email
          <input type="email" name="email" autoComplete="email" placeholder="Enter your email address" required pattern=".+@.+\..+" readOnly={pending} maxLength={254} className={`${fieldClass} mt-2 h-[54px]`} />
        </label>
      </div>

      <label className="min-w-0">
        Service <span className="font-normal text-slate-200">(optional)</span>
        <span className="relative mt-2 block">
          <select name="service" disabled={pending} className={`${fieldClass} h-[54px] appearance-none pr-11 has-[option:first-child:checked]:text-[#A8B7D3] [&>option:not(:first-child)]:text-white`}>
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service} value={service}>{service}</option>
            ))}
          </select>
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2">
            <path d="m3 7 7 7 7-7" />
          </svg>
        </span>
      </label>

      <label className="min-w-0">
        Project details
        <textarea
          name="details"
          rows={5}
          required
          readOnly={pending}
          maxLength={1200}
          placeholder="Tell us what you need and when you need it."
          className={`${fieldClass} mt-2 h-[150px] resize-y py-3`}
        />
      </label>

      <div className="mt-3 text-center">
        <button
          type="submit"
          disabled={pending}
          className="group flex h-[62px] w-full cursor-pointer items-center justify-center gap-3 rounded-[10px] bg-[#1761F5] text-lg font-bold transition-colors duration-300 enabled:hover:bg-[#3176ff] focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-wait sm:text-xl xl:text-[22px]"
        >
          {pending ? "Sending…" : "Send Enquiry"}
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-6 transition-transform duration-300 group-enabled:group-hover:translate-x-[3px] group-enabled:group-hover:-translate-y-[3px]">
            <path d="M3 21 20 4M6 4h14v14" />
          </svg>
        </button>
        <p id="enquiry-status" role="status" className="mt-4 text-sm font-normal text-slate-200 sm:text-base xl:text-lg">
          {status || "We’ll reply to the email address you provide."}
        </p>
      </div>
    </form>
  );
}
