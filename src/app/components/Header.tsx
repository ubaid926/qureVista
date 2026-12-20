"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { antonio } from "@/app/fonts";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { services } from "../services/catalog";
import BrandMark from "./BrandMark";
import "./NavbarQuote.css";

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
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <HeaderBar
      key={pathname}
      pathname={pathname}
      overInnerHero={!isHome && !scrolled}
      useLightBar={!isHome || scrolled}
    />
  );
}

function HeaderBar({ pathname, useLightBar, overInnerHero }: {
  pathname: string;
  useLightBar: boolean;
  overInnerHero: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const servicesItemRef = useRef<HTMLLIElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    if (!servicesOpen) return;

    const closeOnOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !servicesItemRef.current?.contains(event.target)) {
        setServicesOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [servicesOpen]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape") return;

    if (servicesOpen) {
      setServicesOpen(false);
      servicesButtonRef.current?.focus();
    } else if (menuOpen) {
      closeMenu();
      menuButtonRef.current?.focus();
    }
  };

  return (
    <header
      onKeyDown={handleKeyDown}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${useLightBar && !overInnerHero
          ? "border-slate-200/80 bg-white shadow-sm"
          : "border-transparent bg-transparent"
        }`}
    >
      <div
        className={`mx-auto flex h-[72px] w-full max-w-[1168px] items-center justify-between gap-4 px-4 sm:px-6 ${useLightBar ? "lg:h-20" : "lg:h-24"}`}
      >
        <Link
          href="/"
          aria-label="Qure Vista home"
          onClick={closeMenu}
          className="grid aspect-[3/2] w-[84px] shrink-0 place-items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f8ef7] lg:w-[100px]"
        >
          <BrandMark
            alt="Qure Vista graphic design agency logo"
            loading="eager"
            onDarkBackground={!useLightBar}
            sizes="(min-width: 1024px) 81px, 68px"
            className="h-auto w-[81%]"
          />
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => {
            setMenuOpen((open) => !open);
            setServicesOpen(false);
          }}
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
              const isActive = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
              const desktopColor = useLightBar
                ? "lg:text-[#081437] lg:hover:text-[#4f8ef7]"
                : "lg:text-white lg:hover:text-[#5787FF]";
              const activeDesktopColor = useLightBar
                ? "lg:text-[#4f8ef7]"
                : "lg:text-[#5787FF]";
              const navColor = isActive
                ? `bg-blue-50 text-blue-700 lg:bg-transparent ${activeDesktopColor}`
                : `text-[#081437] hover:bg-slate-50 lg:hover:bg-transparent ${desktopColor}`;
              const navLink = (
                <Link
                  href={href}
                  aria-current={isActive ? (pathname === href ? "page" : "location") : undefined}
                  onClick={closeMenu}
                  className={`flex min-h-11 items-center whitespace-nowrap rounded-md px-3 transition-colors focus-visible:outline-2 focus-visible:outline-[#4f8ef7] lg:px-0 ${navColor}`}
                >
                  {label}
                </Link>
              );

              if (id !== "services") return <li key={id}>{navLink}</li>;

              return (
                <li
                  key={id}
                  ref={servicesItemRef}
                  className="relative"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
                  }}
                >
                  <div className="grid grid-cols-[1fr_auto] lg:flex lg:items-center">
                    {navLink}
                    <button
                      ref={servicesButtonRef}
                      type="button"
                      aria-label="Services submenu"
                      aria-expanded={servicesOpen}
                      aria-controls="services-navigation"
                      onClick={() => setServicesOpen((open) => !open)}
                      className={`grid size-11 cursor-pointer place-items-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#4f8ef7] lg:w-7 ${navColor}`}
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`size-4 ${servicesOpen ? "rotate-180" : ""}`}
                      >
                        <path d="m5 8 5 5 5-5" />
                      </svg>
                    </button>
                  </div>
                  <ul
                    id="services-navigation"
                    hidden={!servicesOpen}
                    className="mb-2 rounded-lg border border-slate-200 bg-white p-1.5 text-sm normal-case tracking-normal text-[#081437] lg:absolute lg:top-full lg:left-0 lg:mb-0 lg:max-h-[calc(100dvh-6rem)] lg:w-64 lg:overflow-y-auto lg:shadow-lg"
                  >
                    {services.map((service) => (
                      <li key={service.id}>
                        <Link
                          href={`/services/${service.id}`}
                          onClick={closeMenu}
                          className="flex min-h-11 items-center rounded-md px-3 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-[#4f8ef7]"
                        >
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
            <li className="my-2 flex pl-3 lg:my-0 lg:pl-4 xl:pl-2">
              <a
                href="/contact/"
                onClick={closeMenu}
                className={`navbar-quote${useLightBar ? "" : " navbar-quote-on-dark"}`}
              >
                GET A FREE QUOTE
                <svg
                  aria-hidden="true"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#5795FF"
                  strokeWidth="2"
                >
                  <path d="M4 20 20 4M5 4h15v15" />
                </svg>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
