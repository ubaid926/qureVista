import type { Metadata } from "next";
import { Antonio } from "next/font/google";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "About Qure Vista | Graphic Design Studio",
  description:
    "Get to know Qure Vista, a graphic design studio for brand identity, packaging, print, and digital campaigns.",
};

const processSteps = [
  {
    title: "Discover",
    description:
      "We start with your goals, your audience, and where the design will be seen. Together, we define what the work needs to communicate.",
  },
  {
    title: "Design",
    description:
      "We explore type, colour, imagery, and layout, then refine the chosen direction with your feedback.",
  },
  {
    title: "Deliver",
    description:
      "We prepare artwork in the formats you need, from print-ready files to graphics sized for your digital channels.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="bg-white pt-[72px] text-[#081437] lg:pt-20">
        <section
          aria-labelledby="about-title"
          className="mx-auto grid max-w-[1164px] gap-6 px-4 py-10 sm:gap-8 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:py-20 xl:gap-16 xl:py-24"
        >
          <div className={`${antonio.className} min-w-0`}>
            <p className="mb-4 flex items-center gap-2.5 text-sm font-bold uppercase tracking-wide">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[#4f8ef7]" />
              About Qure Vista
            </p>
            <h1
              id="about-title"
              className="max-w-[18ch] text-balance text-[clamp(2rem,6.7vw,3.75rem)] font-bold uppercase leading-[1.08] tracking-tight [overflow-wrap:anywhere] lg:text-[clamp(3.25rem,5.7vw,5rem)]"
            >
              Design that makes your <span className="text-[#326bc6]">brand recognisable</span>
            </h1>
          </div>

          <div className="min-w-0 max-w-[60ch] space-y-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
            <p>
              Qure Vista is a graphic design studio. We create visual identities, packaging,
              print materials, and digital graphics that give brands a consistent look wherever
              people find them.
            </p>
            <p>
              Whether you&apos;re launching a product or refreshing an established brand, we design
              around what you want people to notice, understand, and remember.
            </p>
            <Link
              href="/#portfolio"
              className={`${antonio.className} inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#4f8ef7] px-6 text-center text-base font-bold uppercase text-[#081437] transition-colors hover:bg-[#6da2fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#326bc6] sm:w-auto`}
            >
              View Our Work
            </Link>
          </div>
        </section>

        <section aria-labelledby="process-title" className="bg-[#081437] text-white">
          <div className="mx-auto max-w-[1164px] px-4 py-10 sm:px-8 sm:py-14 lg:py-20">
            <h2 id="process-title" className={`${antonio.className} text-3xl font-bold uppercase sm:text-4xl`}>
              How We Work
            </h2>
            <ol className="mt-6 grid gap-3 sm:gap-4 lg:mt-8 lg:grid-cols-3">
              {processSteps.map(({ title, description }) => (
                <li
                  key={title}
                  className="grid min-w-0 content-start gap-2 rounded-xl border border-white/20 bg-white/5 p-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-5 sm:p-5 lg:grid-cols-1 lg:gap-3 xl:p-6"
                >
                  <h3 className={`${antonio.className} text-2xl font-bold uppercase text-[#8bb3ff]`}>
                    {title}
                  </h3>
                  <p className="leading-relaxed text-slate-200">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
