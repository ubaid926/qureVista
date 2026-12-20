import { staticSeo } from "./seo";
import { BusinessSchema } from "./components/JsonLd";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Team from "./components/Team";
import Showreel from "./components/Showreel";
import Testimonials from "./components/Testimonials";
import Blog from "./components/Blog";
import Clients from "./components/Clients";
import SectionDivider from "./components/SectionDivider";

export const metadata = staticSeo("/");

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <BusinessSchema />
        <Hero />
        <About />
        <SectionDivider compact />
        <Services />
        <SectionDivider paddingClassName="pb-0.5 sm:pb-1 sm:pt-[3px] lg:pb-1.5 lg:pt-[5px]" />
        <Portfolio />
        <SectionDivider compact />
        <Team />
        <Showreel />
        <Testimonials />
        <Blog />
        <Clients />
      </main>
    </>
  );
}
