"use client";

import { antonio } from "@/app/fonts";
import Link from "next/link";
import { useId, useLayoutEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { services } from "../services/catalog";
const AUTOPLAY_PAUSE = 2560;
const AUTOPLAY_DURATION = 600;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const loopCards = services.length > 1 ? services.slice(0, 3) : [];
const carouselCards = [...services, ...loopCards];
const loopCardVisibility = ["", "hidden sm:block", "hidden lg:block"];

function getActivePage(offsets: number[], scrollLeft: number) {
  return offsets.reduce((closest, offset, index) => {
    return Math.abs(offset - scrollLeft) < Math.abs(offsets[closest] - scrollLeft)
      ? index
      : closest;
  }, 0);
}

function scrollToOffset(track: HTMLDivElement, left: number) {
  track.scrollTo({
    left,
    behavior: window.matchMedia(REDUCED_MOTION_QUERY).matches ? "instant" : "smooth",
  });
}

export default function Services() {
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(Math.ceil(services.length / 3));
  const trackRef = useRef<HTMLDivElement>(null);
  const cancelAutoplaySlide = useRef<(() => void) | null>(null);
  const pageOffsets = useRef([0]);
  const loopEnd = useRef(0);
  const id = useId();
  const headingId = `${id}-heading`;
  const gridId = `${id}-grid`;
  const cutoutId = `${id}-card-cutout`;

  const drag = useRef<{
    pointerId: number;
    startX: number;
    startScroll: number;
    moved: boolean;
  } | null>(null);

  const suppressClick = useRef(false);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    const canHover = window.matchMedia("(hover: hover)");
    let inView = false;
    let frame: number | undefined;

    const stopSlide = () => {
      if (frame === undefined) return;

      window.cancelAnimationFrame(frame);
      frame = undefined;
      delete track.dataset.animating;
    };
    cancelAutoplaySlide.current = stopSlide;

    const updatePages = () => {
      const [first, second] = track.children;
      let offsets = [0];
      let end = 0;
      if (first && second) {
        const firstRect = first.getBoundingClientRect();
        const step = second.getBoundingClientRect().left - firstRect.left;
        if (step > 0) {
          const cardsPerPage = Math.floor((track.clientWidth - firstRect.width + 1) / step) + 1;
          const lastPageOffset = Math.max(0, Math.round((services.length - cardsPerPage) * step));
          offsets = Array.from(
            { length: Math.ceil(services.length / cardsPerPage) },
            (_, index) => Math.min(Math.round(index * cardsPerPage * step), lastPageOffset),
          );
          if (offsets.length > 1) end = track.scrollWidth - track.clientWidth;
        }
      }

      const previousOffsets = pageOffsets.current;
      if (
        end === loopEnd.current &&
        offsets.length === previousOffsets.length &&
        offsets.every((offset, index) => offset === previousOffsets[index])
      ) return;

      const current = Math.min(getActivePage(previousOffsets, track.scrollLeft), offsets.length - 1);
      stopSlide();
      pageOffsets.current = offsets;
      loopEnd.current = end;
      track.scrollTo({ left: offsets[current], behavior: "instant" });
      setPageCount(offsets.length);
      setPage(current);
    };

    updatePages();
    const resizeObserver = new ResizeObserver(updatePages);
    resizeObserver.observe(track);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    intersectionObserver.observe(track);

    const timer = window.setInterval(() => {
      if (
        !inView || document.hidden || reducedMotion.matches || drag.current ||
        track.matches(":focus-visible, :has(:focus-visible)") ||
        (canHover.matches && track.matches(":hover"))
      ) return;

      const offsets = pageOffsets.current;
      if (offsets.length < 2 || frame !== undefined) return;

      const start = track.scrollLeft;
      const nextPage = getActivePage(offsets, start) + 1;
      const wraps = nextPage === offsets.length;
      const target = wraps ? loopEnd.current : offsets[nextPage];
      let startedAt: number | undefined;

      // Scroll snap would pull intermediate animation frames to a card boundary.
      track.dataset.animating = "true";
      const advance = (now: number) => {
        if (reducedMotion.matches) {
          stopSlide();
          return;
        }

        startedAt ??= now;
        const progress = Math.min((now - startedAt) / AUTOPLAY_DURATION, 1);
        track.scrollLeft = start + (target - start) * progress;

        if (progress < 1) {
          frame = window.requestAnimationFrame(advance);
          return;
        }

        if (wraps) track.scrollLeft = 0;
        frame = undefined;
        delete track.dataset.animating;
        setPage(wraps ? 0 : nextPage);
      };
      frame = window.requestAnimationFrame(advance);
    }, AUTOPLAY_PAUSE + AUTOPLAY_DURATION);

    return () => {
      stopSlide();
      cancelAutoplaySlide.current = null;
      window.clearInterval(timer);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, []);

  function resetLoopPosition(track: HTMLDivElement) {
    if (drag.current || loopEnd.current === 0 || track.scrollLeft < loopEnd.current - 1) return false;

    // The trailing copies show the same cards as the first page.
    track.scrollTo({ left: 0, behavior: "instant" });
    return true;
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return;

    suppressClick.current = false;

    if (event.pointerType === "mouse" && event.button !== 0) return;

    cancelAutoplaySlide.current?.();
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
    const track = event.currentTarget;
    if (!active.moved) {
      resetLoopPosition(track);
      return;
    }

    const swipeDistance = active.startX - event.clientX;

    const offsets = pageOffsets.current;
    if (event.type === "pointerup" && offsets.length > 1 && active.startScroll <= 2 && swipeDistance <= -24) {
      delete track.dataset.dragging;
      track.scrollTo({ left: offsets[offsets.length - 1], behavior: "instant" });
      return;
    }
    const [first, second] = track.children;
    const cardStep = second
      ? second.getBoundingClientRect().left - first.getBoundingClientRect().left
      : track.clientWidth;

    const distance = track.scrollLeft - active.startScroll;
    const startIndex = Math.round(active.startScroll / cardStep);
    let nextIndex = Math.round(track.scrollLeft / cardStep);

    if (Math.abs(distance) >= 24 && nextIndex === startIndex) {
      nextIndex += Math.sign(distance);
    }

    delete track.dataset.dragging;
    if (!resetLoopPosition(track)) scrollToOffset(track, nextIndex * cardStep);
  }
  return (
    <section
      id="services"
      aria-labelledby={headingId}
      className="relative scroll-mt-20 bg-white pb-3.5 pt-5 text-black sm:pb-4 sm:pt-6 lg:pb-[19px] lg:pt-7"
    >
      <div className="mx-auto max-w-[1164px] px-5 sm:px-6">

        <div className="mb-7 text-center">
          <p className={`${antonio.className} mb-2.5 flex items-center justify-center gap-1.5 text-sm font-bold uppercase`}>
            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-[#4f8ef7]"
            />
            What We Do
          </p>

          <h2
            id={headingId}
            className={`${antonio.className} text-[clamp(2.5rem,5.6vw,4.5rem)] font-bold uppercase leading-none tracking-[-0.035em]`}
          >
            Our Graphic Design <span className="text-[#4f8ef7]">Services</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[650px] text-base leading-normal text-neutral-600">
            Creative design solutions for UK businesses, from logos and branding to packaging, social media and websites.
          </p>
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
          id={gridId}
          ref={trackRef}
          role="region"
          aria-label="Service cards"
          tabIndex={0}
          onScroll={(event) => {
            const track = event.currentTarget;
            if (track.dataset.animating) return;

            setPage(resetLoopPosition(track) ? 0 : getActivePage(pageOffsets.current, track.scrollLeft));
          }}
          onWheel={() => cancelAutoplaySlide.current?.()}
          onFocus={() => cancelAutoplaySlide.current?.()}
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
          className="flex touch-pan-y cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] data-[animating=true]:snap-none data-[dragging=true]:cursor-grabbing data-[dragging=true]:select-none data-[dragging=true]:snap-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7] [&::-webkit-scrollbar]:hidden"
        >
          {carouselCards.map((service, index) => {
            const copy = index >= services.length;
            const visibility = copy ? loopCardVisibility[index - services.length] : "";
            const Title = copy ? "p" : "h3";
            const { homepage } = service;
            return (
              <article
                key={copy ? `loop-${service.id}` : service.id}
                inert={copy}
                aria-hidden={copy || undefined}
                className={`group relative isolate min-h-[205px] min-w-0 shrink-0 basis-full snap-start px-7 pb-[60px] pt-8 sm:basis-[calc((100%-1rem)/2)] lg:min-h-[225px] lg:basis-[calc((100%-2rem)/3)] ${visibility}`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[#f0f0f0]"
                  style={{ clipPath: `url("#${cutoutId}")` }}
                />

                <Title
                  className={`${antonio.className} mb-3 text-xl font-bold uppercase leading-tight`}
                >
                  {homepage.title ?? service.title}
                </Title>

                <p className="max-w-[30ch] text-sm leading-[1.45] text-neutral-600">
                  {homepage.description}
                </p>

                <Link
                  href={`/services/${service.id}/`}
                  prefetch={false}
                  aria-label={homepage.arrowLabel}
                  className="absolute bottom-[2.5%] right-[2.5%] grid size-10 place-items-center rounded-full bg-[#f0f0f0] text-black transition-colors group-hover:bg-[#4f8ef7] group-focus-within:bg-[#4f8ef7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ef7] lg:size-12"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-4"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </Link>
              </article>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Services pages"
          className="mt-3 flex items-center justify-center"
        >
          {Array.from({ length: pageCount }, (_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                cancelAutoplaySlide.current?.();
                const track = trackRef.current;
                const offset = pageOffsets.current[index];
                if (track && offset !== undefined) scrollToOffset(track, offset);
              }}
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
