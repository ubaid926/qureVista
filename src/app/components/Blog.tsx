"use client";

import { Antonio } from "next/font/google";
import { useId, useState } from "react";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const posts = [
  {
    id: 1,
    title: "5 Brand Identity Trends Dominating 2025",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
    day: "22",
    month: "Apr",
    category: "Branding",
  },
  {
    id: 2,
    title: "Corporate Identity Mockup Graphic Design",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
    day: "21",
    month: "Apr",
    category: "Design",
  },
  {
    id: 3,
    title: "How to Furnish and Decorate a Creative Agency",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    day: "20",
    month: "Apr",
    category: "Studio",
  },
  {
    id: 4,
    title: "The Art of Packaging: Why Less Is Always More",
    image: "https://images.unsplash.com/photo-1612203985729-70726954388c?w=800&q=80",
    day: "18",
    month: "Apr",
    category: "Packaging",
  },
  {
    id: 5,
    title: "Social Media Design: What Makes Thumbs Stop",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80",
    day: "15",
    month: "Apr",
    category: "Social",
  },
  {
    id: 6,
    title: "Motion Graphics: The Future of Brand Campaigns",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&q=80",
    day: "12",
    month: "Apr",
    category: "Motion",
  },
];

const PER_PAGE = 3;

export default function Blog() {
  const [page, setPage] = useState(0);
  const id = useId();
  const headingId = `${id}-heading`;
  const cardsId = `${id}-cards`;
  const cutoutId = `${id}-cutout`;

  const totalPages = Math.ceil(posts.length / PER_PAGE);
  const visiblePosts = posts.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  return (
    <section
      id="blog"
      aria-labelledby={headingId}
      className="scroll-mt-20 overflow-hidden bg-white pb-16 pt-10 lg:pb-20 lg:pt-12"
    >
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id={cutoutId} clipPathUnits="objectBoundingBox">
            <path
              d="M .055 0 H .945 Q 1 0 1 .046
                 V .77 Q 1 .815 .945 .815
                 H .895 Q .785 .815 .785 .917
                 V .954 Q .785 1 .73 1
                 H .055 Q 0 1 0 .954
                 V .046 Q 0 0 .055 0 Z"
            />
          </clipPath>
        </defs>
      </svg>


      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <header className={`${antonio.className} mb-6 text-center`}>
          <p className="mb-2 flex items-center justify-center gap-1.5 text-xs font-bold uppercase">
            <span aria-hidden="true" className="size-1 rounded-full bg-[#4f8ef7]" />
            Our Blog
          </p>

          <h2
            id={headingId}
            className="text-[clamp(2.25rem,5.8vw,4.5rem)] font-bold uppercase leading-none text-[#081437]"
          >
            Latest <span className="text-[#4f8ef7]">News</span>
          </h2>
        </header>

        <div
          id={cardsId}
          className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 min-[600px]:grid-cols-3 lg:gap-5"
        >
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="group relative isolate aspect-[193/228] rounded-[clamp(10px,1.5vw,22px)]"
            >
              <div
                className="absolute inset-0 overflow-hidden bg-[#081437]"
                style={{ clipPath: `url("#${cutoutId}")` }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-cover bg-center grayscale motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
                  style={{ backgroundImage: `url("${post.image}")` }}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent"
                />
              </div>

              <h3
                className={`${antonio.className} absolute bottom-[7%] left-[5.5%] right-[24%] text-[clamp(0.875rem,2.15vw,1.65rem)] font-bold uppercase leading-[1.35] text-white`}
              >
                {post.title}
              </h3>

              <div className="absolute bottom-[2%] right-[2.5%] grid aspect-square w-[16%] place-items-center rounded-full bg-black text-[#4f8ef7] transition-colors duration-300 group-hover:bg-[#4f8ef7] group-hover:text-[#081437]">
                <span
                  className={`${antonio.className} absolute inset-0 flex flex-col items-center justify-center gap-0.5 leading-none transition-opacity duration-200 group-hover:opacity-0`}
                >
                  <span className="text-[clamp(0.75rem,1.8vw,1.5rem)] font-bold">
                    {post.day}
                  </span>
                  <span className="text-[clamp(0.5rem,0.9vw,0.7rem)] font-semibold text-white">
                    {post.month}
                  </span>
                </span>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[44%] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <path d="M6 18 18 6M8 6h10v10" />
                </svg>
              </div>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-3 flex justify-center">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Blog page ${index + 1}`}
                aria-controls={cardsId}
                aria-current={index === page ? "page" : undefined}
                onClick={() => setPage(index)}
                className="grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#4f8ef7]"
              >
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full border border-[#4f8ef7] ${
                    index === page ? "bg-[#4f8ef7]" : "bg-transparent"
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