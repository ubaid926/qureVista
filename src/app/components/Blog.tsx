import { antonio } from "@/app/fonts";
import Link from "next/link";
import { useId } from "react";
import { articles } from "../blog/catalog";
import NewsCarousel from "./NewsCarousel";

export default function Blog() {
  const headingId = useId();
  if (!articles.length) return null;

  return (
    <section
      id="blog"
      aria-labelledby={headingId}
      className="scroll-mt-20 overflow-hidden bg-white pb-5 pt-[13px] sm:pb-6 sm:pt-[17px] lg:pb-7 lg:pt-[21px]"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <header className="mb-6 text-center">
          <p className={`${antonio.className} mb-2 flex items-center justify-center gap-1.5 text-xs font-bold uppercase`}>
            <span aria-hidden="true" className="size-1 rounded-full bg-[#4f8ef7]" />
            Design Insights
          </p>

          <h2
            id={headingId}
            className={`${antonio.className} text-balance text-[clamp(2.25rem,5.8vw,4.5rem)] font-bold uppercase leading-none text-[#081437]`}
          >
            Latest Graphic Design <span className="text-[#4f8ef7]">Tips &amp; News</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[650px] text-base leading-normal text-neutral-600">
            Practical branding, logo design and social media tips from the Qure Vista team to help your business grow.
          </p>
        </header>

        <NewsCarousel
          posts={articles.map(({ slug, title, summary, category, publication, cardImage, imageAlt }) =>
            ({ slug, title, summary, category, publication, cardImage, imageAlt })
          )}
        />

        <div className="mt-4 text-center">
          <Link
            href="/blog/"
            className={`${antonio.className} inline-flex min-h-14 min-w-[151px] items-center justify-center rounded-full bg-[#4f8ef7] px-7 font-bold uppercase text-black transition-colors hover:bg-[#6da2fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]`}
          >
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
