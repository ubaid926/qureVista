import { antonio } from "@/app/fonts";
import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import clientMeetingImage from "@/assets/graphic-design-agency-client-meeting.webp";
import { phoneHref, phoneNumber } from "../contact/contactDetails";

export default function About() {
  const id = useId();

  return (
    <section
      id="about"
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 bg-white pb-5 pt-14 text-black sm:pb-6 sm:pt-16 lg:pb-7 lg:pt-24"
    >
      <div className="mx-auto grid max-w-[1164px] items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,42%)] lg:gap-12 xl:gap-16">
        <div>
          <p
            className={`${antonio.className} mb-2 flex items-center gap-2.5 text-base font-bold uppercase leading-none tracking-[0.04em] text-black`}
          >
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-[#4f8ef7]"
            />
            About Us
          </p>
          <h2
            id={`${id}-title`}
          className={`${antonio.className} text-[clamp(2rem,7vw,4.5rem)] font-bold uppercase leading-[1.06] tracking-[-0.035em] lg:text-[clamp(3rem,5vw,4.5rem)]`}
          >
            <span className="block text-[#4f8ef7]">Crafting Brands</span>
            <span className="block">With Purpose</span>
          </h2>

          <div className="mt-4 max-w-[520px] space-y-2 text-base leading-[1.4] text-neutral-600">
            <p>
              Qure Vista is a graphic design agency obsessed with turning ideas into
              iconic visuals. From logo design and brand identity to packaging, social
              media graphics and print, every detail we create is built to make your
              business unmistakable, online and in the real world.
            </p>
            <p>
              Our creative team works closely with startups and growing businesses
              across the UK and beyond. We combine strategy, creativity and clean
              design to deliver branding that attracts customers and builds trust.
            </p>
          </div>

          <div
          className={`${antonio.className} mt-4 flex flex-col items-start gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center sm:gap-4`}
          >
            <Link
              href="/services"
              className="inline-flex min-h-14 min-w-[151px] items-center justify-center rounded-full bg-[#4f8ef7] px-7 font-bold uppercase text-black transition-colors hover:bg-[#6da2fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]"
            >
              Our Services
            </Link>

            <a
              href={phoneHref}
              className="group inline-flex items-center gap-3 text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-neutral-100 transition-colors group-hover:bg-blue-100">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5"
                >
                  <path d="M5 3h4l2 5-2.5 1.5a13 13 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2C10.16 21 3 13.84 3 5a2 2 0 0 1 2-2Z" />
                </svg>
              </span>
              {phoneNumber}
            </a>
          </div>
        </div>

        <div className="relative aspect-[451/420] w-full max-w-[451px] overflow-hidden rounded-xl sm:justify-self-center lg:justify-self-end">
          <Image
            src={clientMeetingImage}
            alt="Two people shaking hands across a design studio desk"
            fill
            sizes="(max-width: 482px) calc(100vw - 32px), 451px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
