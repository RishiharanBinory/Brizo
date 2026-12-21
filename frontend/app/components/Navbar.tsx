
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { BOOKING_URL } from "./booking";

const LINKS = [
  { label: "Rooms", href: "#rooms" },
  { label: "About", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Beaches", href: "#beaches" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () =>
      setScrolled(window.scrollY > 50);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 md:px-10 lg:gap-6">

        {/* Logo and hotel name */}
        <a
          href="#top"
          onClick={() => setOpen(false)}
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
              scrolled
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
        </a>

        {/* Desktop navigation links */}
        <nav
          className={`hidden items-center gap-6 text-[15px] font-medium lg:flex xl:gap-8 ${
            scrolled ? "text-black" : "text-white"
          }`}
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap opacity-90 transition-opacity hover:opacity-60"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Booking and mobile menu buttons */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={BOOKING_URL}
            className={`hidden whitespace-nowrap rounded-full px-6 py-3 text-[14px] font-semibold transition-colors sm:inline-flex ${
              scrolled
                ? "bg-navy text-white hover:bg-navy/80"
                : "bg-white text-navy hover:bg-cream"
            }`}
          >
            Book Now
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className={`flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${
              scrolled
                ? "bg-black/5 text-black"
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

      {/* Mobile menu */}
      {open && (
        <div className="mx-5 mb-4 rounded-2xl bg-white p-4 shadow-lg lg:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-[16px] font-medium text-black hover:bg-cream"
            >
              {link.label}
            </a>
          ))}

          <a
            href={BOOKING_URL}
            onClick={() => setOpen(false)}
            className="mt-3 block w-full rounded-full bg-navy px-5 py-3 text-center font-semibold text-white"
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}
