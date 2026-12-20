import { staticSeo } from "../seo";
import LegalPage from "../components/LegalPage";

export const metadata = staticSeo("/privacy-policy", false);

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        ["Getting a quote","When you submit the project inquiry form, our website uses Resend to email Qure Vista your name, reply address, project details, submission time and any service you select. Please leave out sensitive details that we don’t need to discuss the work."],
        ["How we use enquiries","We use the information you send to understand your brief, discuss design options and respond to your request. If you share artwork, include only material you have permission to share."],
        ["Newsletter and browsing","The newsletter form checks your email address in the browser. Subscriptions are currently unavailable. Cookie Settings lets you decide whether to allow embedded YouTube videos and, when available, Google Analytics for measuring site usage. Social links open external sites with their own privacy policies."],
        ["Your information","You can contact us to ask what information we hold about you, request a correction or deletion, or raise a concern. You can also raise a data protection concern with the UK Information Commissioner’s Office."],
      ]}
      review="Confirm the controller’s identity and address, lawful bases, retention periods, hosting and email providers, recipients, international transfers and applicable rights. Update this notice before enabling subscriptions."
    />
  );
}
