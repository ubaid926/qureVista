import type { Metadata } from "next";
import { Antonio } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { posts } from "./posts";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Design Blog | Qure Vista",
  description: "Practical notes from Qure Vista on brand identity, packaging, print, and digital design.",
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="bg-white pt-[72px] text-[#081437] lg:pt-20">
        <section aria-labelledby="blog-title" className="mx-auto max-w-[1164px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
          <p className={`${antonio.className} mb-4 flex items-center gap-2.5 text-sm font-bold uppercase tracking-wide`}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#4f8ef7]" />
            Qure Vista Blog
          </p>
          <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-12">
            <h1 id="blog-title" className={`${antonio.className} text-balance text-[clamp(2.25rem,7vw,5rem)] font-bold uppercase leading-[1.05] tracking-tight`}>
              Design <span className="text-[#326bc6]">Notes</span>
            </h1>
            <p className="max-w-[55ch] text-base leading-relaxed text-neutral-600 sm:text-lg">
              Practical ideas from the studio on building visual identities, preparing artwork for print,
              and designing campaigns that work across screens.
            </p>
          </div>
        </section>

        <section aria-labelledby="blog-articles" className="bg-[#081437] text-white">
          <div className="mx-auto max-w-[1164px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
            <h2 id="blog-articles" className={`${antonio.className} text-3xl font-bold uppercase sm:text-4xl`}>
              Articles
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-6">
              {posts.map(({ slug, title, image, category, summary }) => (
                <li key={slug} className="min-w-0">
                  <Link
                    href={`/blog/${slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/20 bg-white/5 transition-colors hover:border-[#8bb3ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8bb3ff]"
                  >
                    <div className="relative aspect-[16/10] bg-white/10">
                      <Image
                        src={image}
                        alt=""
                        fill
                        sizes="(min-width: 1164px) 350px, (min-width: 1024px) calc((100vw - 7rem) / 3), (min-width: 640px) calc((100vw - 5rem) / 2), calc(100vw - 2rem)"
                        className="object-cover grayscale"
                      />
                    </div>
                    <div className="flex grow flex-col gap-3 p-5 sm:p-6">
                      <p className={`${antonio.className} text-sm font-bold uppercase tracking-wide text-[#a4c3ff]`}>{category}</p>
                      <h3 className={`${antonio.className} text-2xl font-bold uppercase leading-tight`}>{title}</h3>
                      <p className="leading-relaxed text-slate-200">{summary}</p>
                      <span aria-hidden="true" className="mt-auto pt-1 text-sm font-semibold text-[#a4c3ff] group-hover:underline">
                        Read article <span>↗</span>
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
