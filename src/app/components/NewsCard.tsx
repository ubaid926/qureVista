import { antonio } from "@/app/fonts";
import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import type { BlogArticle } from "../blog/catalog";

export type NewsCardPost = Pick<BlogArticle,
  "slug" | "title" | "summary" | "category" | "publication" | "cardImage" | "imageAlt"
>;

type NewsCardProps = {
  post: NewsCardPost;
  inCarousel?: boolean;
};

export default function NewsCard({ post, inCarousel = false }: NewsCardProps) {
  const cutoutId = useId();
  const { cardImage, publication } = post;
  const sizes = inCarousel
    ? "(min-width: 1280px) 400px, (min-width: 600px) 33vw, (min-width: 480px) 50vw, calc(100vw - 2rem)"
    : "(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 600px) 50vw, calc(100vw - 2rem)";

  return (
    <article
      className={`relative flex aspect-[193/228] w-full min-w-0 flex-col self-stretch ${inCarousel ? "min-[600px]:max-lg:aspect-auto" : ""}`}
    >
      <Link
        href={`/blog/${post.slug}`}
        aria-label={`Read: ${post.title}`}
        draggable={false}
        className="group relative isolate flex grow flex-col rounded-[clamp(10px,1.5vw,22px)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#4f8ef7]"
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
        <div
          className="relative flex grow flex-col justify-end bg-black pt-20 min-[600px]:max-lg:pt-14"
          style={{ clipPath: `url("#${cutoutId}")` }}
        >
          <Image
            src={cardImage}
            draggable={false}
            alt={post.imageAlt}
            fill
            sizes={sizes}
            className="absolute inset-0 h-full w-full origin-top object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105"
          />

          <div className="relative isolate px-[5.5%] pr-[23%] pb-[7%] text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-20 bottom-0 -z-10 bg-linear-to-b from-transparent via-black/70 via-[5rem] to-black/75 min-[600px]:max-lg:-top-14 min-[600px]:max-lg:via-[3.5rem]"
            />
            <p className={`${antonio.className} text-xs font-bold uppercase tracking-wide text-[#a4c3ff]`}>
              {post.category}
            </p>
            <h3 className={`${antonio.className} mt-1 text-[clamp(0.875rem,2.15vw,1.65rem)] font-bold uppercase leading-[1.35]`}>
              {post.title}
            </h3>
            <p className="mt-2 text-sm leading-snug text-slate-100">{post.summary}</p>
            <p className="mt-2 text-xs text-slate-200">
              {publication ? (
                <time dateTime={publication.datePublished}>{publication.displayDate}</time>
              ) : "Publication date pending"}
            </p>
            <span className={`${antonio.className} mt-2 inline-flex min-h-11 items-center rounded-full border border-white/45 bg-black/65 px-3 text-xs font-bold uppercase text-slate-200 transition-colors hover:bg-[#4f8ef7] hover:text-[#081437]`}>
              Read Article
            </span>
          </div>
        </div>

        <div aria-hidden="true" className="absolute bottom-[2%] right-[2.5%] grid aspect-square w-[16%] place-items-center rounded-full bg-black text-[#4f8ef7] transition-colors duration-300 group-hover:bg-[#4f8ef7] group-hover:text-[#081437] group-focus-within:bg-[#4f8ef7] group-focus-within:text-[#081437]">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-[44%]"
          >
            <path d="M6 18 18 6M8 6h10v10" />
          </svg>
        </div>
      </Link>
    </article>
  );
}
