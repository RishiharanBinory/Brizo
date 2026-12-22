"use client";

import { usePathname } from "next/navigation";
import { BOOKING_URL } from "./booking";

const COLUMNS = [
  {
    title: "Stay",
    links: [
      { label: "Rooms", href: "/#rooms" },
      { label: "Amenities", href: "/#amenities" },
      { label: "Book Now", href: BOOKING_URL },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Beaches", href: "/#beaches" },
      { label: "About us", href: "/about" },
      { label: "Getting here", href: "/#beaches" },
    ],
  },
  {
    title: "Contact",
    links: [
      {
        label: "+94 41 222 4510",
        href: "tel:+94412224510",
      },
      {
        label: "hola@brizoparadiso.lk",
        href: "mailto:hola@brizoparadiso.lk",
      },
      {
        label: "Instagram",
        href: "#contact",
      },
    ],
  },
];

export default function Footer() {
  const pathname = usePathname();

  // Match the background of the current page
  const fadeColor =
    pathname === "/"
      ? "#ffffff"
      : "var(--color-sand, #fbf8f2)";

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[url('/images/footer/footer-background.webp')] bg-cover bg-top bg-no-repeat px-5 pb-12 pt-48 text-white md:px-10 md:pb-16 md:pt-64"
      style={{ backgroundColor: fadeColor }}
    >

      {/* Dark overlay for text visibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-black/25 to-black/35"
      />

      {/* Smooth page-to-footer transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[180px] md:h-[260px]"
        style={{
          background: `linear-gradient(
            to bottom,
            ${fadeColor} 0%,
            ${fadeColor} 8%,
            transparent 100%
          )`,
        }}
      />

      {/* Main footer content */}
      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.65)] md:grid-cols-12">

        {/* Hotel name and description */}
        <div className="md:col-span-5">

          <p className="font-display text-[38px] font-medium leading-none text-white md:text-[42px]">
            Brizo Paradiso
          </p>

          <p className="mt-5 max-w-[36ch] text-[16px] font-medium leading-[1.7] text-white md:text-[17px]">
            A boutique hotel near Matara, Polhena beach,
            Southern Province, Sri Lanka.
          </p>

        </div>

        {/* Footer navigation columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">

          {COLUMNS.map((col) => (
            <div key={col.title} className="min-w-0">

              {/* Column heading */}
              <p className="text-[18px] font-semibold text-white">
                {col.title}
              </p>

              {/* Navigation links */}
              <ul className="mt-4 space-y-3 text-[16px] font-medium md:text-[17px]">

                {col.links.map((link) => (
                  <li key={link.label}>

                    <a
                      href={link.href}
                      className="break-words text-white transition-colors duration-200 hover:text-[#A7F3F5]"
                    >
                      {link.label}
                    </a>

                  </li>
                ))}

              </ul>

            </div>
          ))}

        </div>

      </div>

      {/* Footer bottom section */}
      <div className="relative z-10 mx-auto mt-12 flex max-w-6xl flex-col gap-3 border-t border-white/40 pt-6 text-[14px] font-medium text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.65)] sm:flex-row sm:justify-between md:text-[15px]">

        <span>© 2025 Brizo Paradiso Hotel</span>

        <span>Polhena Road, Matara 81000</span>

      </div>

    </footer>
  );
}