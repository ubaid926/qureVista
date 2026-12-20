import { staticSeo } from "../seo";
import { antonio } from "@/app/fonts";
import Link from "next/link";
import Header from "../components/Header";
import InnerPageHero from "../components/InnerPageHero";
import Gallery from "./Gallery";

export const metadata = staticSeo("/portfolio");

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main className="bg-white text-[#081437]">
        <InnerPageHero title="Portfolio" />
        <p className="mx-auto max-w-3xl px-6 py-9 text-center text-base leading-relaxed text-neutral-600 sm:py-12 sm:text-lg">
          Explore how we approach brand identities, product packaging, editorial layouts,
          and digital campaigns through a selection of design concepts.
        </p>

        <section aria-labelledby="portfolio-projects" className="bg-[#081437] text-white">
          <div className="mx-auto max-w-[1164px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
            <h2 id="portfolio-projects" className={`${antonio.className} text-3xl font-bold uppercase sm:text-4xl`}>
              Project Concepts
            </h2>
            <Gallery />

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
    </>
  );
}
