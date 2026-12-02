"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Antonio } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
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
    if (!isHome) return;

    const handleScroll = () => {
      const hero = document.getElementById("home");
      const threshold = hero ? Math.max(hero.offsetHeight - 80, 0) : 120;
      setScrolled(window.scrollY >= threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHome]);

  return (
    <HeaderBar
      key={pathname}
      pathname={pathname}
      useLightBar={!isHome || scrolled}
    />
  );
}

function HeaderBar({ pathname, useLightBar }: { pathname: string; useLightBar: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setMenuOpen(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();
      menuButtonRef.current?.focus();
    }
  };

  return (
    <header
      onKeyDown={handleKeyDown}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${useLightBar
          ? "border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md"
          : "border-white/15 bg-[#07152d]/30 backdrop-blur-sm"
        }`}
    >
      <div
        className={`mx-auto flex w-full max-w-[1168px] items-center justify-between gap-4 px-4 transition-[height] duration-300 sm:px-6 ${useLightBar ? "h-[72px] lg:h-[80px]" : "h-[72px] lg:h-[100px]"
          }`}
      >
        <Link
          href="/"
          aria-label="Qure Vista home"
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7] sm:gap-2.5"
        >
          <BrandMark
            darkText={useLightBar}
            className="size-9 shrink-0 transition-colors duration-300 sm:size-10"
          />
          <span
            className={`${antonio.className} whitespace-nowrap text-xl font-bold uppercase tracking-tight transition-colors duration-300 sm:text-2xl ${useLightBar ? "text-[#081437]" : "text-white"
              }`}
          >
            Qure{" "}
            <span className={useLightBar ? "text-[#4f8ef7]" : "text-[#6495FF]"}>
              Vista
            </span>
          </span>
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className={`grid size-11 shrink-0 place-items-center rounded-md border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f8ef7] lg:hidden ${useLightBar
              ? "border-slate-200 text-[#081437]"
              : "border-white/25 text-white"
            }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-6"
          >
            <path d={menuOpen ? "m6 6 12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`absolute inset-x-0 top-full max-h-[calc(100dvh-73px)] overflow-y-auto overscroll-contain border-b border-slate-200 bg-white px-4 py-2 shadow-lg sm:px-6 lg:static lg:block lg:max-h-none lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${menuOpen ? "block" : "hidden"
            }`}
        >
          <ul
            className={`${antonio.className} mx-auto max-w-[1120px] text-base font-bold uppercase tracking-[0.06em] lg:flex lg:items-center lg:gap-5 xl:gap-7 xl:text-lg`}
          >
            {navItems.map(({ id, label, href }) => {
              const isActive = pathname === href;
              const desktopColor = useLightBar
                ? "lg:text-[#081437] lg:hover:text-[#4f8ef7]"
                : "lg:text-white lg:hover:text-[#5787FF]";
              const activeDesktopColor = useLightBar
                ? "lg:text-[#4f8ef7]"
                : "lg:text-[#5787FF]";

              return (
                <li key={id}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeMenu}
                    className={`flex min-h-11 items-center whitespace-nowrap rounded-md px-3 transition-colors focus-visible:outline-2 focus-visible:outline-[#4f8ef7] lg:px-0 ${isActive
                        ? `bg-blue-50 text-blue-700 lg:bg-transparent ${activeDesktopColor}`
                        : `text-[#081437] hover:bg-slate-50 lg:hover:bg-transparent ${desktopColor}`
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
