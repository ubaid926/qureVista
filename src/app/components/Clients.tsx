import { antonio } from "@/app/fonts";
import Image from "next/image";

const tools = [
  { file: "adobe-illustrator", alt: "Adobe Illustrator logo" },
  { file: "adobe-photoshop", alt: "Adobe Photoshop logo" },
  { file: "adobe-indesign", alt: "Adobe InDesign logo" },
  { file: "figma", alt: "Figma logo" },
];

export default function ToolsStrip() {
  return (
    <section
      aria-labelledby="tools-heading"
      className="tools-strip overflow-hidden bg-white pb-10 pt-5 sm:pt-6 lg:pb-12 lg:pt-7"
    >
      <h2
        id="tools-heading"
        className={`${antonio.className} mb-7 text-center text-[clamp(2.25rem,5.8vw,4.5rem)] font-bold uppercase leading-none text-[#081437] lg:mb-10`}
      >
        Tools <span className="text-[#4f8ef7]">We Use</span>
      </h2>
      <div className="tools-track">
        {[0, 1, 2, 3].map((sequence) => (
          <div
            key={sequence}
            aria-hidden={sequence > 0 || undefined}
            className="tools-sequence"
          >
            {tools.map(({ file, alt }) => (
              <Image
                key={file}
                src={`/assets/tools/themed/${file}.svg`}
                alt={sequence === 0 ? alt : ""}
                width={256}
                height={256}
                loading="lazy"
                className="size-12 rounded-[17%] bg-[#5795FF] transition-[background-color,scale] duration-300 ease-in-out hover:bg-[#081437] motion-safe:hover:scale-[1.08] motion-reduce:transition-none sm:size-14 lg:size-16"
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
