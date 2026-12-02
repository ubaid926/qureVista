"use client";

import type { SubmitEvent } from "react";

type ProjectInquiryProps = {
  email: string;
  services: string[];
};

const fieldClass = "mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-base font-normal text-[#081437] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#326bc6]";

export default function ProjectInquiry({ email, services }: ProjectInquiryProps) {
  function openDraft(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const replyEmail = String(form.get("email") ?? "").trim();
    const service = String(form.get("service") ?? "");
    const details = String(form.get("details") ?? "").trim();
    const subject = service ? `Project inquiry — ${service}` : "Project inquiry";
    const body = `Name: ${name}\r\nEmail: ${replyEmail}\r\n\r\n${details.replace(/\r?\n/g, "\r\n")}`;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
      onSubmit={openDraft}
      aria-describedby="email-draft-note"
      className="mt-6 grid gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="min-w-0 text-sm font-semibold">
          Name
          <input name="name" autoComplete="name" required maxLength={100} className={fieldClass} />
        </label>
        <label className="min-w-0 text-sm font-semibold">
          Email
          <input type="email" name="email" autoComplete="email" required maxLength={254} className={fieldClass} />
        </label>
      </div>

      <label className="min-w-0 text-sm font-semibold">
        Service <span className="font-normal text-slate-600">(optional)</span>
        <select name="service" className={fieldClass}>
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
          maxLength={1200}
          placeholder="Tell us what you need and when you need it."
          className={`${fieldClass} resize-y`}
        />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="submit"
          className="min-h-12 cursor-pointer rounded-full bg-[#4f8ef7] px-6 text-center text-sm font-bold text-[#081437] transition-colors hover:bg-[#8bb3ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#326bc6]"
        >
          Open Email Draft
        </button>
        <p id="email-draft-note" className="text-sm leading-relaxed text-slate-600">
          Review and send the draft in your email app.
        </p>
      </div>
    </form>
  );
}
