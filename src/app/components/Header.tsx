"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Antonio } from "next/font/google";
import { useEffect, useState } from "react";
import BrandMark from "./BrandMark";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const navItems = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "services", label: "Services", href: "/services" },
  { id: "portfolio", label: "Portfolio", href: "/portfolio" },
  { id: "team", label: "Team", href: "/team" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }

    const handleScroll = () => {
      const hero = document.getElementById("home");
      const threshold = hero ? hero.offsetHeight - 80 : 120;
      setScrolled(window.scrollY >= threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHome]);

  const useLightBar = !isHome || scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        useLightBar
          ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-white/15 bg-[#07152d]/30 backdrop-blur-xs"
      }`}
    >
      <div
        className={`mx-auto flex w-[calc(100%-3rem)] max-w-[1120px] items-center justify-between transition-all duration-300 ${
          useLightBar ? "h-[72px] lg:h-[80px]" : "h-[76px] lg:h-[100px]"
        }`}
      >
        <Link
          href="/"
          aria-label="Qure Vista home"
          className="flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7]"
        >
          <BrandMark
            darkText={useLightBar}
            className="size-10 shrink-0 transition-colors duration-300"
          />
          <span
            className={`${antonio.className} text-2xl font-bold uppercase tracking-tight transition-colors duration-300 ${
              useLightBar ? "text-[#081437]" : "text-white"
            }`}
          >
            Qure{" "}
            <span className={useLightBar ? "text-[#4f8ef7]" : "text-[#6495FF]"}>
              Vista
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation">
          <ul
            className={`${antonio.className} flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.06em] sm:gap-x-5 sm:text-sm lg:gap-x-7 lg:text-lg`}
          >
            {navItems.map(({ id, label, href }) => {
              const isActive = pathname === href;
              return (
                <li key={id}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`transition-colors duration-200 ${
                      isActive
                        ? useLightBar
                          ? "text-[#4f8ef7]"
                          : "text-[#5787FF]"
                        : useLightBar
                          ? "text-[#081437] hover:text-[#4f8ef7]"
                          : "text-white hover:text-[#5787FF]"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
