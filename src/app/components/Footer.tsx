import Link from "next/link";
import { antonio } from "@/app/fonts";
import { address, businessHours, companyName, email, phoneHref, phoneNumber } from "../contact/contactDetails";
import { services } from "../services/catalog";
import BrandMark from "./BrandMark";
import SocialLinks from "./SocialLinks";
import Newsletter from "./Newsletter";
import CookieSettings from "./CookieSettings";

const legal = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms-and-conditions"],
  ["Cookie Policy", "/cookie-policy"],
];
const quickLinks = [
  ["Home", "/"], ["About Us", "/about"], ["Services", "/services"],
  ["Portfolio", "/portfolio"], ["Our Team", "/team"], ["Blog", "/blog"],
  ["Contact Us", "/contact"], ...legal.slice(0, 2),
];
const heading = `${antonio.className} mb-5 text-2xl font-bold uppercase text-white`;
const hover = "transition-colors hover:text-[#4f8ef7]";
const contact = [
  { icon: "M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0", text: address },
  { icon: "M3 4q0-1 2-1h3l2 5-3 2q2 5 7 7l2-3 5 2v3q0 2-2 2C11 21 3 13 3 4Z", text: phoneNumber, href: phoneHref },
  { icon: "M2 5h20v14H2z M2 6l10 8 10-8", text: email, href: `mailto:${email}` },
  { icon: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2", text: businessHours },
];

function FooterNav({ title, links }: { title: string; links: string[][] }) {
  return (
    <nav aria-label={`Footer ${title}`}>
      <h3 className={heading}>{title}</h3>
      <ul className="space-y-2.5">
        {links.map(([label, href]) => (
          <li key={href}><Link href={href} className={hover}>{label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

async function copyrightYear() {
  "use cache";
  return new Date().getUTCFullYear();
}

export default async function Footer() {
  const year = await copyrightYear();
  return (
    <footer className="bg-black text-white/70">
      <div className="mx-auto max-w-7xl px-6 pt-14 lg:pt-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1.15fr_1fr] lg:gap-6 xl:gap-10">
          <div>
            <Link href="/" aria-label="Qure Vista home" className="inline-block max-w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]">
              <BrandMark alt="Qure Vista graphic design agency logo" onDarkBackground className="h-auto w-44 max-w-full" sizes="176px" />
            </Link>
            <p className="mt-3 max-w-sm leading-7">
              {companyName} is a UK graphic design agency creating logos, brand identities, packaging and social media designs that help businesses stand out across print and digital.
            </p>
            <div className="mt-5 flex gap-2">
              <SocialLinks className={`grid size-12 place-items-center rounded-full bg-[#171717] text-white ${hover}`} />
            </div>
          </div>
          <FooterNav title="Quick Links" links={quickLinks} />
          <FooterNav title="Our Services" links={services.map(({ title, id }) => [title, `/services/${id}`])} />
          <div>
            <h3 className={heading}>Contact</h3>
            <address className="space-y-4 not-italic">
              <p className="font-semibold text-white">{companyName}</p>
              {contact.map(({ text, href, icon }) => text && (
                <div key={text} className="flex gap-3">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-[#4f8ef7]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
                    <path d={icon} />
                  </svg>
                  {href ? <a href={href} className={hover}>{text}</a> : <span>{text}</span>}
                </div>
              ))}
            </address>
          </div>
        </div>
        <Newsletter />
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/15 py-8 pr-14 text-sm">
          <p>© {year} {companyName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {legal.map(([label, href]) => <Link key={href} href={href} className={hover}>{label}</Link>)}
            <CookieSettings />
          </div>
        </div>
      </div>
    </footer>
  );
}
