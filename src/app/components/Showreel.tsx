"use client";

import { Antonio } from "next/font/google";
import { useEffect, useId, useRef } from "react";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const marqueeWords = [
  "Graphic Design",
  "Branding",
  "Packaging",
  "Typography",
  "Motion",
  "Identity",
  "Print",
  "Digital",
];

type ShowreelProps = {
  videoSrc?: string;
};

export default function Showreel({ videoSrc }: ShowreelProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const id = useId();
  const circlePathId = `${id}-circle`;

  useEffect(() => {
    const hero = heroRef.current;
    const title = titleRef.current;
    if (!hero || !title) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;

    function updateTitle() {
      frame = null;
      if (!hero || !title) return;

      if (reducedMotion.matches) {
        title.style.setProperty("--title-x", "0px");
        return;
      }


  const scrollY = window.scrollY;
const heroTop = hero.getBoundingClientRect().top + scrollY;
const start = Math.max(0, heroTop - window.innerHeight * 0.6);
const progress = Math.min(
  1,
  Math.max(0, (scrollY - start) / window.innerHeight),
);

const maxOffset = Math.min(hero.clientWidth * 0.08, 100);
title.style.setProperty("--title-x", `${progress * maxOffset}px`);

    }

    function scheduleUpdate() {
      if (frame === null) frame = window.requestAnimationFrame(updateTitle);
    }

    updateTitle();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    reducedMotion.addEventListener("change", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  function openVideo() {
    dialogRef.current?.showModal();
    videoRef.current?.play().catch(() => {
      // Native controls remain available if the browser blocks playback.
    });
  }

  return (
    <section id="showreel" aria-labelledby={`${id}-title`} className="scroll-mt-20">
      <div
        ref={heroRef}
        className="relative isolate grid h-[390px] place-items-center overflow-hidden bg-black sm:h-[clamp(420px,38vw,600px)]"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center grayscale"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1800&q=80')",
          }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/70" />

        <h2
          ref={titleRef}
          id={`${id}-title`}
          className={`${antonio.className} pointer-events-none absolute left-0 -bottom-[0.17em] m-0 w-max select-none whitespace-nowrap text-left text-[clamp(6rem,16vw,16rem)] font-bold uppercase leading-none tracking-[-0.055em] text-white/55`}
          style={{ transform: "translate3d(var(--title-x, 0px), 0, 0)" }}
        >
          Videos
        </h2>

        <button
          type="button"
          aria-label="Play showreel video"
          aria-haspopup="dialog"
          onClick={openVideo}
          className="group relative z-10 grid size-40 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7] sm:size-44"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="showreel-ring pointer-events-none absolute inset-0 size-full"
          >
            <defs>
              <path
                id={circlePathId}
                d="M 90,90 m -72,0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0"
              />
            </defs>
            <text
              className={`${antonio.className} fill-white`}
              fontSize="16"
              fontWeight="700"
            >
              <textPath
                href={`#${circlePathId}`}
                textLength="444"
                lengthAdjust="spacing"
              >
                {"CREATIVE AGENCY · QURE VISTA · "}
              </textPath>
            </text>
          </svg>

          <span className="grid size-[4.5rem] place-items-center rounded-full border border-[#4f8ef7] bg-black/25 text-[#4f8ef7] transition-colors group-hover:bg-[#4f8ef7] group-hover:text-[#081437] sm:size-20">
            <svg aria-hidden="true" viewBox="0 0 32 32" className="ml-1 size-8 fill-current">
              <path d="M8 4.8c0-1.1 1.2-1.8 2.2-1.2l17 11.2a1.4 1.4 0 0 1 0 2.4L10.2 28.4c-1 .6-2.2-.1-2.2-1.2z" />
            </svg>
          </span>
        </button>
      </div>

      <div className="overflow-hidden bg-black text-white">
        <div className={`${antonio.className} showreel-ticker flex w-max`}>
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex min-w-[100vw] shrink-0 items-center justify-around whitespace-nowrap py-4 sm:py-5"
            >
              {marqueeWords.map((word) => (
                <li
                  key={word}
                  className="flex shrink-0 items-center gap-6 pl-6 text-lg font-bold uppercase leading-none sm:gap-8 sm:pl-8 sm:text-xl"
                >
                  {word}
                  <span aria-hidden="true" className="text-[#4f8ef7]">
                    ✳
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Qure Vista showreel"
        onClose={() => videoRef.current?.pause()}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-2xl bg-[#081437] p-0 text-white backdrop:bg-black/90"
      >
        <div className="relative grid aspect-video place-items-center">
          {videoSrc ? (
            <video
              ref={videoRef}
              src={videoSrc}
              controls
              playsInline
              preload="none"
              className="h-full w-full bg-black object-contain"
            />
          ) : (
            <p className="text-sm uppercase tracking-widest text-white/70">
              Showreel coming soon
            </p>
          )}

          <button
            type="button"
            aria-label="Close showreel"
            onClick={() => dialogRef.current?.close()}
            className="absolute right-3 top-3 grid size-10 cursor-pointer place-items-center rounded-full bg-black/75 text-xl text-white hover:bg-[#4f8ef7]"
          >
            ×
          </button>
        </div>
      </dialog>

      <style jsx>{`
        .showreel-ring {
          animation: showreel-spin 14s linear infinite;
        }

        .showreel-ticker {
          animation: showreel-ticker-right 24s linear infinite;
        }

        @keyframes showreel-spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes showreel-ticker-right {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .showreel-ring,
          .showreel-ticker {
            animation: none;
          }

          .showreel-ticker {
            width: 100%;
          }

          .showreel-ticker ul {
            width: 100%;
            min-width: 0;
            flex-wrap: wrap;
            row-gap: 0.75rem;
          }

          .showreel-ticker ul[aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}