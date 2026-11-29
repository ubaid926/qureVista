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
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Team />
        <Showreel />
        <Testimonials />
        <Blog />
        <Clients />
      </main>
      <Footer />
    </>
  );
}
