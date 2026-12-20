import { Wave } from "./Doodles";
import { BOOKING_URL } from "./booking";

const COLUMNS = [
  {
    title: "Stay",
    links: [
      { label: "Rooms", href: "#rooms" },
      { label: "Amenities", href: "#amenities" },
      { label: "Book Now", href: BOOKING_URL },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Beaches", href: "#beaches" },
      { label: "About us", href: "#about" },
      { label: "Getting here", href: "#beaches" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "+94 41 222 4510", href: "tel:+94412224510" },
      { label: "hola@brizoparadiso.lk", href: "mailto:hola@brizoparadiso.lk" },
      { label: "Instagram", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-white bg-[url('/images/footer/footer-background.webp')] bg-cover bg-top bg-no-repeat px-5 pb-12 pt-48 text-white md:px-10 md:pb-16 md:pt-64"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-display text-[34px] leading-none">Brizo Paradiso</p>
          <Wave className="mt-4 h-4 w-24 text-sea" />
          <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.6] text-white/75">
            A boutique hotel near Matara, Polhena beach, Southern Province, Sri Lanka.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-[13px] font-medium text-white/55">{col.title}</p>
              <ul className="mt-3 space-y-2 text-[15px]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-white/90 transition-colors hover:text-sea">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-2 border-t border-white/15 pt-6 text-[13px] text-white/55 sm:flex-row sm:justify-between">
        <span>© 2025 Brizo Paradiso Hotel</span>
        <span>Polhena Road, Matara 81000</span>
      </div>
    </footer>
  );
}
