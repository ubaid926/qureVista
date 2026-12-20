import { absolute, pageSeo } from "../../seo";
import type { Metadata } from "next";
import { antonio } from "@/app/fonts";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import Header from "../../components/Header";
import InnerPageHero from "../../components/InnerPageHero";
import { news } from "../news";
import { articles, relatedArticles } from "../catalog";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

function getPost(slug: string) {
  const replacement = articles.find(article => article.previousSlug === slug && article.publication);
  if (replacement) permanentRedirect(`/blog/${replacement.slug}`);
  const post = articles.find(article => article.slug === slug);
  if (!post) notFound();
  return post;
}

export function generateStaticParams() {
  // Resolve known unpublished URLs before streaming so they return HTTP 404.
  return news.flatMap(({ slug, previousSlug }) => [{ slug }, { slug: previousSlug }]);
}

export const instant = false;

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const post = getPost((await params).slug);
  const { publication, description, image, imageAlt } = post;
  const title = post.title.length <= 47 ? post.title + " | Qure Vista" : post.title;
  return pageSeo(`/blog/${post.slug}`, title, description, {
    index: !!publication, article: publication, image: image.src, alt: imageAlt,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const post = getPost((await params).slug);
  const { publication } = post;
  const related = relatedArticles(post);
  const jsonLd = publication && {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    articleSection: post.category,
    author: { "@type": "Person", name: publication.author },
    publisher: { "@type": "Organization", "@id": absolute("/#organisation"), name: "Qure Vista", logo: absolute("/qurevista-logo.png") },
    datePublished: publication.datePublished,
    image: absolute(post.image.src),
    mainEntityOfPage: absolute(`/blog/${post.slug}`),
  };

  return (
    <>
      <Header />
      <main className="bg-white text-[#081437]">
        <InnerPageHero title={post.title} parent="Blog" />
        <article lang="en-GB" className="mx-auto max-w-[1200px] px-5 sm:px-8">
          {jsonLd && (
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
          )}
          <header className="grid items-center gap-7 border-b border-slate-200 pt-3 pb-9 lg:grid-cols-2 lg:gap-12 lg:pt-7 lg:pb-14">
            <div>
              <p className={`${antonio.className} flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#2456a3]`}>
                <span aria-hidden="true" className="size-1.5 rounded-full bg-[#4f8ef7]" />
                {post.category}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-600">
                {publication ? (
                  <>
                    <span>By {publication.author}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={publication.datePublished}>{publication.displayDate}</time>
                  </>
                ) : post.draft && (
                  <>
                    <span className="rounded-full bg-blue-50 px-3 py-1 font-medium text-[#2456a3]">Draft preview</span>
                    <span>Author pending</span>
                    <span>Publication date pending</span>
                  </>
                )}
              </div>
            </div>
            <Image
              src={post.image}
              alt={post.imageAlt}
              loading="lazy"
              sizes="(min-width: 1200px) 544px, (min-width: 1024px) 46vw, 100vw"
              className="h-auto w-full rounded-2xl sm:rounded-3xl"
            />
          </header>

          <div className="grid items-start gap-10 py-10 sm:py-14 lg:grid-cols-[16rem_minmax(0,43rem)] lg:justify-between lg:gap-14 lg:py-16">
            <nav aria-label="In this article" className="hidden lg:sticky lg:top-28 lg:block">
              <p className={`${antonio.className} text-xl font-bold uppercase`}>In this article</p>
              <ol className="mt-5 space-y-4 border-l-2 border-[#4f8ef7] pl-5 text-sm leading-normal text-slate-600">
                {post.sections.map(({ heading }, index) => (
                  <li key={heading}>
                    <a href={`#section-${index + 1}`} className="transition-colors hover:text-[#2456a3] hover:underline">{heading}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mx-auto max-w-[43rem] text-base leading-[1.8] text-slate-700 sm:text-lg">
              <p className="text-xl leading-relaxed text-[#081437] sm:text-2xl">{post.intro}</p>
              {post.sections.map(({ heading, paragraphs, subheading, details, bullets }, index) => (
                <section key={heading} id={`section-${index + 1}`} className="mt-10 scroll-mt-28 space-y-5">
                  <h2 className={`${antonio.className} text-3xl font-bold uppercase leading-tight text-[#081437] sm:text-4xl`}>{heading}</h2>
                  {paragraphs.map(text => <p key={text}>{text}</p>)}
                  {subheading && (
                    <h3 className={`${antonio.className} pt-2 text-2xl font-bold leading-snug text-[#2456a3]`}>{subheading}</h3>
                  )}
                  {details?.map(text => <p key={text}>{text}</p>)}
                  {bullets && (
                    <ul className="list-disc space-y-3 rounded-2xl bg-slate-50 py-6 pr-6 pl-10 marker:text-[#326bc6]">
                      {bullets.map(text => <li key={text}>{text}</li>)}
                    </ul>
                  )}
                </section>
              ))}
              <Link href="/blog" className={`${antonio.className} mt-10 inline-flex min-h-14 items-center gap-3 rounded-full bg-[#4f8ef7] px-7 text-base font-bold uppercase text-[#081437] transition-colors hover:bg-[#8bb3ff]`}>
                <span aria-hidden="true">←</span> Back to All Articles
              </Link>
            </div>
          </div>
        </article>

        {related.length > 0 && <section aria-labelledby="related-title" className="bg-slate-50">
          <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14">
            <h2 id="related-title" className={`${antonio.className} text-4xl font-bold uppercase sm:text-5xl`}>
              Related <span className="text-[#326bc6]">Articles</span>
            </h2>
            <div className="mt-7 grid gap-8 lg:grid-cols-2">
              {related.map(article => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="group grid grid-cols-[35%_1fr] items-center gap-4 rounded-xl sm:gap-6"
                >
                  <Image src={article.image} alt={article.imageAlt} sizes="(min-width: 1024px) 200px, 35vw" className="h-auto w-full rounded-xl" />
                  <div>
                    <p className="text-sm text-[#2456a3]">{article.category}</p>
                    <h3 className={`${antonio.className} mt-1 text-xl font-bold uppercase leading-tight transition-colors group-hover:text-[#326bc6] sm:text-2xl`}>
                      {article.title} <span aria-hidden="true">↗</span>
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>}
      </main>
    </>
  );
}
