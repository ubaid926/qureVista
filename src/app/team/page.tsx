import { staticSeo } from "../seo";
import { antonio } from "@/app/fonts";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import InnerPageHero from "../components/InnerPageHero";
import { team } from "./members";

export const metadata = staticSeo("/team");

export default function TeamPage() {
  return (
    <>
      <Header />
      <main className="bg-white text-[#081437]">
        <InnerPageHero title="Our Team" />
        <p className="mx-auto max-w-3xl px-6 py-9 text-center text-base leading-relaxed text-neutral-600 sm:py-12 sm:text-lg">
          Our team brings together creative direction and specialists in branding, packaging,
          motion, and print. We collaborate from the first brief to the files you take into production.
        </p>

        <section aria-labelledby="team-profiles" className="bg-[#081437] text-white">
          <div className="mx-auto max-w-[1164px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
            <h2 id="team-profiles" className={`${antonio.className} text-3xl font-bold uppercase sm:text-4xl`}>
              Meet the Creatives
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-6">
              {team.map(({ id, name, role, image, imageAlt, bio }) => (
                <li key={id} className="min-w-0 overflow-hidden rounded-xl border border-white/20 bg-white/5">
                  <div className="relative aspect-[5/4] bg-white/10">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1164px) 350px, (min-width: 1024px) calc((100vw - 7rem) / 3), (min-width: 640px) calc((100vw - 5rem) / 2), calc(100vw - 2rem)"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className={`${antonio.className} text-2xl font-bold uppercase leading-tight`}>{name}</h3>
                    <p className="mt-1 text-sm font-semibold text-[#a4c3ff]">{role}</p>
                    <p className="mt-3 leading-relaxed text-slate-200">{bio}</p>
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
                href="/portfolio"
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
