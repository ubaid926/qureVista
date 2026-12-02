import type { Metadata } from "next";
import { Antonio } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { projects } from "./projects";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Design Portfolio | Qure Vista",
  description:
    "Explore Qure Vista’s design concepts for brand identity, packaging, editorial print, and social media campaigns.",
};

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main className="bg-white pt-[72px] text-[#081437] lg:pt-20">
        <section
          aria-labelledby="portfolio-title"
          className="mx-auto max-w-[1164px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20"
        >
          <p className={`${antonio.className} mb-4 flex items-center gap-2.5 text-sm font-bold uppercase tracking-wide`}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#4f8ef7]" />
            Qure Vista
          </p>
          <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-12">
            <h1
              id="portfolio-title"
              className={`${antonio.className} text-balance text-[clamp(2.25rem,7vw,5rem)] font-bold uppercase leading-[1.05] tracking-tight`}
            >
              Our <span className="text-[#326bc6]">Portfolio</span>
            </h1>
            <p className="max-w-[55ch] text-base leading-relaxed text-neutral-600 sm:text-lg">
              Explore how we approach brand identities, product packaging, editorial layouts,
              and digital campaigns through a selection of design concepts.
            </p>
          </div>
        </section>

        <section aria-labelledby="portfolio-projects" className="bg-[#081437] text-white">
          <div className="mx-auto max-w-[1164px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
            <h2 id="portfolio-projects" className={`${antonio.className} text-3xl font-bold uppercase sm:text-4xl`}>
              Project Concepts
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-6">
              {projects.map(({ id, category, title, description, image }) => (
                <li key={id} className="min-w-0 overflow-hidden rounded-xl border border-white/20 bg-white/5">
                  <div className="relative aspect-[4/3] bg-white/10 sm:aspect-[16/10]">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 1164px) 350px, (min-width: 1024px) calc((100vw - 7rem) / 3), (min-width: 640px) calc((100vw - 5rem) / 2), calc(100vw - 2rem)"
                      className="object-cover grayscale"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className={`${antonio.className} text-sm font-bold uppercase tracking-wide text-[#a4c3ff]`}>
                      {category}
                    </p>
                    <h3 className={`${antonio.className} mt-2 text-2xl font-bold uppercase leading-tight`}>
                      {title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-slate-200">{description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:mt-9">
              <a
                href="#contact"
                className={`${antonio.className} inline-flex min-h-12 items-center justify-center rounded-full bg-[#4f8ef7] px-6 text-center font-bold uppercase text-[#081437] transition-colors hover:bg-[#8bb3ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}
              >
                Discuss Your Project
              </a>
              <Link
                href="/services"
                className={`${antonio.className} inline-flex min-h-12 items-center justify-center rounded-full border border-[#8bb3ff] px-6 text-center font-bold uppercase text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
