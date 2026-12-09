const clients = [
  { name: "awwwards.", style: "font-serif italic" },
  { name: "envato", style: "font-sans font-bold" },
  { name: "monday", style: "font-sans font-black" },
  { name: "pingdom", style: "font-sans font-bold" },
  { name: "Walmart", style: "font-sans font-black" },
  { name: "Dribbble", style: "font-sans font-bold" },
  { name: "Behance", style: "font-sans font-black" },
  { name: "Adobe", style: "font-serif italic font-bold" },
];

// Duplicate for seamless loop
const doubled = [...clients, ...clients];

export default function Clients() {
  return (
    <div className="overflow-hidden border-y border-slate-100 bg-white pb-10 pt-5 sm:pt-6 lg:pb-12 lg:pt-7">
      <div className="flex w-full animate-[clients-slide_16s_linear_infinite] [--logo-step:50%] sm:[--logo-step:33.333333%] lg:[--logo-step:20%] motion-reduce:animate-none">
        {doubled.map((client, i) => (
          <span
            key={i}
            aria-hidden={i >= clients.length ? true : undefined}
            className={`${client.style} flex shrink-0 basis-[var(--logo-step)] items-center justify-center whitespace-nowrap text-xl text-slate-300 transition-colors duration-300 hover:text-[#4f8ef7]`}
          >
            {client.name}
          </span>
        ))}
      </div>
    </div>
  );
}
