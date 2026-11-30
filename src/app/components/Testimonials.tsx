"use client";

import { Antonio } from "next/font/google";
import { useEffect, useId, useRef, useState } from "react";
import type { PointerEvent } from "react";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const testimonials = [
  {
    id: 1,
    quote:
      "Qure Vista completely transformed our brand. The new identity is bold, cohesive, and exactly what we needed to stand out in a crowded market.",
    highlight: "completely transformed",
    name: "T. COOPER",
    role: "Founder, Luxe Co.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
  },
  {
    id: 2,
    quote:
      "Their packaging design took our product from shelf-invisible to shelf-dominant. Sales jumped 40% in the first quarter after the rebrand.",
    highlight: "shelf-dominant",
    name: "G. MARTIN",
    role: "CEO, Vitae Labs",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&q=80",
  },
  {
    id: 3,
    quote:
      "The social media templates they designed are stunning. Our engagement tripled and customers constantly ask who does our graphics.",
    highlight: "engagement tripled",
    name: "L. BROWN",
    role: "Marketing Head, Novawave",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
  },
  {
    id: 4,
    quote:
      "Professional, fast, and incredibly talented. The print brochures they designed for our event were the most complimented material we've ever produced.",
    highlight: "incredibly talented",
    name: "S. AHMED",
    role: "Director, Apex Events",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80",
  },
  {
    id: 5,
    quote:
      "Qure Vista delivered a brand identity that speaks directly to our audience. Every detail was considered — from typography to colour psychology.",
    highlight: "speaks directly",
    name: "M. HASSAN",
    role: "Owner, Craft Studio",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80",
  },
  {
    id: 6,
    quote:
      "The motion graphics they created for our campaign were jaw-dropping. We saw a 60% increase in video completion rate across all platforms.",
    highlight: "jaw-dropping",
    name: "R. JAMES",
    role: "Brand Manager, Flux Media",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&q=80",
  },
];

const PER_PAGE = 3;
const extraTestimonials = [
  {
    id: 7,
    quote: "Add your approved client testimonial here.",
    highlight: "",
    name: "Client name",
    role: "Role, Company",
    avatar: "",
  },
  {
    id: 8,
    quote: "Add your approved client testimonial here.",
    highlight: "",
    name: "Client name",
    role: "Role, Company",
    avatar: "",
  },
  {
    id: 9,
    quote: "Add your approved client testimonial here.",
    highlight: "",
    name: "Client name",
    role: "Role, Company",
    avatar: "",
  },
];

const cards = [...testimonials, ...extraTestimonials];

function highlightText(quote: string, highlight: string) {
  if (!highlight) return quote;

  const index = quote.toLowerCase().indexOf(highlight.toLowerCase());
  if (index === -1) return quote;

  return (
    <>
      {quote.slice(0, index)}
      <strong className="font-semibold text-[#285fbd]">
        {quote.slice(index, index + highlight.length)}
      </strong>
      {quote.slice(index + highlight.length)}
    </>
  );
}

function getScrollPositions(track: HTMLDivElement) {
  const firstCard = track.children[0] as HTMLElement | undefined;
  const nextCard = track.children[1] as HTMLElement | undefined;
  if (!firstCard || !nextCard) return [0];

  const step = nextCard.offsetLeft - firstCard.offsetLeft;
  const maxScroll = track.scrollWidth - track.clientWidth;
  if (step <= 0 || maxScroll <= 0) return [0];

  const positions = [0];

  for (let position = step; position < maxScroll - 1; position += step) {
    positions.push(position);
  }

  positions.push(maxScroll);
  return positions;
}

function getNearestIndex(positions: number[], scrollLeft: number) {
  return positions.reduce(
    (nearest, position, index) =>
      Math.abs(position - scrollLeft) < Math.abs(positions[nearest] - scrollLeft)
        ? index
        : nearest,
    0,
  );
}

