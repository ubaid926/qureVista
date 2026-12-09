"use client";

import { antonio } from "@/app/fonts";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { team } from "../team/members";

export default function Team() {
  const id = useId();
  const galleryRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startScroll: number;
  } | null>(null);

  const [activeInfo, setActiveInfo] = useState<number | null>(null);
  const [activePage, setActivePage] = useState(0);
  const [dragging, setDragging] = useState(false);

  const headingId = `${id}-heading`;
  const cutoutId = `${id}-cutout`;

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    const gallery = event.currentTarget;
    if (gallery.scrollWidth <= gallery.clientWidth) return;

    // Let buttons receive normal clicks and let touch use native scrolling.
    if (event.target instanceof Element && event.target.closest("button")) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: gallery.scrollLeft,
    };

    gallery.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;

    event.currentTarget.scrollLeft =
      drag.startScroll - (event.clientX - drag.startX);
  }

  function stopDrag(event: PointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return;

    dragRef.current = null;
    setDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  function updatePage() {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const maxScroll = gallery.scrollWidth - gallery.clientWidth;
    setActivePage(maxScroll > 0 && gallery.scrollLeft >= maxScroll / 2 ? 1 : 0);
  }

  function goToPage(page: number) {
    const gallery = galleryRef.current;
    if (!gallery) return;

    gallery.scrollTo({
      left: page === 0 ? 0 : gallery.scrollWidth - gallery.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <section
      id="team"
      aria-labelledby={headingId}
      className="scroll-mt-20 overflow-hidden bg-white pb-20 pt-5 sm:pt-6 lg:pb-24 lg:pt-7"
    >
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id={cutoutId} clipPathUnits="objectBoundingBox">
            <path
              d="M .075 0 H .925 Q 1 0 1 .066
                 V .655 Q 1 .725 .925 .725
                 H .852 Q .68 .725 .68 .877
                 V .934 Q .68 1 .605 1
                 H .075 Q 0 1 0 .934
                 V .066 Q 0 0 .075 0 Z"
            />
          </clipPath>
        </defs>
      </svg>

      <div className="grid gap-10 pl-6 sm:pl-12 lg:grid-cols-[minmax(18rem,22rem)_minmax(0,1fr)] lg:gap-12 lg:pl-[max(3rem,calc((100vw_-_1130px)/2))]">
        <div className="pr-6 lg:pr-0">
          <p
            className={`${antonio.className} mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#081437]`}
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#4f8ef7]" />
            Seniors
          </p>

          <h2
            id={headingId}
            className={`${antonio.className} mb-5 text-[clamp(3rem,5vw,4.5rem)] font-bold uppercase leading-none text-[#081437]`}
          >
            Our <span className="text-[#4f8ef7]">Team</span>
          </h2>

          <p className="mb-6 max-w-[22rem] text-sm leading-[1.9] text-slate-500 sm:text-base">
            A crew of passionate designers and visual storytellers dedicated to
            building brands that look great everywhere — from print to pixels.
          </p>

          <Link
            href="/team"
            className={`${antonio.className} inline-flex min-h-12 items-center gap-3 rounded-full bg-[#4f8ef7] px-8 text-sm font-bold uppercase text-[#081437] transition-colors hover:bg-[#3d7ee8]`}
          >
            All Team <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="min-w-0">
          <div
            ref={galleryRef}
            role="region"
            aria-label="Team members"
            tabIndex={0}
            onScroll={updatePage}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}
            onLostPointerCapture={stopDrag}
            className={`select-none overflow-x-auto overscroll-x-contain pb-2 pr-6 [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#4f8ef7] [&::-webkit-scrollbar]:hidden ${
              dragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            <div className="flex w-max gap-8 lg:gap-12">
              {team.map((member) => {
                const isOpen = activeInfo === member.id;
                const bioId = `${id}-bio-${member.id}`;

                return (
                  <article
                    key={member.id}
                    className="grid shrink-0 grid-cols-[2rem_clamp(210px,65vw,265px)] gap-1"
                  >
                    <h3
                      className="mb-2 flex rotate-180 items-center gap-2 self-end justify-self-center whitespace-nowrap text-sm [writing-mode:vertical-rl]"
                    >
                      <span className={`${antonio.className} font-bold text-[#081437]`}>
                        {member.name}
                      </span>
                      <span aria-hidden="true" className="size-1 rounded-full bg-[#4f8ef7]" />
                      <span className="font-normal text-slate-500">
                        {member.role}
                      </span>
                    </h3>

                    <div className="group relative aspect-[265/303]">
                      <div
                        className="absolute inset-0 overflow-hidden bg-slate-200"
                        style={{ clipPath: `url("#${cutoutId}")` }}
                      >
                        <img
                          src={member.image}
                          alt=""
                          loading="lazy"
                          draggable={false}
                          className="pointer-events-none h-full w-full object-cover object-center grayscale motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                        />

                        <div
                          id={bioId}
                          hidden={!isOpen}
                          className="absolute inset-0 bg-[#081437]/90 px-5 pb-[28%] pt-8 text-white"
                        >
                          <p className={`${antonio.className} mb-2 text-lg font-bold`}>
                            {member.name}
                          </p>
                          <p className="mb-3 text-sm font-semibold text-[#91baff]">
                            {member.role}
                          </p>
                          <p className="text-sm leading-relaxed text-white/90">
                            {member.bio}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label={`${isOpen ? "Close" : "Show"} bio for ${member.name}`}
                        aria-expanded={isOpen}
                        aria-controls={bioId}
                        onClick={() =>
                          setActiveInfo((current) =>
                            current === member.id ? null : member.id,
                          )
                        }
                        className="absolute bottom-[2.5%] right-[3%] grid aspect-square w-[23%] cursor-pointer place-items-center rounded-full bg-slate-100 text-[#081437] transition-colors hover:bg-[#4f8ef7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ef7]"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="size-5"
                        >
                          <path d={isOpen ? "m6 6 12 12M18 6 6 18" : "M7 17 17 7M8 7h9v9"} />
                        </svg>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-2 flex justify-center gap-1 pr-6">
            {[0, 1].map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => goToPage(page)}
                aria-label={page === 0 ? "Scroll to first team members" : "Scroll to last team members"}
                aria-current={activePage === page ? "true" : undefined}
                className="grid size-7 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#4f8ef7]"
              >
                <span
                  aria-hidden="true"
                  className={`size-3 rounded-full border border-[#4f8ef7] ${
                    activePage === page ? "bg-[#4f8ef7]" : "bg-transparent"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
