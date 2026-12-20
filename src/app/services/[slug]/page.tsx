import { guides } from "../guides";
import { pageSeo } from "../../seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { antonio } from "@/app/fonts";
import Header from "../../components/Header";
import InnerPageHero from "../../components/InnerPageHero";
import { services } from "../catalog";

const briefing = {
  "logo-branding": "Tell us your business name, audience and where the logo will appear. Share any colours, symbols or type styles you want to keep. If you are renaming the business, confirm the exact spelling, capitalisation and whether a trading description needs to appear alongside the new name.",
  "business-cards-stationery": "List the items you need, the contact details for each version and any paper sizes or print specifications from your supplier. If branches share a layout, mark which details are common to all offices and which need to change. Include a sample of your current stationery.",
  "flyers-posters-print": "Share your copy, images, preferred size and print deadline. Tell us where people will see the design and what you want them to do next. For a regular event, flag the dates and prices that will change so the next edition can be updated without disturbing the layout.",
  "packaging-label-design": "Send the packaging dimensions or printer’s dieline, product variants and approved label copy. Include any barcode and mandatory text. A photograph of the current pack beside its nearest alternatives can help explain which details you want shoppers to notice first on the shelf.",
  "social-media-design": "Tell us which platforms you use, the formats you need and how many posts or stories are in the campaign. Share the destination link, approved offer wording and any photography that must appear. Identify seasonal dates and the final day an offer can run.",
  "website-ui-ux-design": "Describe the tasks visitors need to complete, the screens involved and any existing brand guidelines or wireframes. If you have a live site, point out where visitors get stuck. A few anonymised support questions can help explain the problem more clearly than a screenshot alone.",
};

type Props = { params: Promise<{ slug: string }> };

async function getService({ params }: Props) {
  const { slug } = await params;
  const service = services.find(({ id }) => id === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata(props: Props) {
  const service = await getService(props);
  return pageSeo(`/services/${service.id}`, `${service.title} | Qure Vista UK`, service.description);
}

export function generateStaticParams() {
  return services.map(({ id }) => ({ slug: id }));
}

export default async function ServicePage(props: Props) {
  const service = await getService(props);
  return (
    <>
      <Header />
      <main className="text-[#081437]">
        <InnerPageHero title={service.title} parent="Services" />
        <div className="mx-auto max-w-[1164px] px-6 pt-10 pb-16 lg:pt-14 lg:pb-40">
          <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-700">{service.description}</p>
          {guides[service.id].map(([heading, body]) => (
            <section key={heading} className="mt-10 max-w-2xl">
              <h2 className={`${antonio.className} text-3xl font-bold uppercase`}>{heading}</h2>
              <p className="mt-3 leading-7 text-neutral-700">{body}</p>
            </section>
          ))}
          <h2 className={`${antonio.className} mt-10 text-3xl font-bold uppercase`}>What to include in your brief</h2>
          <p className="mt-3 max-w-2xl leading-7 text-neutral-700">{briefing[service.id as keyof typeof briefing]}</p>
          <Link href="/contact" className={`${antonio.className} mt-7 inline-flex min-h-14 items-center rounded-full bg-[#4f8ef7] px-7 font-bold uppercase transition-colors hover:bg-[#8bb3ff]`}>
            Get a Free Quote
          </Link>
        </div>
      </main>
    </>
  );
}
