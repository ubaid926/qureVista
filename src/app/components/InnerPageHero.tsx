import JsonLd from "./JsonLd";
import { absolute, siteUrl } from "../seo";
import { Poppins } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import studio from "@/assets/banners/studio.webp";
import "./InnerPageHero.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["600", "800"] });
const parents = { Services: "/services", Blog: "/blog" };

type Props = { title: string; parent?: keyof typeof parents };

function Chevron() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="3">
      <path d="m5 2 6 6-6 6" />
    </svg>
  );
}

export default function InnerPageHero({ title, parent }: Props) {
  return (
    <section className={`inner-hero ${poppins.className}`} aria-labelledby="page-heading">
      {siteUrl && <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", item: absolute("/") },
          ...(parent ? [{ name: parent, item: absolute(parents[parent]) }] : []),
          { name: title },
        ].map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
      }} />}
      <div className="inner-hero-scene">
        <Image src={studio} alt="" fill sizes="100vw" preload className="object-cover object-center" />
      </div>
      <h1 id="page-heading" data-length={title.length > 30 ? "long" : title.length > 14 ? "medium" : "short"}>
        {title}
      </h1>
      <span aria-hidden="true" className="inner-hero-line" />
      <nav aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <Chevron />
        {parent && (
          <>
            <Link href={parents[parent]}>{parent}</Link>
            <Chevron />
          </>
        )}
        <span aria-current="page">{title}</span>
      </nav>
    </section>
  );
}
