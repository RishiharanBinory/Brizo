import Image from "next/image";

const SITES = [
  {
    name: "Booking.com",
    logo: "/logos/booking.png",
    href: "https://www.booking.com/hotel/lk/brizo-paradiso-boutique.html",
    label: "Book your stay",
  },
  {
    name: "Tripadvisor",
    logo: "/logos/tripadvisor.png",
    href: "https://www.tripadvisor.com/Hotel_Review-g946553-d34074109-Reviews-Brizo_Paradiso-Matara_Southern_Province.html",
    label: "5.0/5 · 2 reviews",
  },
  {
    name: "Google",
    logo: "/logos/google.png",
    href: "https://www.google.com/travel/hotels/entity/CgsItuiC37eR1OulARAB",
    label: "5.0/5 · 104 reviews",
  },
  {
    name: "Agoda",
    logo: "/logos/agoda.png",
    href: "https://www.agoda.com/en-sg/brizo-paradiso-boutique-hotel/hotel/matara-lk.html",
    label: "Book your stay",
  },
];

export default function BookingStrip() {
  return (
    <div
      aria-label="Find Brizo Paradiso on these platforms"
      className="brizo-section-content border-t border-navy/10 pt-8"
    >
      <p className="mb-6 text-center text-navy">
        Also find us on
      </p>

      <div className="mx-auto grid max-w-3xl grid-cols-2 gap-8 md:grid-cols-4">
        {SITES.map((site) => (
          <a
            key={site.name}
            href={site.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Brizo Paradiso on ${site.name}: ${site.label}`}
            className="group flex flex-col items-center gap-3 text-center
              focus-visible:outline-2 focus-visible:outline-offset-4
              focus-visible:outline-sea-deep"
          >
            <Image
              src={site.logo}
              alt=""
              width={48}
              height={48}
              className="h-10 w-10 object-contain transition-transform
                duration-300 group-hover:-translate-y-1
                motion-reduce:transform-none md:h-12 md:w-12"
            />

            <span className="text-[14px] text-navy/70
              transition-colors group-hover:text-sea-deep md:text-[16px]"
            >
              {site.label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}