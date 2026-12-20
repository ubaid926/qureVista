"use client";

import { antonio } from "@/app/fonts";
import Link from "next/link";
import { useId } from "react";
import { services } from "../services/catalog";
import { useCardCarousel } from "./useCardCarousel";

export default function Services() {
  const carousel = useCardCarousel(services.length, { autoplay: 3160 });
  const id = useId();
  const headingId = `${id}-heading`;
  const gridId = `${id}-grid`;
  const cutoutId = `${id}-card-cutout`;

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
          {...carousel.viewportProps}
          aria-label="Service cards"
          className={`${carousel.viewportClass} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]`}
        >
          <div className={carousel.trackClass} {...carousel.trackProps}>
            {carousel.slots().map(({ slot, index, hidden }) => {
              const service = services[index];
              const { homepage } = service;
              const Title = hidden ? "p" : "h3";
              return (
                <article
                  key={slot}
                  inert={hidden}
                  className="group relative isolate min-h-[205px] min-w-0 shrink-0 basis-full px-7 pb-[60px] pt-8 sm:basis-[calc((100%-1rem)/2)] lg:min-h-[225px] lg:basis-[calc((100%-2rem)/3)]"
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
                    href={`/services/${service.id}`}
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
        </div>

        <div
          role="group"
          aria-label="Service navigation"
          className="mt-3 flex items-center justify-center"
        >
          {services.map((service, index) => (
            <button
              key={service.id}
              type="button"
              onClick={() => carousel.goTo(index)}
              aria-controls={gridId}
              aria-label={`Go to service ${index + 1}`}
              aria-pressed={index === carousel.index}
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
