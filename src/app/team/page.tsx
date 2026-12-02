import type { Metadata } from "next";
import { Antonio } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { team } from "./members";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Our Team | Qure Vista",
  description:
    "Meet the creative team behind Qure Vista’s brand identities, packaging, motion graphics, and print design.",
};

export default function TeamPage() {
  return (
    <>
      <Header />
      <main className="bg-white pt-[72px] text-[#081437] lg:pt-20">
        <section
          aria-labelledby="team-title"
          className="mx-auto max-w-[1164px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20"
        >
          <p className={`${antonio.className} mb-4 flex items-center gap-2.5 text-sm font-bold uppercase tracking-wide`}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#4f8ef7]" />
            Qure Vista
          </p>
          <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-12">
            <h1
              id="team-title"
              className={`${antonio.className} text-balance text-[clamp(2.25rem,7vw,5rem)] font-bold uppercase leading-[1.05] tracking-tight`}
            >
              Our <span className="text-[#326bc6]">Team</span>
            </h1>
            <p className="max-w-[55ch] text-base leading-relaxed text-neutral-600 sm:text-lg">
              Our team brings together creative direction and specialists in branding, packaging,
              motion, and print. We collaborate from the first brief to the files you take into production.
            </p>
          </div>
        </section>

        <section aria-labelledby="team-profiles" className="bg-[#081437] text-white">
          <div className="mx-auto max-w-[1164px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
            <h2 id="team-profiles" className={`${antonio.className} text-3xl font-bold uppercase sm:text-4xl`}>
              Meet the Creatives
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-6">
              {team.map(({ id, name, role, image, bio }) => (
                <li key={id} className="min-w-0 overflow-hidden rounded-xl border border-white/20 bg-white/5">
                  <div className="relative aspect-[5/4] bg-white/10">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 1164px) 350px, (min-width: 1024px) calc((100vw - 7rem) / 3), (min-width: 640px) calc((100vw - 5rem) / 2), calc(100vw - 2rem)"
                      className="object-cover object-[center_35%] grayscale"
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
      <Footer />
    </>
  );
}
