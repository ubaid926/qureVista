"use client";

"use client";

import { Antonio } from "next/font/google";
import { useId, useState } from "react";
import { useRef } from "react";
import type { PointerEvent } from "react";
import { services } from "../services/catalog";
const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const CARDS_PER_PAGE = 3;

export default function Services() {
  const [page, setPage] = useState(0);
  const id = useId();
  const headingId = `${id}-heading`;
  const gridId = `${id}-grid`;
  const cutoutId = `${id}-card-cutout`;

  const totalPages = Math.ceil(services.length / CARDS_PER_PAGE);
  const start = page * CARDS_PER_PAGE;
  const visible = services.slice(start, start + CARDS_PER_PAGE);
const drag = useRef<{
  pointerId: number;
  startX: number;
  startScroll: number;
  moved: boolean;
} | null>(null);

const suppressClick = useRef(false);

function startDrag(event: PointerEvent<HTMLDivElement>) {
  if (!event.isPrimary) return;

  suppressClick.current = false;

  // Touch scrolling is handled by the browser.
if (event.pointerType === "mouse" && event.button !== 0) return;

  drag.current = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startScroll: event.currentTarget.scrollLeft,
    moved: false,
  };
}

function moveDrag(event: PointerEvent<HTMLDivElement>) {
  const active = drag.current;
  if (!active || active.pointerId !== event.pointerId) return;

  const track = event.currentTarget;
  const distance = active.startX - event.clientX;

  if (!active.moved) {
    if (Math.abs(distance) < 6) return;

    active.moved = true;
    suppressClick.current = true;
    track.dataset.dragging = "true";
    track.setPointerCapture(event.pointerId);
  }

  track.scrollLeft = active.startScroll + distance;
}

function endDrag(event: PointerEvent<HTMLDivElement>) {
  const active = drag.current;
  if (!active || active.pointerId !== event.pointerId) return;

  drag.current = null;
  if (!active.moved) return;

  const track = event.currentTarget;
  const maxScroll = track.scrollWidth - track.clientWidth;
const swipeDistance = active.startX - event.clientX;

if (event.type === "pointerup" && maxScroll > 2) {
  const startedAtLast = active.startScroll >= maxScroll - 2;
  const startedAtFirst = active.startScroll <= 2;

  if (startedAtLast && swipeDistance >= 24) {
    delete track.dataset.dragging;
    track.scrollTo({ left: 0, behavior: "instant" });
    return;
  }

  if (startedAtFirst && swipeDistance <= -24) {
    delete track.dataset.dragging;
    track.scrollTo({ left: maxScroll, behavior: "instant" });
    return;
  }
}
  const [first, second] = Array.from(track.children);
  const cardStep = second
    ? second.getBoundingClientRect().left - first.getBoundingClientRect().left
    : track.clientWidth;

  const distance = track.scrollLeft - active.startScroll;
  const startIndex = Math.round(active.startScroll / cardStep);
  let nextIndex = Math.round(track.scrollLeft / cardStep);

  if (Math.abs(distance) >= 24 && nextIndex === startIndex) {
    nextIndex += Math.sign(distance);
  }

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  delete track.dataset.dragging;
  track.scrollTo({
    left: nextIndex * cardStep,
    behavior: reduceMotion ? "auto" : "smooth",
  });
}
  return (
    <section
      id="services"
      aria-labelledby={headingId}
      className="relative scroll-mt-20 bg-white py-10 text-black lg:py-12"
    >
      <div className="mx-auto max-w-[1164px] px-5 sm:px-6">

        <div className={`${antonio.className} mb-7 text-center`}>
          <p className="mb-2.5 flex items-center justify-center gap-1.5 text-sm font-bold uppercase">
            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-[#4f8ef7]"
            />
            What We Do
          </p>

          <h2
            id={headingId}
            className="text-[clamp(2.5rem,5.6vw,4.5rem)] font-bold uppercase leading-none tracking-[-0.035em]"
          >
            Our <span className="text-[#4f8ef7]">Services</span>
          </h2>
        </div>

        <svg
          aria-hidden="true"
          width="0"
          height="0"
          className="pointer-events-none absolute"
        >
          <defs>
            <clipPath id={cutoutId} clipPathUnits="objectBoundingBox">
              <path
                d="M .055 0 H .945 Q 1 0 1 .075
                   V .63 Q 1 .705 .945 .705
                   H .913 Q .782 .705 .782 .885
                   V .925 Q .782 1 .727 1
                   H .055 Q 0 1 0 .925
                   V .075 Q 0 0 .055 0 Z"
              />
            </clipPath>
          </defs>
        </svg>

    <div
  role="region"
  aria-label="Service cards"
  tabIndex={0}
  onPointerDown={startDrag}
  onPointerMove={moveDrag}
  onPointerUp={endDrag}
  onPointerCancel={endDrag}
  onLostPointerCapture={endDrag}
  onPointerLeave={(event) => {
    if (!drag.current?.moved) endDrag(event);
  }}
  onDragStart={(event) => event.preventDefault()}
  onClickCapture={(event) => {
    if (event.detail === 0 || !suppressClick.current) return;

    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }}
  className="flex touch-pan-y cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] data-[dragging=true]:cursor-grabbing data-[dragging=true]:select-none data-[dragging=true]:snap-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7] [&::-webkit-scrollbar]:hidden"
>
  {services.map((service) => (
    <article
      key={service.title}
      className="group relative isolate min-h-[205px] min-w-0 shrink-0 basis-full snap-start px-7 pb-[60px] pt-8 sm:basis-[calc((100%-1rem)/2)] lg:min-h-[225px] lg:basis-[calc((100%-2rem)/3)]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#f0f0f0]"
        style={{ clipPath: `url("#${cutoutId}")` }}
      />

      <h3
        className={`${antonio.className} mb-3 text-xl font-bold uppercase leading-tight`}
      >
        {service.title}
      </h3>

      <p className="max-w-[30ch] text-sm leading-relaxed text-neutral-600">
        {service.description}
      </p>

      <a
        href="#contact"
        aria-label={`Enquire about ${service.title}`}
        className="absolute bottom-[2.5%] right-[2.5%] grid size-10 place-items-center rounded-full bg-[#f0f0f0] text-black transition-colors group-hover:bg-[#4f8ef7] group-focus-within:bg-[#4f8ef7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ef7] lg:size-12"
      >
        <span
          aria-hidden="true"
          className="col-start-1 row-start-1 transition-opacity group-hover:opacity-0 group-focus-within:opacity-0 [&>svg]:size-[19px]"
        >
          {service.icon}
        </span>

        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="col-start-1 row-start-1 size-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
        >
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </a>
    </article>
  ))}
</div>

        <div
          role="group"
          aria-label="Services pages"
          className="mt-3 flex items-center justify-center"
        >
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setPage(index)}
              aria-controls={gridId}
              aria-label={`Services page ${index + 1}`}
              aria-pressed={index === page}
              className="group grid h-8 w-4 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ef7]"
            >
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full border border-[#4f8ef7] transition-colors group-aria-pressed:bg-[#4f8ef7]"
              />
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}