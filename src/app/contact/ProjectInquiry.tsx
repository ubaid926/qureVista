"use client";

import { useRef, useState, type SubmitEvent } from "react";
import { submitEnquiry } from "./submitEnquiry";

type ProjectInquiryProps = {
  email: string;
  services: string[];
};

const fieldClass = "mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-base font-normal text-[#081437] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#326bc6]";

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
      className="mt-6 grid gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="min-w-0 text-sm font-semibold">
          Name
          <input name="name" autoComplete="name" required pattern=".*\S.*" readOnly={pending} maxLength={100} className={fieldClass} />
        </label>
        <label className="min-w-0 text-sm font-semibold">
          Email
          <input type="email" name="email" autoComplete="email" required pattern=".+@.+\..+" readOnly={pending} maxLength={254} className={fieldClass} />
        </label>
      </div>

      <label className="min-w-0 text-sm font-semibold">
        Service <span className="font-normal text-slate-600">(optional)</span>
        <select name="service" disabled={pending} className={fieldClass}>
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service} value={service}>{service}</option>
          ))}
        </select>
      </label>

      <label className="min-w-0 text-sm font-semibold">
        Project details
        <textarea
          name="details"
          rows={5}
          required
          readOnly={pending}
          maxLength={1200}
          placeholder="Tell us what you need and when you need it."
          className={`${fieldClass} resize-y`}
        />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="min-h-12 cursor-pointer rounded-full bg-[#4f8ef7] px-6 text-center text-sm font-bold text-[#081437] transition-colors hover:bg-[#8bb3ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#326bc6]"
        >
          {pending ? "Sending…" : "Send Enquiry"}
        </button>
        <p id="enquiry-status" role="status" className="text-sm leading-relaxed text-slate-600">
          {status || "We’ll reply to the email address you provide."}
        </p>
      </div>
    </form>
  );
}
