"use client";

import { antonio } from "@/app/fonts";
import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useId, useRef, useState } from "react";
import { featuredProjects as projects } from "../portfolio/projects";
import { useCardCarousel } from "./useCardCarousel";

const directions = [-1, 1] as const;
const actionClass = "group/action absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#4f8ef7]";

export default function Portfolio() {
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cutoutId = `${id}-cutout`;
  const canAutoAdvance = !isHovered && !hasFocus;
  const carousel = useCardCarousel(projects.length, {
    fixedVisible: 1,
    autoplay: 3100,
    paused: !canAutoAdvance,
  });
  const project = projects[carousel.index];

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
      <div className="mb-5 px-4 text-center sm:mb-7">
        <p className={`${antonio.className} mb-2.5 flex items-center justify-center gap-1.5 text-sm font-bold uppercase`}>
          <span aria-hidden="true" className="size-1 rounded-full bg-[#4f8ef7]" />
          Our Portfolio
        </p>
        <h2
          id={`${id}-heading`}
          className={`${antonio.className} text-[clamp(2rem,5.6cqw,4.5rem)] font-bold uppercase leading-none tracking-[-0.035em]`}
        >
          Our Graphic Design <span className="text-[#4f8ef7]">Work</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[700px] text-base leading-normal text-neutral-600">
          Explore print and social media design examples for restaurants, cafés, beauty brands and growing UK businesses.
        </p>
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
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setIsHovered(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setIsHovered(false);
        }}
        onKeyDown={(event) => {
          if (event.defaultPrevented || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
          event.preventDefault();
          carousel.move(event.key === "ArrowLeft" ? -1 : 1);
        }}
        className="relative [--card-gap:1rem] [--card-width:calc(100cqw_-_2rem)] sm:[--card-gap:1.25rem] sm:[--card-width:82cqw] lg:[--card-width:min(74cqw,60rem)]"
        style={{ "--card-clip": `url("#${cutoutId}")` } as CSSProperties}
      >
        <div
          {...carousel.viewportProps}
          aria-label="Portfolio gallery"
          className={`${carousel.viewportClass} focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#4f8ef7]`}
        >
          <div className={`${carousel.trackClass} mx-auto w-[var(--card-width)]`} {...carousel.trackProps}>
            {carousel.slots().map(({ slot, index, hidden }) => {
              const item = projects[index];
              const arrow = (
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-[#4f8ef7] text-black transition-colors group-hover/card:bg-black group-hover/card:text-white group-focus-visible/action:bg-black group-focus-visible/action:text-white group-focus-visible/action:outline-2 group-focus-visible/action:outline-offset-2 group-focus-visible/action:outline-[#4f8ef7] sm:right-[3%] sm:bottom-[5%] sm:size-12 lg:right-[0.8%] lg:bottom-[1.5%] lg:size-auto lg:aspect-square lg:w-[7%]"
                >
                  <svg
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
                </span>
              );

              return (
                <article
                  key={slot}
                  inert={hidden}
                  aria-hidden={hidden || undefined}
                  className="group/card relative aspect-[4/3] w-[var(--card-width)] shrink-0 sm:aspect-[16/10] lg:aspect-video"
                >
                  <div className="absolute inset-0 overflow-hidden rounded-xl lg:rounded-[2.4%/4.2%] lg:[clip-path:var(--card-clip)]">
                    <Image
                      src={item.image}
                      draggable={false}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1300px) 960px, (min-width: 1024px) 74vw, (min-width: 640px) 82vw, calc(100vw - 2rem)"
                      className="object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/card:scale-105 motion-safe:group-focus-within/card:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/65 via-65% to-transparent px-[18px] pt-6 pb-[18px] [text-shadow:0_1px_3px_#000,0_0_6px_#000b] max-[360px]:via-45% max-[360px]:to-75% lg:pr-[12%] lg:pb-8 lg:pl-8">
                      <p className={`${antonio.className} text-sm font-bold uppercase leading-tight text-[#4f8ef7]`}>
                        {item.category}{item.isConcept && <span> · Concept Projects</span>}
                      </p>
                      <h3 className={`${antonio.className} mt-1 text-2xl font-bold uppercase leading-none text-white lg:text-[32px]`}>
                        {item.title}
                      </h3>
                      <p className="mt-1 mr-11 max-w-[550px] text-sm leading-[1.4] text-white/90 sm:mr-14 lg:mr-0 lg:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {item.caseStudy.available ? (
                    <Link href={item.caseStudy.url} aria-label={`View case study: ${item.title}`} className={actionClass}>
                      {arrow}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      aria-label={`Preview ${item.title}`}
                      aria-haspopup="dialog"
                      onClick={() => dialogRef.current?.showModal()}
                      className={actionClass}
                    >
                      {arrow}
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex justify-center gap-3 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-1/2 lg:mt-0 lg:w-[var(--card-width)] lg:-translate-x-1/2">
          {directions.map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction === -1 ? "Previous portfolio project" : "Next portfolio project"}
              onClick={() => carousel.move(direction)}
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
          {project.title}, project {carousel.index + 1} of {projects.length}
        </p>
      </div>

      <div className="mt-4 px-4 text-center sm:mt-5">
        <Link
          href="/portfolio/"
          className={`${antonio.className} inline-flex min-h-14 min-w-[151px] items-center justify-center rounded-full bg-[#4f8ef7] px-7 font-bold uppercase text-black transition-colors hover:bg-[#6da2fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]`}
        >
          View All Projects
        </Link>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-preview-title`}
        className="fixed inset-0 m-auto max-h-[calc(100dvh_-_1.5rem)] w-[calc(100%_-_1.5rem)] max-w-5xl overflow-auto rounded-xl bg-neutral-950 p-0 text-white backdrop:bg-black/80 sm:max-h-[90dvh] sm:w-[calc(100%_-_2rem)]"
      >
        <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-5 sm:py-3">
          <p id={`${id}-preview-title`} className={`${antonio.className} min-w-0 text-lg [overflow-wrap:anywhere] sm:text-xl`}>
            {project.title}
          </p>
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

        <Image
          src={project.image}
          alt={project.alt}
          sizes="(min-width: 1056px) 1024px, (min-width: 640px) calc(100vw - 2rem), calc(100vw - 1.5rem)"
          className="h-auto max-h-[min(72dvh,calc(100dvh_-_5.5rem))] w-full object-contain"
        />
      </dialog>
    </section>
  );
}
