import type { Metadata } from "next";
import { BedDouble, Laptop } from "lucide-react";

import Navbar from "../components/Navbar";
import { AnimatedLink } from "../components/AnimatedButton";

export const metadata: Metadata = {
  title: "Co-Working Space | Brizo Paradiso Hotel",
  description:
    "Discover our dedicated coworking spaces with unlimited Wi-Fi at Brizo Paradiso Hotel, Polhena Beach.",
};

const PHOTOS = [
  {
    src: "/images/amenities/coworking.webp",
    title: "Dedicated co-working room",
  },
  {
    src: "/images/coworking/coworking-02.webp",
    title: "Shared desks in the common area",
  },
];

export default function CoworkingPage() {
  return (
    <main className="min-h-screen bg-sand font-body text-navy">

      {/* Navbar */}
      <Navbar />

      <section className="px-5 pb-16 pt-28 md:px-10 md:pb-20 md:pt-36">

        <div className="mx-auto max-w-6xl">

          {/* Page heading */}
          <div className="mx-auto max-w-3xl text-center">

            <h1 className="font-display text-[48px] leading-[1.05] sm:text-[60px] md:text-[76px]">
              Co-Working Space
            </h1>

            <p className="mt-5 text-[16px] leading-[1.8] text-navy/75 md:text-[18px]">
              Upgrade your workday with our new dedicated room
              for coworking and other coworking desks in the
              hotel&apos;s common areas.
            </p>

          </div>

          {/* Two aligned photographs */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:mt-10 md:gap-8">

            {PHOTOS.map((photo) => (
              <figure key={photo.src} className="min-w-0">

                <div className="aspect-[16/10] overflow-hidden rounded-[24px] bg-cream">

                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="h-full w-full object-cover transition-transform duration-700 motion-safe:hover:scale-105"
                  />

                </div>

                <figcaption className="mt-3 text-center text-[15px] font-medium text-navy md:text-[17px]">
                  {photo.title}
                </figcaption>

              </figure>
            ))}

          </div>

          {/* Price, opening hours and Wi-Fi */}
          <div className="mt-8 grid grid-cols-1 gap-7 rounded-[24px] bg-cream px-6 py-8 text-center sm:grid-cols-3 sm:gap-4 md:mt-10 md:px-8 md:py-9">

            {/* Price */}
            <div className="flex flex-col items-center justify-start">

              <h2 className="font-display text-[36px] leading-none md:text-[44px]">
                LKR 1,500
              </h2>

              <p className="mt-3 text-[15px] text-navy/75">
                Per seat / day
              </p>

            </div>

            {/* Opening hours */}
            <div className="flex flex-col items-center justify-start">

              <h2 className="font-display text-[36px] leading-none md:text-[44px]">
                9 AM – 9 PM
              </h2>

              <p className="mt-3 text-[15px] text-navy/75">
                Opening hours
              </p>

            </div>

            {/* Wi-Fi */}
            <div className="flex flex-col items-center justify-start">

              <h2 className="font-display text-[36px] leading-none md:text-[44px]">
                Unlimited Wi-Fi
              </h2>

              <p className="mt-3 text-[15px] text-navy/75">
                10–90 Mbps
              </p>

              <p className="mt-1 text-[13px] text-navy/65">
                Depending on your seating location
              </p>

            </div>

          </div>

          {/* Restaurant redemption */}
          <div className="mx-auto mt-6 rounded-[24px] bg-white px-6 py-8 text-center md:mt-8 md:px-12 md:py-9">

            <h2 className="font-display text-[30px] leading-tight md:text-[40px]">
              Your day pass is fully redeemable.
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-[16px] leading-[1.8] text-navy/75 md:text-[18px]">
              Best of all, your payment is fully redeemable
              against your restaurant bill, so you can enjoy
              delicious food and drinks while you work for free.
            </p>

          </div>

          {/* Special Offers */}
          <section className="mx-auto mt-12 max-w-5xl text-center md:mt-16">

            <h2 className="font-display text-[40px] leading-tight md:text-[56px]">
              Special Offers
            </h2>

            <div className="mt-8 grid grid-cols-1 items-start gap-10 sm:grid-cols-2 md:mt-10 md:gap-16">

              {/* In-house guests */}
              <div className="flex flex-col items-center text-center">

                <BedDouble
                  size={48}
                  strokeWidth={1.4}
                  className="text-navy"
                  aria-hidden="true"
                />

                <h3 className="mt-5 font-display text-[30px] leading-tight md:text-[34px]">
                  In-house guests
                </h3>

                <p className="mt-3 max-w-[380px] text-[16px] leading-[1.8] text-navy/75 md:text-[17px]">
                  The coworking spaces are free for existing
                  hotel room guests.
                </p>

              </div>

              {/* Digital nomads */}
              <div className="flex flex-col items-center text-center">

                <Laptop
                  size={48}
                  strokeWidth={1.4}
                  className="text-navy"
                  aria-hidden="true"
                />

                <h3 className="mt-5 font-display text-[30px] leading-tight md:text-[34px]">
                  Digital nomads
                </h3>

                <p className="mt-3 max-w-[380px] text-[16px] leading-[1.8] text-navy/75 md:text-[17px]">
                  Special digital nomad, work holiday, long-term
                  digital nomad stay packages and family or
                  double-room special offers can be negotiated.
                </p>

              </div>

            </div>

            {/* Contact Us button */}
            <div className="mt-8 flex justify-center md:mt-10">

              <AnimatedLink
                href="/contact"
                label="Contact Us"
              />

            </div>

          </section>

        </div>

      </section>

    </main>
  );
}