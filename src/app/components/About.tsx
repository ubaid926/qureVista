"use client";

import { Antonio } from "next/font/google";
import { useId, useRef } from "react";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const studioImage =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&q=85";

export default function About({ videoSrc }: { videoSrc?: string }) {
  const id = useId();
  const clipId = `${id}-photo-cutout`;
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <section
      id="about"
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 bg-white pb-10 pt-14 text-black sm:pb-12 sm:pt-16 lg:pb-12 lg:pt-24"
    >
      <div className="mx-auto grid max-w-[1164px] items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,42%)] lg:gap-12 xl:gap-16">
        <div>
          <p
            className={`${antonio.className} mb-4 flex items-center gap-2.5 text-base font-bold uppercase leading-none tracking-[0.04em] text-black`}
          >
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full bg-[#4f8ef7]"
            />
            About Us
          </p>
          <h2
            id={`${id}-title`}
          className={`${antonio.className} text-[clamp(2rem,7vw,4.5rem)] font-bold uppercase leading-[1.06] tracking-[-0.035em] lg:text-[clamp(3rem,5vw,4.5rem)]`}
          >
            <span className="block text-[#4f8ef7]">Crafting Brands</span>
            <span className="block">With Purpose</span>
          </h2>

          <p className="mt-5 max-w-[520px] text-base leading-[1.85] text-neutral-600">
            We are a graphic design studio obsessed with turning ideas into
            iconic visuals. From brand identities and packaging to social
            graphics and print, every pixel we place is built to make your
            business unmistakable — online and in the real world.
          </p>

          <div
          className={`${antonio.className} mt-6 flex flex-col items-start gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center sm:gap-4`}
          >
            <a
              href="#services"
              className="inline-flex min-h-14 min-w-[151px] items-center justify-center rounded-full bg-[#4f8ef7] px-7 font-bold uppercase text-black transition-colors hover:bg-[#6da2fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]"
            >
              Our Services
            </a>

            <a
              href="tel:+12345678910"
              className="group inline-flex items-center gap-3 text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-neutral-100 transition-colors group-hover:bg-blue-100">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-5"
                >
                  <path d="M5 3h4l2 5-2.5 1.5a13 13 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2C10.16 21 3 13.84 3 5a2 2 0 0 1 2-2Z" />
                </svg>
              </span>
              +1 234 567 8910
            </a>
          </div>
        </div>

        <div className="relative aspect-[451/376] w-full max-w-[451px] sm:justify-self-center lg:justify-self-end">
          <svg
            aria-hidden="true"
            width="0"
            height="0"
            className="pointer-events-none absolute"
          >
            <defs>
              <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                <path d="
                  M .048 0 H .952 Q 1 0 1 .058
                  V .942 Q 1 1 .952 1
                  H .234 Q .186 1 .186 .942
                  V .902 Q .186 .777 .083 .777
                  H .048 Q 0 .777 0 .719
                  V .058 Q 0 0 .048 0 Z
                " />
              </clipPath>
            </defs>
          </svg>

          <div
            className="absolute inset-0 bg-neutral-900"
            style={{ clipPath: `url(#${clipId})` }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center grayscale"
              style={{ backgroundImage: `url("${studioImage}")` }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/20"
            />
          </div>

          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => dialogRef.current?.showModal()}
          className={`${antonio.className} group absolute inset-x-0 bottom-0 h-[21%] min-h-11 cursor-pointer rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ef7]`}
          >
            <span className="absolute bottom-[11%] left-[2%] grid aspect-square w-[13.3%] place-items-center rounded-full bg-black text-white transition-colors group-hover:bg-[#4f8ef7] group-hover:text-black">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="ml-0.5 w-[39%]"
              >
                <path d="M8 5v14l12-7L8 5Z" />
              </svg>
            </span>

            <span className="absolute left-[23.3%] top-1/2 -translate-y-1/2 text-sm font-bold uppercase text-white transition-colors group-hover:text-[#8bb3ff] sm:text-lg">
              Watch Video
            </span>
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Qure Vista showreel"
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_1rem)] w-[calc(100%_-_1rem)] max-w-3xl overflow-y-auto rounded-xl bg-neutral-950 p-0 text-white backdrop:bg-black/80 sm:w-[calc(100%_-_2rem)] sm:rounded-2xl"
        onClose={() => dialogRef.current?.querySelector("video")?.pause()}
      >
        <div className="flex justify-end p-2">
          <button
            type="button"
            aria-label="Close video"
            onClick={() => dialogRef.current?.close()}
            className="grid size-10 place-items-center rounded-full text-2xl hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#4f8ef7]"
          >
            ×
          </button>
        </div>

        {videoSrc ? (
          <video src={videoSrc} controls playsInline className="block max-h-[calc(100dvh_-_5rem)] w-full bg-black object-contain" />
        ) : (
          <p className="grid aspect-video place-items-center px-6 text-neutral-300">
            Video coming soon
          </p>
        )}
      </dialog>
    </section>
  );
}