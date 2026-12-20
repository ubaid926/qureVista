import { absolute, businessDescription, siteUrl } from "../seo";
import { companyName, email, phoneHref, socialUrls } from "../contact/contactDetails";

export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
  }} />;
}

export function BusinessSchema() {
  const street = process.env.VERIFIED_STREET_ADDRESS?.trim();
  const city = process.env.VERIFIED_ADDRESS_LOCALITY?.trim();
  const postcode = process.env.VERIFIED_POSTCODE?.trim();
  const address = street && city && postcode ? {
    "@type": "PostalAddress", streetAddress: street, addressLocality: city, postalCode: postcode, addressCountry: "GB",
  } : undefined;
  const entity = {
    "@type": address ? "LocalBusiness" : "Organization",
    "@id": absolute("/#organisation"), name: companyName, description: businessDescription,
    url: absolute("/"), logo: absolute("/qurevista-logo.png"),
    image: process.env.VERIFIED_BUSINESS_IMAGE && /^\/[\w./-]+$/.test(process.env.VERIFIED_BUSINESS_IMAGE)
      && !process.env.VERIFIED_BUSINESS_IMAGE.startsWith("//") ? absolute(process.env.VERIFIED_BUSINESS_IMAGE) : undefined,
    telephone: phoneHref.slice(4), email, address, areaServed: "GB",
    openingHours: address ? process.env.VERIFIED_OPENING_HOURS || undefined : undefined,
    sameAs: Object.values(socialUrls),
  };
  return <JsonLd data={{ "@graph": [entity, {
    "@type": "WebSite", "@id": absolute("/#website"), url: absolute("/"), name: companyName,
    inLanguage: "en-GB", publisher: siteUrl ? { "@id": entity["@id"] } : undefined,
  }] }} />;
}
