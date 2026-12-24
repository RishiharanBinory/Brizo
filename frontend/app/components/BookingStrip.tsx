// app/components/BookingStrip.tsx
// Endless moving strip of the booking / review sites that list Brizo Paradiso.
// Style 1: logo ticker. Hover pauses it. On mobile it becomes a swipeable row.

import type { CSSProperties } from "react";

// 1. Keep only the sites that really list Brizo Paradiso.
// 2. Paste your page link into href (leave "" to show it without a link).
// 3. To use an official logo, save the file in /public/logos/ and set
//    logo: "/logos/booking.svg". Without a logo, the name is shown as text.
const SITES = [
  { name: "Booking.com", href: "", color: "#003580", logo: "" },
  { name: "Tripadvisor", href: "", color: "#00a680", logo: "" },
  { name: "Google", href: "", color: "#4285f4", logo: "" },
  { name: "Airbnb", href: "", color: "#ff5a5f", logo: "" },
  { name: "Agoda", href: "", color: "#5c4bd9", logo: "" },
  { name: "Expedia", href: "", color: "#e8a800", logo: "" },
  { name: "Trip.com", href: "", color: "#287dfa", logo: "" },
  { name: "Hotels.com", href: "", color: "#d32f2f", logo: "" },
];

function Site({
  site,
  dup = false,
}: {
  site: (typeof SITES)[number];
  dup?: boolean;
}) {
  const style = { "--brand": site.color } as CSSProperties;
  const content = site.logo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={site.logo} alt={site.name} className="h-7 w-auto" />
  ) : (
    <span className="whitespace-nowrap text-2xl font-bold tracking-tight">
      {site.name}
    </span>
  );

  const base =
    "text-navy/55 transition-colors duration-300 hover:text-[var(--brand)] focus-visible:text-[var(--brand)]";

  return site.href ? (
    <a
      href={site.href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={dup ? -1 : undefined}
      style={style}
      className={base}
      aria-label={`Brizo Paradiso on ${site.name}`}
    >
      {content}
    </a>
  ) : (
    <span style={style} className={base}>
      {content}
    </span>
  );
}

export default function BookingStrip() {
  return (
    <section
      aria-label="Find Brizo Paradiso on these booking sites"
        className="bg-white py-8 md:py-10"
    >
      <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy/50">
        Also find us on
      </p>

      <div className="booking-strip">
        <div className="booking-track">
          <div className="booking-group">
            {SITES.map((s) => (
              <Site key={s.name} site={s} />
            ))}
          </div>

          {/* Second copy makes the loop endless. Hidden from screen readers. */}
          <div className="booking-group booking-duplicate" aria-hidden="true">
            {SITES.map((s) => (
              <Site key={`dup-${s.name}`} site={s} dup />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
