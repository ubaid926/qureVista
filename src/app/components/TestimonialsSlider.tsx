"use client";

import { antonio } from "@/app/fonts";
import Image from "next/image";
import { useId } from "react";
import type { Testimonial } from "./testimonialsConfig";
import { useCardCarousel } from "./useCardCarousel";

export default function TestimonialsSlider({
  cards,
  googleReviewsUrl,
}: {
  cards: Testimonial[];
  googleReviewsUrl: string | null;
}) {
  const id = useId();
  const carousel = useCardCarousel(cards.length, { autoplay: 4000, visibility: 0.35 });
  const cutoutId = `${id}-card-cutout`;

  return (
    <section
      id="testimonials"
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-20 overflow-hidden bg-white pb-3 pt-20 sm:pb-4 lg:pb-5 lg:pt-24"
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
        <header className="mb-6 text-center sm:mb-8">
          <p className={`${antonio.className} mb-2 flex items-center justify-center gap-2.5 text-base font-bold uppercase leading-none tracking-[0.04em] text-black`}>
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#4f8ef7]" />
            Client Reviews
          </p>

          <h2
            id={`${id}-heading`}
            className={`${antonio.className} text-balance text-[clamp(2rem,5.5vw,4.25rem)] font-bold uppercase leading-none text-black lg:text-[clamp(2.65rem,4.8vw,4.25rem)]`}
          >
            What Our <span className="text-[#4f8ef7]">Clients Say</span> About Qure Vista
          </h2>

          <p className="mx-auto mt-3 max-w-[700px] text-base leading-[1.5] text-slate-600">
            Trusted by UK startups and growing businesses for logo design, branding, packaging and social media design.
          </p>
        </header>

        <div
          {...carousel.viewportProps}
          id={`${id}-track`}
          aria-label="Client testimonials"
          className={`${carousel.viewportClass} relative focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#4f8ef7]`}
        >
          <div className={carousel.trackClass} {...carousel.trackProps}>
            {carousel.slots().map(({ slot, index, hidden }) => {
              const testimonial = cards[index];
              return (
                <figure
                  key={slot}
                  inert={hidden}
                  className="relative flex min-h-[240px] w-full shrink-0 flex-col justify-between sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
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

                    <p className="text-sm leading-[1.45] wrap-anywhere text-slate-600">
                      {testimonial.quote}
                    </p>
                  </blockquote>

                  <figcaption className="relative flex min-h-[70px] items-center py-3 pl-[31%] pr-4">
                    <div className="absolute bottom-2 left-[3.5%] grid size-12 place-items-center overflow-hidden rounded-full bg-slate-100 text-xs font-bold text-slate-500">
                      {testimonial.image ? (
                        <Image
                          src={testimonial.image}
                          alt={testimonial.approved
                            ? testimonial.imageAlt?.trim() || `${testimonial.fullName}, ${testimonial.role} of ${testimonial.company}, Qure Vista client`
                            : ""}
                          unoptimized={!testimonial.approved}
                          fill
                          sizes="48px"
                          draggable={false}
                          className="pointer-events-none size-full object-cover"
                        />
                      ) : (
                        <span aria-hidden="true">—</span>
                      )}
                    </div>

                    <cite className="min-w-0 wrap-anywhere not-italic">
                      <span className={`${antonio.className} block text-sm font-bold uppercase text-[#081437]`}>
                        {testimonial.fullName}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-600">
                        {testimonial.role}, {testimonial.company}
                      </span>
                    </cite>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        {cards.length > 1 && (
          <div className="mt-3 flex justify-center">
            {Array.from({ length: cards.length }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to testimonial ${index + 1}`}
                aria-controls={`${id}-track`}
                aria-current={index === carousel.index ? "true" : undefined}
                onClick={() => carousel.goTo(index)}
                className="grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#4f8ef7]"
              >
                <span
                  aria-hidden="true"
                  className={`size-2.5 rounded-full border border-[#4f8ef7] ${index === carousel.index ? "bg-[#4f8ef7]" : "bg-white"}`}
                />
              </button>
            ))}
          </div>
        )}

        {googleReviewsUrl && (
          <div className="mt-4 flex justify-center">
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${antonio.className} inline-flex min-h-14 items-center justify-center rounded-full bg-[#4f8ef7] px-7 text-center font-bold uppercase text-black transition-colors hover:bg-[#6da2fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]`}
            >
              Read More Reviews
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
