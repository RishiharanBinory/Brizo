"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatedAnchor } from "./AnimatedButton";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/#rooms" },
  {label: "Our Story",href: "/about"},
  {label: "Activites",href: "/#nearby"},
  { label: "FAQ", href: "/#faq" },
  {label: "Offers", href:"/events-offers"},
  { label: "Contact Us", href: "/contact" },
];

const ROOMS_URL = "/#rooms";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  const pathname = usePathname();

  // Use a light navbar on separate pages
  const solidNavbar = scrolled || pathname !== "/";

  // Detect page scrolling
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Synchronise selected navigation link with the URL
  useEffect(() => {
    const updateActiveLink = () => {
      const currentLink =
        window.location.pathname + window.location.hash;

      setActiveLink(currentLink);
    };

    updateActiveLink();

    window.addEventListener(
      "hashchange",
      updateActiveLink
    );

    window.addEventListener(
      "popstate",
      updateActiveLink
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        updateActiveLink
      );

      window.removeEventListener(
        "popstate",
        updateActiveLink
      );
    };
  }, [pathname]);

  // Handle navigation selection
  function handleNavigation(href: string) {
    setActiveLink(href);
    setOpen(false);
  }

  return (
    <header
      className={`brizo-site-navbar fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidNavbar
          ? "bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 md:px-8 lg:gap-5">

        {/* Logo and hotel name */}
        <Link
          href="/"
          onClick={() => handleNavigation("/")}
          className="flex min-w-0 items-center gap-3"
        >
          <Image
            src="/images/logo/logo.png"
            alt="Brizo Paradiso Hotel"
            width={200}
            height={80}
            priority
            className="h-[45px] w-auto shrink-0 object-contain sm:h-[50px] md:h-[60px]"
          />

          {/* Hotel name and location */}
          <div
            className={`flex flex-col transition-colors duration-300 ${
              solidNavbar
                ? "text-navy"
                : "text-white [text-shadow:0_2px_5px_rgba(0,0,0,0.6)]"
            }`}
          >
            <span className="text-[16px] font-semibold leading-tight sm:text-[19px] lg:text-[22px]">
              Brizo Paradiso Hotel
            </span>

            <span className="mt-1 text-[11px] font-medium leading-tight sm:text-[12px] lg:text-[14px]">
              Polhena Beach, Sri Lanka
            </span>
          </div>
        </Link>

        {/* Desktop navigation links */}
        <nav
          className={`hidden items-center gap-5 text-[15px] font-medium xl:flex ${
            solidNavbar
              ? "text-navy"
              : "text-white"
          }`}
        >
          {LINKS.map((link) => {
            const isActive = activeLink === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() =>
                  handleNavigation(link.href)
                }
                aria-current={
                  isActive
                    ? link.href === "/contact"
                      ? "page"
                      : "location"
                    : undefined
                }
                className="group relative whitespace-nowrap py-2"
              >
                {/* Navigation label */}
                <span>{link.label}</span>

                {/* Animated underline */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    solidNavbar
                      ? "bg-navy"
                      : "bg-white"
                  } ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Book Now and mobile menu */}
        <div className="flex shrink-0 items-center gap-3">

          {/* Desktop animated Book Now button */}
          <AnimatedAnchor
            href={
              pathname === "/"
                ? "#rooms"
                : ROOMS_URL
            }
            label="Book Now"
            onClick={() =>
              handleNavigation(ROOMS_URL)
            }
            className="hidden sm:inline-flex"
          />

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={
              open ? "Close menu" : "Open menu"
            }
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() =>
              setOpen((previous) => !previous)
            }
            className={`flex h-10 w-10 items-center justify-center rounded-full xl:hidden ${
              solidNavbar
                ? "bg-black/5 text-navy"
                : "bg-white/15 text-white backdrop-blur"
            }`}
          >
            {open ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation menu */}
      {open && (
        <nav
          id="mobile-navigation"
          className="mx-5 mb-4 rounded-2xl bg-white p-4 shadow-lg xl:hidden"
        >
          {LINKS.map((link) => {
            const isActive = activeLink === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() =>
                  handleNavigation(link.href)
                }
                aria-current={
                  isActive
                    ? link.href === "/contact"
                      ? "page"
                      : "location"
                    : undefined
                }
                className="group block rounded-lg px-3 py-3 text-[16px] font-medium text-navy transition-colors hover:bg-cream"
              >
                <span className="relative inline-block pb-1">

                  {link.label}

                  {/* Mobile underline */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-navy transition-transform duration-300 motion-reduce:transition-none ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
              </Link>
            );
          })}

          {/* Mobile animated Book Now button */}
          <AnimatedAnchor
            href={
              pathname === "/"
                ? "#rooms"
                : ROOMS_URL
            }
            label="Book Now"
            onClick={() =>
              handleNavigation(ROOMS_URL)
            }
            className="mt-3 flex w-full"
          />
        </nav>
      )}
    </header>
  );
}