import { antonio } from "@/app/fonts";
import { email } from "../contact/contactDetails";
import Header from "./Header";
import InnerPageHero from "./InnerPageHero";

type Props = { title: string; sections: string[][]; review: string };

export default function LegalPage({ title, sections, review }: Props) {
  return (
    <>
      <Header />
      <main className="text-[#081437]">
        <InnerPageHero title={title} />
        <div className="mx-auto max-w-4xl px-6 pt-10 pb-16 lg:pt-14 lg:pb-40">
          <p className="mb-3 font-semibold text-[#326bc6]">Draft for review</p>
          {sections.map(([heading, text]) => (
            <section key={heading} className="mt-9">
              <h2 className={`${antonio.className} text-2xl font-bold uppercase`}>{heading}</h2>
              <p className="mt-3 leading-7 text-neutral-700">{text}</p>
            </section>
          ))}
          <p className="mt-8">For questions, email <a className="text-[#326bc6] underline" href={`mailto:${email}`}>{email}</a>.</p>
          <aside className="mt-10 border-l-4 border-[#4f8ef7] pl-5 text-sm leading-6">
            <strong>Pending client and legal review</strong>
            <p>{review}</p>
          </aside>
        </div>
      </main>
    </>
  );
}
