import Link from "next/link";
import Header from "./components/Header";
import { antonio } from "./fonts";

export const metadata = { title: "Page Not Found | Qure Vista", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <div className="px-5 pt-36 pb-20 text-center text-[#081437]">
          <h1 className={`${antonio.className} mb-6 text-5xl font-bold uppercase`}>Page Not Found</h1>
          <p>We couldn’t find the page you requested.</p>
          <Link className="mt-5 inline-block font-semibold text-[#326bc6] underline" href="/">Return to the homepage</Link>
        </div>
      </main>
    </>
  );
}
