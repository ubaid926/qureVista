"use client";

import { useId, useSyncExternalStore } from "react";
import NewsCard, { type NewsCardPost } from "./NewsCard";
import { useCardCarousel } from "./useCardCarousel";

function subscribe(onChange: () => void) {
  const queries = ["(min-width: 480px)", "(min-width: 600px)"].map(q => window.matchMedia(q));
  queries.forEach(query => query.addEventListener("change", onChange));
  return () => queries.forEach(query => query.removeEventListener("change", onChange));
}

function columns() {
  return window.matchMedia("(min-width: 600px)").matches ? 3
    : window.matchMedia("(min-width: 480px)").matches ? 2 : 1;
}

export default function NewsCarousel({ posts }: { posts: NewsCardPost[] }) {
  const cardsId = useId();
  const carousel = useCardCarousel(posts.length, { fixedVisible: 3 });
  const perRow = useSyncExternalStore(subscribe, columns, () => 0);

  return (
    <>
      <div
        {...carousel.viewportProps}
        id={cardsId}
        aria-label="Latest articles"
        className={`${carousel.viewportClass} grid grid-cols-1 gap-3 focus-visible:outline-2 focus-visible:outline-[#4f8ef7] min-[480px]:grid-cols-2 min-[600px]:grid-cols-3 lg:gap-5`}
      >
        {/* Preserve the stacked mobile layout. Every row follows the same drag. */}
        {perRow === 0 ? posts.map((post, index) => (
          <div key={post.slug} className={index < 3 ? "contents" : "hidden"}>
            <NewsCard post={post} inCarousel />
          </div>
        )) : Array.from({ length: Math.ceil(3 / perRow) }, (_, row) => {
          const start = row * perRow;
          const visible = Math.min(perRow, 3 - start);
          return (
            <div key={row} className={visible === 1 ? "overflow-clip" : "col-span-full overflow-clip"}>
              <div className={`${carousel.trackClass} [--card-gap:0.75rem] lg:[--card-gap:1.25rem]`} {...carousel.trackProps}>
                {carousel.slots(visible, start).map(({ slot, index, hidden }) => (
                  <div
                    key={slot}
                    inert={hidden}
                    className="flex min-w-0 shrink-0 inert:[contain:size]"
                    style={{ width: `calc((100% - ${visible - 1} * var(--card-gap)) / ${visible})` }}
                  >
                    <NewsCard post={posts[index]} inCarousel />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">Article {carousel.index + 1} of {posts.length}</p>

      {posts.length > 1 && (
        <div className="mt-3 flex justify-center">
          {posts.map((post, index) => (
            <button
              key={post.slug}
              type="button"
              aria-label={`Go to article ${index + 1}`}
              aria-controls={cardsId}
              aria-current={index === carousel.index ? "true" : undefined}
              onClick={() => carousel.goTo(index)}
              className="grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#4f8ef7]"
            >
              <span
                aria-hidden="true"
                className={`size-2 rounded-full border border-[#4f8ef7] ${index === carousel.index ? "bg-[#4f8ef7]" : "bg-transparent"}`}
              />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
