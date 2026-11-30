import Header from "../components/Header";
import Footer from "../components/Footer";

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main className="min-h-[60vh] bg-white pt-32 pb-20 text-[#081437]">
        <div className="mx-auto max-w-[1120px] px-6">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#4f8ef7]">
            <span className="block size-2 rounded-full bg-[#4f8ef7]" />
            Qure Vista
          </p>
          <h1 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Our <span className="text-[#4f8ef7]">Portfolio</span>
          </h1>
        </div>
      </main>
      <Footer />
    </>
  );
}
