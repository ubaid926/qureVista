import { staticSeo } from "../seo";
import { antonio } from "@/app/fonts";
import Link from "next/link";
import Header from "../components/Header";
import InnerPageHero from "../components/InnerPageHero";
import { services } from "./catalog";

export const metadata = staticSeo("/services");

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="bg-white text-[#081437]">
        <InnerPageHero title="Services" />
        <p className="mx-auto max-w-3xl px-6 py-9 text-center text-base leading-relaxed text-neutral-600 sm:py-12 sm:text-lg">
          From a new brand identity to a product launch, we design the visuals you need
          to show up consistently on the shelf, in print, and on screen.
        </p>

        <section aria-labelledby="design-services" className="bg-[#081437] text-white">
          <div className="mx-auto max-w-[1164px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
            <h2 id="design-services" className={`${antonio.className} text-3xl font-bold uppercase sm:text-4xl`}>
              What We Design
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3">
              {services.map(({ id, title, description, icon }) => (
                <li id={id} key={id} className="min-w-0 scroll-mt-24 rounded-xl border border-white/20 bg-white/5 p-5 sm:p-6">
                  <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-[#4f8ef7]/15 text-[#a4c3ff]">
                    {icon}
                  </span>
                  <h3 className={`${antonio.className} mt-4 text-2xl font-bold uppercase leading-tight`}>
                    {title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-200">{description}</p>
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
                href="/#portfolio"
                className={`${antonio.className} inline-flex min-h-12 items-center justify-center rounded-full border border-[#8bb3ff] px-6 text-center font-bold uppercase text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white`}
              >
                View Our Work
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
