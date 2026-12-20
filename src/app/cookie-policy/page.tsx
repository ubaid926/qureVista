import { staticSeo } from "../seo";
import LegalPage from "../components/LegalPage";

export const metadata = staticSeo("/cookie-policy", false);

export default function Page() {
  return (
    <LegalPage
      title="Cookie Policy"
      sections={[
        ["Remembering your choice","We use a browser storage entry called qurevista.consent.v1 to remember your cookie preferences. It records your choices for optional services. This setting stays in this browser until you change it or clear site data. If storage is blocked, your choice may last only for the current page."],
        ["Optional video","Embedded YouTube videos are disabled by default. If a video is available and you allow it, opening the player connects to YouTube’s privacy-enhanced embed. YouTube may receive your IP address and browser information and use storage when you play a video."],
        ["Changing your choice","Open Cookie Settings in the footer to accept all, reject optional storage or change your video preference. Withdrawing permission stops the embedded player. Use your browser settings to clear any data already stored."],
        ["Optional analytics", "If enabled on this site, Google Analytics only loads with your permission. It uses cookies such as _ga to measure visits and page views. You can withdraw permission in Cookie Settings."],
        ["Other websites","Facebook, Instagram and LinkedIn open in a separate tab when you follow their links. Those websites manage their own cookies."],
      ]}
      review="Check the live hosting configuration, storage inventory, third-party cookies and expiry periods before publication and whenever integrations change."
    />
  );
}
