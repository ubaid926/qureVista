import Image from "next/image";
import { antonio } from "@/app/fonts";
import footerBanner from "@/assets/footerBannerWide.webp";
import { companyName, email, phoneHref, phoneNumber } from "../contact/contactDetails";
import SocialLinks from "./SocialLinks";

// Enable only after the studio confirms the turnaround.
const quoteWithin24Hours = process.env.QUOTE_WITHIN_24_HOURS === "true";

export default function ContactBanner() {
  return (
    <section
      id="contact"
      aria-labelledby="footer-cta-title"
      className="relative isolate grid min-h-[360px] scroll-mt-20 place-items-center overflow-hidden bg-neutral-950 px-5 py-14 text-center text-white sm:py-20 md:min-h-[max(400px,32vw)] lg:py-24"
    >
      <Image
        src={footerBanner}
        alt="Design team discussing a client project in a modern UK office"
        fill
        sizes="(max-width: 1920px) 1920px, 100vw"
        className="object-cover object-[55%_center]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/70" />

      <div className="relative w-full max-w-6xl">
        <p
          className={`${antonio.className} mb-4 flex items-center justify-center gap-2 text-base font-semibold uppercase tracking-wide text-[#4f8ef7]`}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
          Let&apos;s Talk
        </p>
        <h2
          id="footer-cta-title"
          className={`${antonio.className} mb-5 text-balance text-[clamp(2.25rem,5.45vw,4.5rem)] font-bold uppercase leading-[1.12] tracking-tight`}
        >
          Have a Project in Mind? Let&apos;s Design Your Brand.
        </h2>
        <p className="mx-auto max-w-2xl text-pretty text-base leading-relaxed text-white/90 sm:text-lg">
          Tell us about your logo, branding, packaging or social media design project.
          Get a free, no-obligation quote from the {companyName} team{quoteWithin24Hours ? " within 24 hours" : ""}.
        </p>
        <a
          href="/contact/"
          className={`${antonio.className} mt-6 inline-flex min-h-14 items-center justify-center rounded-full bg-[#4f8ef7] px-7 font-bold uppercase text-[#081437] transition-colors hover:bg-[#8bb3ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]`}
        >
          Get a Free Quote
        </a>
        <div className="mt-6 flex flex-col items-center justify-center gap-x-4 text-base sm:flex-row sm:flex-wrap md:text-lg">
          <div className="flex items-center">
            <SocialLinks className="grid size-11 place-items-center transition-colors hover:text-[#4f8ef7]" />
          </div>
          <span aria-hidden="true" className="hidden h-4 w-px bg-white/30 md:block" />
          <a href={phoneHref} className="inline-flex min-h-11 items-center whitespace-nowrap transition-colors hover:text-[#4f8ef7]">
            {phoneNumber}
          </a>
          <span aria-hidden="true" className="hidden h-4 w-px bg-white/30 md:block" />
          <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center transition-colors hover:text-[#4f8ef7]">
            {email}
          </a>
          <span aria-hidden="true" className="hidden h-4 w-px bg-white/30 md:block" />
          <a href="/contact/" className="inline-flex min-h-11 items-center gap-2 font-medium transition-colors hover:text-[#4f8ef7]">
            Contact Us <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
