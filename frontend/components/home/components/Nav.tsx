
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Beaches", href: "#beaches" },
  { label: "About", href: "#about" },
];

export function Nav({ onBook }: { onBook?: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`
        fixed inset-x-0 top-0 z-50
        transition-all duration-300
        ${
          scrolled
            ? "bg-white/95 shadow-sm backdrop-blur-md"
            : "bg-transparent"
        }
      `}
    >
      <div className="
        mx-auto flex max-w-7xl
        items-center justify-between
        gap-6 px-5 py-4 md:px-10
      ">

        {/* Hotel logo */}
        <a href="#top" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo/logo.png"
            alt="Brizo Paradiso Hotel"
            width={200}
            height={80}
            priority
            className="
              h-[45px] w-auto object-contain
              sm:h-[50px] md:h-[60px]
            "
          />
        </a>

        {/* Desktop navigation */}
        <nav
          className={`
            hidden items-center gap-8
            text-[15px] font-medium md:flex
            ${scrolled ? "text-black" : "text-white"}
          `}
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="
                whitespace-nowrap opacity-90
                transition-opacity
                hover:opacity-60
              "
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">

          {/* Desktop booking button */}
          <button
            onClick={onBook}
            className={`
              hidden whitespace-nowrap rounded-full
              px-6 py-3 text-[14px] font-semibold
              transition-colors sm:inline-flex
              ${
                scrolled
                  ? "bg-navy text-white hover:bg-navy/80"
                  : "bg-white text-navy hover:bg-cream"
              }
            `}
          >
            Book Now
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className={`
              flex h-10 w-10 items-center
              justify-center rounded-full md:hidden
              ${
                scrolled
                  ? "bg-black/5 text-black"
                  : "bg-white/15 text-white backdrop-blur"
              }
            `}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation menu */}
      {open && (
        <div className="
          mx-5 mb-4 rounded-2xl
          bg-white p-4 shadow-lg md:hidden
        ">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="
                block rounded-lg px-3 py-3
                text-[16px] font-medium text-black
                hover:bg-cream
              "
            >
              {link.label}
            </a>
          ))}

          <button
            onClick={() => {
              setOpen(false);
              onBook?.();
            }}
            className="
              mt-3 w-full rounded-full
              bg-navy px-5 py-3
              font-semibold text-white
            "
          >
            Book Now
          </button>
        </div>
      )}
    </header>
  );
}
