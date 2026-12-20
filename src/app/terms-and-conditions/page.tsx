import { staticSeo } from "../seo";
import LegalPage from "../components/LegalPage";

export const metadata = staticSeo("/terms-and-conditions", false);

export default function Page() {
  return (
    <LegalPage
      title="Terms & Conditions"
      sections={[
        ["Using this website","Use the portfolio, articles and service descriptions to explore our design work. Before reusing an illustration, logo, photograph or other artwork, check who holds the rights and ask for any permission you need."],
        ["Requesting a quote","Tell us which design services you need and when you plan to launch. Asking for a free quote does not place an order. Check that the scope, fees, deadlines, file formats and revision rounds are agreed in writing before work begins."],
        ["Artwork and approvals","Tell us about any restrictions on the images, fonts and brand assets you supply. Agree the rights to the finished work and source files in your project terms. Check names, contact details and print specifications before approving artwork."],
        ["External sites","Our social links take you to other websites. Review their terms and privacy information when using those services."],
      ]}
      review="Confirm the contracting entity, payment and cancellation terms, consumer rights, intellectual property, liability and governing law with a legal adviser."
    />
  );
}
