import { staticSeo } from "../seo";
import { antonio } from "@/app/fonts";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import InnerPageHero from "../components/InnerPageHero";
import { services } from "../services/catalog";
import ProjectInquiry from "./ProjectInquiry";
import StudioSlideshow from "./StudioSlideshow";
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

        <div className="bg-linear-to-br from-[#455e89] to-[#354c73] py-8 sm:py-14">
          <div className="mx-auto grid w-[92%] max-w-[1300px] rounded-[28px] bg-[#08152E] p-3 text-white shadow-[0_18px_42px_rgba(3,12,33,0.4)] sm:p-5 min-[56rem]:grid-cols-[49%_51%]">
            <section
              aria-labelledby="phone-title"
              className="relative isolate flex min-h-[min(105vw,42rem)] min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-7 min-[56rem]:min-h-0 min-[56rem]:p-[min(2vw,1.75rem)]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-linear-to-t from-[#040d29]/95 via-[#040d29]/75 via-35% to-[#040d29]/10 to-60% sm:via-25% sm:to-45%"
              />

              <div className="flex items-start justify-between gap-2">
                <Image
                  src="/qurevista-logo-white.png"
                  alt="Qure Vista"
                  width={1320}
                  height={960}
                  sizes="(max-width: 540px) 20vw, 108px"
                  className="h-auto w-[23%] max-w-[108px]"
                />
                <Link
                  href="/services"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3 text-[13px] backdrop-blur-md transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-4 sm:text-base lg:text-lg"
                >
                  Explore our services
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
                    <path d="M3 21 20 4M6 4h14v14" />
                  </svg>
                </Link>
              </div>

              <div className="text-center">
                <h2 id="phone-title" className={`${antonio.className} text-[min(10vw,3.75rem)] leading-tight font-bold uppercase min-[56rem]:text-[min(4.3vw,3.75rem)]`}>
                  Call the Studio
                </h2>
                <a
                  href={phoneHref}
                  className="mt-2 inline-flex min-h-11 items-center gap-3 rounded-sm text-[min(6vw,1.75rem)] font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 sm:mt-4 min-[56rem]:text-[min(2.1vw,1.75rem)]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-[1.35em]">
                    <path d="M5 3h4l2 5-2.5 1.5a13 13 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2C10.16 21 3 13.84 3 5a2 2 0 0 1 2-2Z" />
                  </svg>
                  {phoneNumber}
                </a>
                <StudioSlideshow />
              </div>
            </section>

            <section aria-labelledby="inquiry-title" className="min-w-0 self-center px-1 pt-8 pb-3 sm:px-4 sm:py-8 min-[56rem]:py-6 min-[56rem]:pl-[min(3.6vw,3.25rem)]">
              <h2 id="inquiry-title" className={`${antonio.className} text-[min(10.5vw,4rem)] leading-[1.1] font-bold uppercase min-[56rem]:text-[min(4.6vw,4rem)]`}>
                Project <span className="text-[#5795FF]">Enquiry</span>
              </h2>
              <p className="mt-3 max-w-[28em] leading-snug text-pretty text-slate-100 sm:text-lg xl:text-xl">
                If you have a deadline, budget range or reference links, include them in your enquiry.
              </p>
              <ProjectInquiry email={email} services={services.map(({ title }) => title)} />
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
