"use client";
import { Antonio } from "next/font/google";
import { useId, useRef, useState } from "react";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});
const projects = [
  {
    id: 1,
    category: "Brand Identity",
    title: "Luxe Noir Branding",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&q=80",
    wide: false,
  },
  {
    id: 2,
    category: "Packaging",
    title: "Product Design",
    image: "https://images.unsplash.com/photo-1612203985729-70726954388c?w=900&q=80",
    wide: true, // featured / centre card
  },
  {
    id: 3,
    category: "Print Design",
    title: "Editorial Layout",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
    wide: false,
  },
  {
    id: 4,
    category: "Social Media",
    title: "Campaign Graphics",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80",
    wide: false,
  },
  {
    id: 5,
    category: "Packaging",
    title: "Luxury Packaging",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    wide: false,
  },
];

export default function Portfolio() {
  const [active, setActive] = useState(() =>
    Math.max(0, projects.findIndex((project) => project.wide)),
  );
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cutoutId = `${id}-cutout`;

  const projectCount = projects.length;

  const project = projects[active];
const [slide, setSlide] = useState<-1 | 0 | 1>(0);

function move(direction: -1 | 1) {
  if (slide !== 0) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setActive((current) => (current + direction + projectCount) % projectCount);
    return;
  }

  setSlide(direction);
}

function finishSlide() {
  if (slide === 0) return;

  setActive((current) => (current + slide + projectCount) % projectCount);
  setSlide(0);
}

  return (
    <section
      id="portfolio"
      aria-labelledby={`${id}-heading`}
      className="overflow-hidden bg-white pb-9 pt-12 text-black"
    >
      <div className={`${antonio.className} mb-7 px-5 text-center`}>
        <p className="mb-2.5 flex items-center justify-center gap-1.5 text-sm font-bold uppercase">
          <span
            aria-hidden="true"
            className="size-1 rounded-full bg-[#4f8ef7]"
          />
          Projects
        </p>
        <h2
          id={`${id}-heading`}
          className="text-[clamp(2.5rem,5.6vw,4.5rem)] font-bold uppercase leading-none tracking-[-0.035em]"
        >
          Our <span className="text-[#4f8ef7]">Works</span>
        </h2>
      </div>

      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id={cutoutId} clipPathUnits="objectBoundingBox">
            <path d="
              M .024 0 H .976 Q 1 0 1 .042
              V .793 Q 1 .835 .976 .835
              H .957 Q .906 .835 .906 .926
              V .958 Q .906 1 .882 1
              H .024 Q 0 1 0 .958
              V .042 Q 0 0 .024 0 Z
            " />
          </clipPath>
        </defs>
      </svg>

      <div
        role="region"
        aria-label="Portfolio gallery"
        className="group/gallery relative"
      >
   <div
  onTransitionEnd={(event) => {
    if (event.target === event.currentTarget && event.propertyName === "transform") {
      finishSlide();
    }
  }}
  className={`relative left-1/2 grid w-max grid-cols-5 gap-4
    [--card-width:86vw] [--card-gap:1rem]
    sm:gap-5 sm:[--card-width:min(70vw,960px)] sm:[--card-gap:1.25rem]
    ${slide === 0 ? "transition-none" : "transition-transform duration-[450ms] ease-out"}`}
  style={{
    transform: `translateX(calc(-50% + ${-slide} * (var(--card-width) + var(--card-gap))))`,
  }}
>
  {[-2, -1, 0, 1, 2].map((offset) => {
    const index = (active + offset + projectCount) % projectCount;
    const item = projects[index];
    const isCenter = offset === 0;

            return (
              <article
              aria-hidden={isCenter ? undefined : true}
        key={offset}
className="group/card relative aspect-[16/10] w-[var(--card-width)] sm:aspect-[16/9]"
              >
                <div
                className="absolute inset-0 bg-cover bg-center grayscale motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover/card:scale-105 motion-safe:group-focus-within/card:scale-105"
                  style={
                    isCenter
                      ? { clipPath: `url("#${cutoutId}")` }
                      : undefined
                  }
                >
                  <div
                    key={item.id}
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover bg-center grayscale motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover/card:scale-105 motion-safe:group-focus-within/card:scale-105"
                    style={{ backgroundImage: `url("${item.image}")` }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
                  />
                </div>

                {isCenter && (
                  <>
                    <div
                      aria-live="polite"
                      className="absolute bottom-[8%] left-[5%] flex flex-col items-start"
                    >
                      <span className="inline-flex items-center gap-1.5 rounded-t-lg bg-white/80 px-2.5 py-1.5 text-xs text-black">
                        <span
                          aria-hidden="true"
                          className="size-2 rounded-full border border-[#4f8ef7]"
                        />
                        {item.category}
                      </span>
                      <h3
                        className={`${antonio.className} rounded-b-lg rounded-tr-lg bg-[#4f8ef7] px-3 py-2 text-base font-bold uppercase leading-tight sm:text-lg`}
                      >
                        {item.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      aria-label={`Preview ${item.title}`}
                      aria-haspopup="dialog"
                      onClick={() => dialogRef.current?.showModal()}
                      className="absolute bottom-[1.5%] right-[0.8%] grid aspect-square w-[7%] min-w-8 place-items-center rounded-full bg-[#4f8ef7] text-black transition-colors group-hover/card:bg-black group-hover/card:text-white focus-visible:bg-black focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ef7]"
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

                    {([-1, 1] as const).map((direction) => (
                      <button
                        key={direction}
                        type="button"
                        onClick={() => move(direction)}
                        aria-label={
                          direction === -1 ? "Previous project" : "Next project"
                        }
                        className={`absolute top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-[#4f8ef7] text-black transition-[opacity,background-color,color] group-hover/card:bg-black group-hover/card:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-10 [@media(hover:hover)]:pointer-events-none [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/gallery:pointer-events-auto [@media(hover:hover)]:group-hover/gallery:opacity-100 [@media(hover:hover)]:group-focus-within/gallery:pointer-events-auto [@media(hover:hover)]:group-focus-within/gallery:opacity-100 ${
                          direction === -1 ? "left-[2.3%]" : "right-[2.3%]"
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
                          className={`size-4 ${direction === -1 ? "rotate-180" : ""}`}
                        >
                          <path d="m9 6 6 6-6 6" />
                        </svg>
                      </button>
                    ))}
                  </>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-16 h-[34px] w-px bg-[#4f8ef7] sm:mt-[72px]"
      />

      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-preview-title`}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-auto rounded-xl bg-neutral-950 p-0 text-white backdrop:bg-black/80"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3">
          <h3 id={`${id}-preview-title`} className={`${antonio.className} text-xl`}>
            {project.title}
          </h3>
          <form method="dialog">
            <button
              aria-label="Close preview"
              className="grid size-10 place-items-center rounded-full text-2xl hover:bg-white/15"
            >
              ×
            </button>
          </form>
        </div>

        <img
          src={project.image}
          alt={project.title}
          className="max-h-[72dvh] w-full object-contain"
        />
      </dialog>
    </section>
  );
}