export default function Testimonials() {
  const id = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const positionsRef = useRef([0]);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startScroll: number;
    startIndex: number;
  } | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [positionCount, setPositionCount] = useState(1);
  const cutoutId = `${id}-card-cutout`;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function measure() {
      if (!track) return;

      const positions = getScrollPositions(track);
      positionsRef.current = positions;
      setPositionCount(positions.length);
      setActiveIndex(getNearestIndex(positions, track.scrollLeft));
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);

    return () => observer.disconnect();
  }, []);

  function goToCard(index: number) {
    const track = trackRef.current;
    const positions = positionsRef.current;
    if (!track) return;

    const target = Math.min(Math.max(index, 0), positions.length - 1);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollTo({
      left: positions[target],
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      event.button !== 0 ||
      positionsRef.current.length < 2
    ) {
      return;
    }

    const track = event.currentTarget;
    // Stop an in-progress smooth scroll before starting a new drag.
    track.scrollTo({ left: track.scrollLeft, behavior: "instant" });

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
      startIndex: getNearestIndex(positionsRef.current, track.scrollLeft),
    };

    track.dataset.dragging = "true";
    track.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;

    event.currentTarget.scrollLeft =
      drag.startScroll + drag.startX - event.clientX;
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;

    const track = event.currentTarget;
    const distance = drag.startX - event.clientX;
    const direction =
      event.type === "pointerup" && Math.abs(distance) >= 40
        ? Math.sign(distance)
        : 0;

    dragRef.current = null;
    delete track.dataset.dragging;

    if (track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }

    goToCard(drag.startIndex + direction);
  }

  return (
    <section
      id="testimonials"
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-20 overflow-hidden bg-white pb-10 pt-20 lg:pb-12 lg:pt-24"
    >
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id={cutoutId} clipPathUnits="objectBoundingBox">
            <path
              d="M .05 0 H .95 Q 1 0 1 .062
                 V .938 Q 1 1 .95 1
                 H .282 Q .232 1 .232 .938
                 V .866 Q .232 .706 .108 .706
                 H .05 Q 0 .706 0 .644
                 V .062 Q 0 0 .05 0 Z"
            />
          </clipPath>
        </defs>
      </svg>

      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <header className={`${antonio.className} mb-8 text-center`}>
          <p className="mb-3 flex items-center justify-center gap-2 text-sm font-bold uppercase">
            <span aria-hidden="true" className="size-1 rounded-full bg-[#4f8ef7]" />
            Testimonials
          </p>

          <h2
            id={`${id}-heading`}
            className="text-[clamp(2.35rem,5.5vw,4.25rem)] font-bold uppercase leading-none text-[#081437]"
          >
            What <span className="text-[#4f8ef7]">Clients</span> Say
          </h2>
        </header>

        <div
          ref={trackRef}
          id={`${id}-track`}
          role="region"
          aria-label="Client testimonials"
          tabIndex={0}
          onScroll={(event) =>
            setActiveIndex(
              getNearestIndex(positionsRef.current, event.currentTarget.scrollLeft),
            )
          }
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            goToCard(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
          }}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onLostPointerCapture={finishDrag}
          className="relative flex select-none snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] data-[dragging=true]:cursor-grabbing data-[dragging=true]:snap-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#4f8ef7] sm:cursor-grab [&::-webkit-scrollbar]:hidden"
        >
          {cards.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="relative flex min-h-[240px] w-full shrink-0 snap-start flex-col justify-between sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#eff0f2]"
                style={{ clipPath: `url("#${cutoutId}")` }}
              />

              <blockquote className="relative px-[10%] pb-5 pt-8">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 44 32"
                  className="mb-2 h-8 w-11 fill-[#4f8ef7]"
                >
                  <path d="M0 19C0 8 5 2 16 0v5C10 7 8 10 8 14h6a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4zm24 0C24 8 29 2 40 0v5c-6 2-8 5-8 9h6a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4H28a4 4 0 0 1-4-4z" />
                </svg>

                <p className="text-sm leading-relaxed text-slate-600">
                  {highlightText(testimonial.quote, testimonial.highlight)}
                </p>
              </blockquote>

              <figcaption className="relative flex min-h-[70px] items-center pl-[31%] pr-4">
                <div className="absolute bottom-2 left-[3.5%] grid size-12 place-items-center overflow-hidden rounded-full bg-slate-100 text-xs font-bold text-slate-500">
                  {testimonial.avatar ? (
                    <img
                      src={testimonial.avatar}
                      alt=""
                      loading="lazy"
                      draggable={false}
                      className="pointer-events-none size-full object-cover"
                    />
                  ) : (
                    <span aria-hidden="true">—</span>
                  )}
                </div>

                <div>
                  <p className={`${antonio.className} text-sm font-bold uppercase text-[#081437]`}>
                    {testimonial.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {testimonial.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {positionCount > 1 && (
          <div className="mt-3 flex flex-wrap justify-center">
            {Array.from({ length: positionCount }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to carousel position ${index + 1}`}
                aria-controls={`${id}-track`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => goToCard(index)}
                className="grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#4f8ef7]"
              >
                <span
                  aria-hidden="true"
                  className={`size-2.5 rounded-full border border-[#4f8ef7] ${index === activeIndex ? "bg-[#4f8ef7]" : "bg-white"
                    }`}
                />
              </button>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}