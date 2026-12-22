import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";

import Navbar from "../components/Navbar";
import { AnimatedLink } from "../components/AnimatedButton";

export const metadata: Metadata = {
  title: "Events & Offers | Brizo Paradiso Hotel",
  description:
    "Discover seasonal offers, family vacations and short and long stay packages at Brizo Paradiso Hotel, Polhena Beach.",
};

const ACTIVITY_GROUPS = [
  {
    title: "Coast & Nature",
    items: [
      "Relax in the pool",
      "Explore Polhena Beach",
      "Visit Dondra Lighthouse, Sri Lanka’s southernmost point",
      "Explore Mirissa, whale watching and Coconut Hill",
    ],
  },
  {
    title: "Explore & Adventure",
    items: [
      "Surfing lessons in Weligama",
      "Explore Galle Dutch Fort",
      "Explore Matara and other destinations in Sri Lanka",
    ],
  },
  {
    title: "Festive Experiences",
    items: [
      "Enjoy a tropical Christmas",
      "Celebrate New Year's Eve at popular party places or at Brizo Paradiso Hotel",
      "And much more...",
    ],
  },
];

export default function EventsOffersPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-sand font-body text-navy">

      <Navbar />

      {/* Hero image */}
      <section className="pt-[77px] sm:pt-[82px] md:pt-[92px]">

        <div
          className="relative h-[240px] w-full overflow-hidden sm:h-[320px] md:h-[400px] lg:h-[460px]"
          style={{
            borderRadius: "0 0 50% 50% / 0 0 28% 28%",
            maskImage:
              "linear-gradient(to bottom, black 0%, black 65%, rgba(0,0,0,0.85) 78%, rgba(0,0,0,0.45) 92%, rgba(0,0,0,0.1) 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 65%, rgba(0,0,0,0.85) 78%, rgba(0,0,0,0.45) 92%, rgba(0,0,0,0.1) 100%)",
          }}
        >

          <Image
            src="/images/offers/offers-hero.webp"
            alt="Tropical coastline of Sri Lanka"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

        </div>

      </section>

      {/* Latest Offers */}
      <section className="px-5 pb-10 pt-8 sm:px-8 md:pb-12 md:pt-12">

        <div className="mx-auto max-w-6xl">

          {/* Page heading */}
          <h1 className="text-center font-display text-[44px] leading-tight md:text-[64px]">
            Latest Offers
          </h1>

          {/* Two equally sized offer cards */}
          <div className="mt-8 grid items-stretch gap-6 md:mt-12 md:grid-cols-2 md:gap-8">

            {/* First offer */}
            <article className="flex min-w-0 flex-col overflow-hidden rounded-[24px] bg-white shadow-sm">

              {/* Offer image */}
              <div className="relative aspect-[16/10] overflow-hidden">

                <Image
                  src="/images/offers/weekend_coconuthill.webp"
                  alt="Coconut Tree Hill in Mirissa, Sri Lanka"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 motion-safe:hover:scale-105"
                />

              </div>

              {/* Offer content */}
              <div className="flex flex-1 flex-col p-6 md:p-8">

                <h2 className="font-display text-[28px] leading-[1.15] md:text-[34px]">
                  Winter 2026 Short/Long Stay Offer (Non AC Room)
                </h2>

                <p className="mt-4 text-[15px] leading-[1.8] text-navy/75 md:text-[16px]">
                  Explore our budget-friendly short and long stay
                  Winter 2026 offer for non-air-conditioned rooms.
                  Ideal for guests who prefer to enjoy the natural
                  tropical breeze and use natural airflow fans.
                </p>

                {/* Price and details */}
                <div className="mt-auto pt-6">

                  <p className="text-[13px] text-navy/65">
                    Room starting price
                  </p>

                  <p className="mt-1 font-display text-[34px] leading-tight md:text-[38px]">
                    USD 25

                    <span className="ml-2 font-body text-[15px] text-navy/65">
                      / night
                    </span>

                  </p>

                  {/* Navigate to the new Winter Stay page */}
                  <Link
                    href="/events-offers/winter-stay"
                    className="group mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-navy transition-colors duration-300 hover:text-navy"
                  >

                    <span className="underline-offset-4 group-hover:underline">
                      View more details
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />

                  </Link>

                </div>

              </div>

            </article>

            {/* Second offer */}
            <article className="flex min-w-0 flex-col overflow-hidden rounded-[24px] bg-white shadow-sm">

              {/* Offer image */}
              <div className="relative aspect-[16/10] overflow-hidden">

                <Image
                  src="/images/offers/winter_madiha_beach_holiday.webp"
                  alt="Madiha Beach near Brizo Paradiso Hotel"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 motion-safe:hover:scale-105"
                />

              </div>

              {/* Offer content */}
              <div className="flex flex-1 flex-col p-6 md:p-8">

                <h2 className="font-display text-[28px] leading-[1.15] md:text-[34px]">
                  Winter 2026 Family Vacation
                </h2>

                <p className="mt-4 text-[15px] leading-[1.8] text-navy/75 md:text-[16px]">
                  Book our family room and explore Sri Lanka&apos;s
                  southern coast. Enjoy relaxing pool days, beautiful
                  beaches, whale watching, surfing and memorable
                  festive celebrations with your family.
                </p>

                <p className="mt-3 text-[15px] font-medium text-navy">
                  Discounts available for long stays.
                </p>

                {/* Price and details */}
                <div className="mt-auto pt-6">

                  <p className="text-[13px] text-navy/65">
                    Family room starting price
                  </p>

                  <p className="mt-1 font-display text-[34px] leading-tight md:text-[38px]">
                    LKR 40,000

                    <span className="ml-2 font-body text-[15px] text-navy/65">
                      / night
                    </span>

                  </p>

                  <p className="mt-1 text-[13px] italic text-navy/65">
                    October 2026 – January 2027
                  </p>

                  {/* Scroll to family activities */}
                  <a
                    href="#family-activities"
                    className="group mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-navy transition-colors duration-300 hover:text-navy"
                  >

                    <span className="underline-offset-4 group-hover:underline">
                      View more details
                    </span>

                    <ArrowDown
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-y-1"
                    />

                  </a>

                </div>

              </div>

            </article>

          </div>

        </div>

      </section>

      {/* Family Vacation Activities */}
      <section
        id="family-activities"
        className="scroll-mt-28 px-5 pb-16 sm:px-8 md:pb-24"
      >

        <div className="mx-auto max-w-6xl">

          {/* Section heading */}
          <h2 className="text-center font-display text-[36px] leading-tight md:text-[52px]">
            Family Vacation Activities
          </h2>

          {/* Three aligned activity categories */}
          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 items-start gap-8 md:mt-12 lg:grid-cols-3 lg:gap-12">

            {ACTIVITY_GROUPS.map((group) => (
              <div
                key={group.title}
                className="min-w-0 text-left"
              >

                {/* Category heading */}
                <h3 className="font-display text-[28px] leading-tight text-navy md:text-[30px]">
                  {group.title}
                </h3>

                {/* Activity list without icons */}
                <ul className="mt-5 list-disc space-y-3 pl-5 marker:text-navy/50">

                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="pl-1 text-[15px] leading-[1.75] text-navy/75 md:text-[16px]"
                    >
                      {item}
                    </li>
                  ))}

                </ul>

              </div>
            ))}

          </div>

          {/* Long stay discount */}
          <div className="mx-auto mt-10 max-w-2xl text-center md:mt-14">

            <p className="font-display text-[28px] leading-tight md:text-[36px]">
              Discounts available for long stays.
            </p>

            {/* Contact Us button */}
            <div className="mt-6 flex justify-center">

              <AnimatedLink
                href="/contact"
                label="Contact Us"
              />

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}