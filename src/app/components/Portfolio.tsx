"use client";

import { antonio } from "@/app/fonts";
import { type CSSProperties, useEffect, useId, useRef, useState } from "react";
import { featuredProjects as projects } from "../portfolio/projects";

const offsets = [-2, -1, 0, 1, 2];
const directions = [-1, 1] as const;
const autoAdvanceDelay = 2500;

type Direction = (typeof directions)[number];

function wrapIndex(index: number) {
  return (index + projects.length) % projects.length;
}

export default function Portfolio() {
  const [active, setActive] = useState(1);
  const [slide, setSlide] = useState<Direction | 0>(0);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cutoutId = `${id}-cutout`;
  const project = projects[active];
  const canAutoAdvance = !isHovered && !hasFocus;

  useEffect(() => {
    if (!canAutoAdvance || slide !== 0) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timeout: number | undefined;

    function scheduleAdvance() {
      window.clearTimeout(timeout);
      if (reducedMotion.matches) return;

      timeout = window.setTimeout(() => {
        setSlide((current) => current === 0 ? 1 : current);
      }, autoAdvanceDelay);
    }

    scheduleAdvance();
    reducedMotion.addEventListener("change", scheduleAdvance);

    return () => {
      window.clearTimeout(timeout);
      reducedMotion.removeEventListener("change", scheduleAdvance);
    };
  }, [active, canAutoAdvance, slide]);

  function move(direction: Direction) {
    if (slide !== 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive((current) => wrapIndex(current + direction));
      return;
    }

    setSlide(direction);
  }

  function finishSlide() {
    if (slide === 0) return;

    setActive((current) => wrapIndex(current + slide));
    setSlide(0);
  }

  return (
    <section
      id="portfolio"
      aria-labelledby={`${id}-heading`}
      onFocus={() => setHasFocus(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHasFocus(false);
        }
      }}
      className="scroll-mt-20 overflow-hidden bg-white pb-5 pt-[15px] text-black [container-type:inline-size] sm:pb-6 sm:pt-[17px] lg:pb-7 lg:pt-5"
    >
      <div className={`${antonio.className} mb-5 px-4 text-center sm:mb-7`}>
        <p className="mb-2.5 flex items-center justify-center gap-1.5 text-sm font-bold uppercase">
          <span aria-hidden="true" className="size-1 rounded-full bg-[#4f8ef7]" />
          Projects
        </p>
        <h2
          id={`${id}-heading`}
          className="text-[clamp(2rem,5.6cqw,4.5rem)] font-bold uppercase leading-none tracking-[-0.035em]"
        >
          Our <span className="text-[#4f8ef7]">Works</span>
        </h2>
      </div>

      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id={cutoutId} clipPathUnits="objectBoundingBox">
            <path
              d="M .024 0 H .976 Q 1 0 1 .042
                 V .793 Q 1 .835 .976 .835
                 H .957 Q .906 .835 .906 .926
                 V .958 Q .906 1 .882 1
                 H .024 Q 0 1 0 .958
                 V .042 Q 0 0 .024 0 Z"
            />
          </clipPath>
        </defs>
      </svg>

      <div
        role="region"
        aria-label="Portfolio gallery"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setIsHovered(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setIsHovered(false);
        }}
        className="relative [--card-gap:1rem] [--card-width:calc(100cqw_-_2rem)] sm:[--card-gap:1.25rem] sm:[--card-width:82cqw] lg:[--card-width:min(74cqw,60rem)]"
        style={{ "--card-clip": `url("#${cutoutId}")` } as CSSProperties}
      >
        <div
          className={`relative left-1/2 flex w-max gap-[var(--card-gap)] ${
            slide === 0
              ? "transition-none"
              : "transition-transform duration-[450ms] ease-out"
          }`}
          style={{
            transform: `translateX(calc(-50% + ${-slide} * (var(--card-width) + var(--card-gap))))`,
          }}
          onTransitionEnd={(event) => {
            if (
              event.target === event.currentTarget &&
              event.propertyName === "transform"
            ) {
              finishSlide();
            }
          }}
        >
          {offsets.map((offset) => {
            const item = projects[wrapIndex(active + offset)];
            const isCenter = offset === 0;

            return (
              <article
                key={item.id}
                inert={!isCenter}
                className="group/card relative aspect-[4/3] w-[var(--card-width)] shrink-0 sm:aspect-[16/10] lg:aspect-video"
              >
                <div className="absolute inset-0 overflow-hidden rounded-xl lg:rounded-[2.4%/4.2%] lg:[clip-path:var(--card-clip)]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover bg-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover/card:scale-105 motion-safe:group-focus-within/card:scale-105"
                    style={{ backgroundImage: `url("${item.image}")` }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
                  />
                </div>

                <div className="absolute right-[4.5rem] bottom-3 left-3 flex flex-col items-start sm:right-[5rem] sm:bottom-[8%] sm:left-[5%] lg:right-[12%]">
                  <span className="inline-flex items-center gap-1.5 rounded-t-lg bg-white/80 px-2.5 py-1.5 text-xs">
                    <span
                      aria-hidden="true"
                      className="size-2 shrink-0 rounded-full border border-[#4f8ef7]"
                    />
                    {item.category}
                  </span>

                  <h3
                    className={`${antonio.className} rounded-b-lg rounded-tr-lg bg-[#4f8ef7] px-2.5 py-1.5 text-sm font-bold uppercase leading-tight [overflow-wrap:anywhere] sm:px-3 sm:py-2 sm:text-lg`}
                  >
                    {item.title}
                  </h3>
                </div>

                <button
                  type="button"
                  aria-label={`Preview ${item.title}`}
                  aria-haspopup="dialog"
                  onClick={() => dialogRef.current?.showModal()}
                  className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-[#4f8ef7] text-black transition-colors group-hover/card:bg-black group-hover/card:text-white focus-visible:bg-black focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ef7] sm:right-[3%] sm:bottom-[5%] sm:size-12 lg:right-[0.8%] lg:bottom-[1.5%] lg:size-auto lg:aspect-square lg:w-[7%]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-[40%]"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </button>
              </article>
            );
          })}
        </div>

        <div className="mt-4 flex justify-center gap-3 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-1/2 lg:mt-0 lg:w-[var(--card-width)] lg:-translate-x-1/2">
          {directions.map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction === -1 ? "Previous project" : "Next project"}
              onClick={() => move(direction)}
              className={`grid size-11 place-items-center rounded-full bg-[#4f8ef7] text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ef7] sm:size-12 lg:pointer-events-auto lg:absolute lg:top-1/2 lg:size-14 lg:-translate-y-1/2 lg:focus-visible:outline-white ${
                direction === -1 ? "lg:left-[2.3%]" : "lg:right-[2.3%]"
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`size-5 ${direction === -1 ? "rotate-180" : ""}`}
              >
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live={canAutoAdvance ? "off" : "polite"}>
          {project.title}, project {active + 1} of {projects.length}
        </p>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-preview-title`}
        className="fixed inset-0 m-auto max-h-[calc(100dvh_-_1.5rem)] w-[calc(100%_-_1.5rem)] max-w-5xl overflow-auto rounded-xl bg-neutral-950 p-0 text-white backdrop:bg-black/80 sm:max-h-[90dvh] sm:w-[calc(100%_-_2rem)]"
      >
        <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-5 sm:py-3">
          <h3 id={`${id}-preview-title`} className={`${antonio.className} min-w-0 text-lg [overflow-wrap:anywhere] sm:text-xl`}>
            {project.title}
          </h3>
          <form method="dialog" className="shrink-0">
            <button
              type="submit"
              aria-label="Close preview"
              className="grid size-11 place-items-center rounded-full text-2xl hover:bg-white/15"
            >
              ×
            </button>
          </form>
        </div>

        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="max-h-[min(72dvh,calc(100dvh_-_5.5rem))] w-full object-contain"
        />
      </dialog>
    </section>
  );
}
