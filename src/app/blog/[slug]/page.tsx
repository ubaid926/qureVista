import type { Metadata } from "next";
import { Antonio } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { posts } from "../posts";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

function getPost(slug: string) {
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) notFound();
  return post;
}

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export const instant = false;

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const post = getPost((await params).slug);
  return {
    title: `${post.title} | Qure Vista`,
    description: post.summary,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const post = getPost((await params).slug);

  return (
    <>
      <Header />
      <main className="bg-white px-4 pt-[72px] text-[#081437] sm:px-8 lg:pt-20">
        <article className="mx-auto max-w-4xl py-8 sm:py-12 lg:py-16">
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-[#2456a3] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#326bc6]"
          >
            <span aria-hidden="true">←</span> Back to blog
          </Link>
          <p className={`${antonio.className} mt-5 text-sm font-bold uppercase tracking-wide text-[#326bc6]`}>{post.category}</p>
          <h1 className={`${antonio.className} mt-3 text-balance text-[clamp(2.25rem,7vw,4.75rem)] font-bold uppercase leading-[1.1] tracking-tight [overflow-wrap:anywhere]`}>
            {post.title}
          </h1>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-neutral-600">{post.summary}</p>

          <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-xl bg-[#081437] sm:mt-8 sm:aspect-[21/9]">
            <Image
              src={post.image}
              alt=""
              fill
              sizes="(min-width: 960px) 896px, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2rem)"
              className="object-cover grayscale"
            />
          </div>

          <div className="mt-8 max-w-[65ch] space-y-7 sm:mt-10">
            {post.sections.map(({ heading, body }) => (
              <div key={heading}>
                <h2 className={`${antonio.className} text-2xl font-bold uppercase leading-tight sm:text-3xl`}>{heading}</h2>
                <p className="mt-3 leading-relaxed text-neutral-700 sm:text-lg">{body}</p>
              </div>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
