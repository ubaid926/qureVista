import { staticSeo } from "../seo";
import { antonio } from "@/app/fonts";
import Link from "next/link";
import Header from "../components/Header";
import InnerPageHero from "../components/InnerPageHero";
import { services } from "../services/catalog";
import ProjectInquiry from "./ProjectInquiry";
import { email, phoneHref, phoneNumber } from "./contactDetails";

export const metadata = staticSeo("/contact");

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="bg-white text-[#081437]">
        <InnerPageHero title="Contact Us" />
        <p className="mx-auto max-w-3xl px-6 py-9 text-center text-base leading-relaxed text-neutral-600 sm:py-12 sm:text-lg">
          Planning a brand refresh, a packaging launch, or new campaign graphics?
          Tell us what you have in mind so we can talk through what the project needs.
        </p>

        <div className="bg-[#081437]">
          <div className="mx-auto grid max-w-[1164px] gap-8 px-4 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-12 lg:py-20">
            <section aria-labelledby="phone-title" className="min-w-0 text-white">
              <h2 id="phone-title" className={`${antonio.className} text-3xl font-bold uppercase sm:text-4xl`}>
                Call the Studio
              </h2>
              <a
                href={phoneHref}
                className="mt-3 inline-flex min-h-11 max-w-full items-center rounded-sm text-base font-semibold text-[#a4c3ff] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8bb3ff] sm:text-lg"
              >
                {phoneNumber}
              </a>
              <p className="mt-3 max-w-[40ch] leading-relaxed text-slate-200">
                If you have a deadline, budget range, or reference links, include them in your inquiry.
              </p>
              <Link
                href="/services"
                className="mt-3 inline-flex min-h-11 items-center rounded-sm font-semibold text-[#a4c3ff] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8bb3ff]"
              >
                Explore our services <span aria-hidden="true" className="ml-2">↗</span>
              </Link>
            </section>

            <section aria-labelledby="inquiry-title" className="min-w-0 rounded-2xl bg-white p-4 sm:p-7 lg:p-8">
              <h2 id="inquiry-title" className={`${antonio.className} text-3xl font-bold uppercase sm:text-4xl`}>
                Project Inquiry
              </h2>
              <ProjectInquiry email={email} services={services.map(({ title }) => title)} />
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
