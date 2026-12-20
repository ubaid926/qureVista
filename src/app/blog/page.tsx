import { staticSeo } from "../seo";
import { antonio } from "@/app/fonts";
import NewsCard from "../components/NewsCard";
import Header from "../components/Header";
import InnerPageHero from "../components/InnerPageHero";
import { articles } from "./catalog";

export const metadata = staticSeo("/blog", articles.some(post => !!post.publication));

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="bg-white text-[#081437]">
        <InnerPageHero title="Blog" />
        <p className="mx-auto max-w-3xl px-6 py-9 text-center text-base leading-relaxed text-neutral-600 sm:py-12 sm:text-lg">
          Practical ideas from the studio on building visual identities, preparing artwork for print,
          and designing campaigns that work across screens.
        </p>

        <section aria-labelledby="blog-articles" className="bg-slate-50 text-[#081437]">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 lg:px-6 lg:py-20">
            <h2 id="blog-articles" className={`${antonio.className} text-3xl font-bold uppercase sm:text-4xl`}>
              Articles
            </h2>
            {articles.length === 0 && <p className="mt-6">There are no published articles yet.</p>}
            <div className="mt-6 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-5">
              {articles.map(post => <NewsCard key={post.slug} post={post} />)}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
