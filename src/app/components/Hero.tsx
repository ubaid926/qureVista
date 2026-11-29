import { Antonio } from "next/font/google";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className={`${antonio.className} relative isolate overflow-hidden bg-[#121212] text-white`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-[position:60%_center] grayscale"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1800&q=85')",
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,.77),rgba(0,0,0,.52)_58%,rgba(0,0,0,.68))]"
      />

      <div className="relative mx-auto flex min-h-[560px] max-w-[1166px] flex-col items-start justify-center gap-8 px-6 pb-14 pt-28 sm:px-8 lg:min-h-[636px] lg:flex-row lg:items-center lg:justify-start lg:gap-0 lg:pb-16 lg:pt-24">
        <div className="min-w-0">
          <p className="mb-5 flex items-center gap-2.5 text-base font-bold uppercase tracking-[0.04em]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-[#5787FF]"
            />
            Discover Qure Vista
          </p>

          <h1
            id="hero-title"
            className="text-[clamp(2.5rem,10.3vw,6.5rem)] font-bold uppercase leading-[0.99] tracking-[-0.045em] lg:text-[clamp(5rem,9.6vw,8rem)]"
          >
            <span className="block lg:whitespace-nowrap">Graphic Design</span>
            <span className="mt-2 block text-[#5787FF]">Agency</span>
          </h1>

          <a
            href="#portfolio"
            className="mt-8 inline-flex min-h-14 items-center justify-center rounded-full border border-[#5787FF] bg-black/35 px-9 text-base font-bold uppercase tracking-wide transition-colors hover:bg-[#5787FF] hover:text-[#121212] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5787FF]"
          >
            View Our Work
          </a>
        </div>

        <div
          id="brand"
          className="relative grid size-36 shrink-0 place-items-center lg:absolute lg:right-[11%] lg:top-1/2 lg:size-44 lg:-translate-y-1/2"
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
                GRAPHIC DESIGN AGENCY · QURE VISTA ·
              </textPath>
            </text>
          </svg>

          <a
            href="#showreel"
            aria-label="View the Qure Vista showreel"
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