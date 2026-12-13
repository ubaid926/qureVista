import { antonio } from "@/app/fonts";
import Image from "next/image";
import heroImage from "@/assets/heroImage.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className={`${antonio.className} relative isolate overflow-hidden bg-[#121212] text-white`}
    >
      <Image
        src={heroImage}
        alt="Designers working on laptops at a graphic design agency"
        fill
        sizes="100vw"
        preload
        className="-z-20 object-cover object-[60%_center]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_56%_74%_at_52%_50%,rgba(0,0,0,.64)_12%,rgba(0,0,0,.72)_55%,rgba(0,0,0,.86)_100%)]"
      />

      <div className="relative mx-auto grid min-h-[560px] w-full max-w-[1166px] content-center justify-items-start gap-8 px-4 pb-12 pt-24 sm:gap-10 sm:px-8 sm:pb-14 sm:pt-28 lg:min-h-[636px] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10 lg:pb-16 lg:pt-32">
        <div className="w-full min-w-0">
          <p className="mb-5 flex items-center gap-2.5 text-base font-bold uppercase tracking-[0.04em]">
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-[#5787FF]"
            />
            Creative Branding and Design Studio
          </p>

          <h1
            id="hero-title"
            className="text-[clamp(2.25rem,10vw,5.5rem)] font-bold uppercase leading-[0.99] tracking-[-0.045em] lg:text-[clamp(4.5rem,7.5vw,7rem)]"
          >
            <span className="block">Graphic Design</span>{" "}
            <span className="mt-2 block text-[#5787FF]">Agency</span>
          </h1>

          <p className="mt-4 max-w-[520px] font-[family-name:var(--font-geist-sans),Arial,Helvetica,sans-serif] text-base font-normal leading-[1.6] text-white lg:text-lg">
            Logos, branding and social media designs for UK businesses that want to stand out and be remembered.
          </p>

          <a
            href="/portfolio/"
            className="mt-7 inline-flex min-h-12 max-w-full items-center justify-center rounded-full border border-[#5787FF] bg-black/35 px-6 text-center text-sm font-bold uppercase tracking-wide transition-colors hover:bg-[#5787FF] hover:text-[#121212] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5787FF] sm:mt-8 sm:min-h-14 sm:px-9 sm:text-base"
          >
            View Our Work
          </a>
        </div>

        <div
          id="brand"
          className="relative grid size-32 shrink-0 place-items-center sm:size-36 lg:size-44"
        >
          <svg
            viewBox="0 0 180 180"
            aria-hidden="true"
            focusable="false"
            className="pointer-events-none absolute inset-0 h-full w-full motion-safe:animate-[spin_18s_linear_infinite]"
          >
            <defs>
              <path
                id="qure-vista-hero-ring"
                d="M 90,90 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0"
              />
            </defs>

            <text
              fill="currentColor"
              fontSize="16"
              fontWeight="700"
              textAnchor="middle"
              textLength="420"
              lengthAdjust="spacing"
            >
              <textPath href="#qure-vista-hero-ring" startOffset="50%">
                Designs That Define Your Brand
              </textPath>
            </text>
          </svg>

          <a
            href="#showreel"
            aria-label="Play Qure Vista brand design video"
            className="group relative z-10 grid size-[74px] place-items-center rounded-full border border-[#5787FF] bg-black/35 text-[#5787FF] transition-colors hover:bg-[#5787FF] hover:text-[#121212] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5787FF] lg:size-[92px]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              className="ml-1 size-8 fill-current lg:size-10"
            >
              <path d="M8 4.5a1.8 1.8 0 0 1 2.8-1.5l18 11.5a1.8 1.8 0 0 1 0 3l-18 11.5A1.8 1.8 0 0 1 8 27.5z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
