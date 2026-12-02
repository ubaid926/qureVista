import type { Metadata } from "next";
import { Antonio } from "next/font/google";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { services } from "../services/catalog";
import ProjectInquiry from "./ProjectInquiry";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const email = "info@qurevista.com";

export const metadata: Metadata = {
  title: "Contact Qure Vista | Graphic Design Studio",
  description: "Tell Qure Vista about your branding, packaging, print, or digital design project.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="bg-white pt-[72px] text-[#081437] lg:pt-20">
        <section aria-labelledby="contact-title" className="mx-auto max-w-[1164px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
          <p className={`${antonio.className} mb-4 flex items-center gap-2.5 text-sm font-bold uppercase tracking-wide`}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#4f8ef7]" />
            Qure Vista
          </p>
          <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-12">
            <h1 id="contact-title" className={`${antonio.className} text-balance text-[clamp(2.25rem,7vw,5rem)] font-bold uppercase leading-[1.05] tracking-tight`}>
              Contact <span className="text-[#326bc6]">Us</span>
            </h1>
            <p className="max-w-[55ch] text-base leading-relaxed text-neutral-600 sm:text-lg">
              Planning a brand refresh, a packaging launch, or new campaign graphics?
              Tell us what you have in mind so we can talk through what the project needs.
            </p>
          </div>
        </section>

        <div className="bg-[#081437]">
          <div className="mx-auto grid max-w-[1164px] gap-8 px-4 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-12 lg:py-20">
            <section aria-labelledby="email-title" className="min-w-0 text-white">
              <h2 id="email-title" className={`${antonio.className} text-3xl font-bold uppercase sm:text-4xl`}>
                Email the Studio
              </h2>
              <a
                href={`mailto:${email}`}
                className="mt-3 inline-flex min-h-11 max-w-full items-center rounded-sm text-base font-semibold text-[#a4c3ff] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8bb3ff] sm:text-lg"
              >
                <span className="min-w-0 [overflow-wrap:anywhere]">{email}</span>
              </a>
              <p className="mt-3 max-w-[40ch] leading-relaxed text-slate-200">
                If you have a deadline, budget range, or reference links, include them in your message.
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
      <Footer />
    </>
  );
}
