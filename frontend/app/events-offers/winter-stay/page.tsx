import type { Metadata } from "next";
import Link from "next/link";

import Navbar from "../../components/Navbar";
import { AnimatedLink } from "../../components/AnimatedButton";

export const metadata: Metadata = {
  title: "Winter 2026 Stay Offer | Brizo Paradiso Hotel",
  description:
    "Enjoy a tropical winter holiday at Brizo Paradiso Hotel with affordable short and long stay offers.",
};

const FACILITIES = [
  [
    "Spacious double room with attached luxury toilet",
    "Swimming pool",
    "Restaurant with freshly prepared food",
    "Co-Working space",
    "Unlimited Wi-Fi",
  ],
  [
    "Walking distance to the beach",
    "Walking distance to party places",
    "Easy access to southern coast main road",
    "Easy access to Matara Highway bus stand",
    "Regular housekeeping",
  ],
];

export default function WinterStayPage() {
  return (
    <main className="min-h-screen bg-sand font-body text-navy">
      <Navbar />

      <section className="px-5 pb-16 pt-28 sm:px-8 md:px-10 md:pb-24 md:pt-32">
        <div className="mx-auto max-w-6xl">

         {/* Page heading */}
            <div className="mx-auto max-w-6xl text-center">

            <h1 className="font-display text-[32px] leading-[1.15] sm:text-[42px] md:text-[48px] lg:text-[56px]">
                Escape the winter cold to your warm tropical beach
                local neighbourhood in south Sri Lanka
            </h1>

            </div>

            {/* Full-size autoplay video */}
            <div className="mx-auto mt-8 w-full max-w-[1440px] overflow-hidden rounded-[20px] md:mt-10 md:rounded-[28px]">

            <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                disablePictureInPicture
                disableRemotePlayback
                className="block h-auto w-full"
            >
                <source
                src="/videos/winter-offer.mp4"
                type="video/mp4"
                />
            </video>

            </div>

          {/* Introduction and pricing */}
          <div className="mt-10 grid items-start gap-8 md:mt-12 md:grid-cols-[1.65fr_1fr] md:gap-12">

            {/* Introduction */}
            <div className="space-y-4 text-[16px] leading-[1.85] text-navy/75 md:text-[17px]">
              <p>
                Brizo Paradiso Hotel is a new hotel a few hundred
                metres away from the southern beach in Sri Lanka.
                The location is not right in the busy areas and
                is situated in the local neighbourhood. You get
                easy access to both worlds from our hotel.
              </p>

              <p>
                Enjoy a relaxed environment while being close
                to popular tourist attractions such as Mirissa
                Beach, Mirissa whale watching, Matara Town,
                Weligama and much more along the coastal road.
              </p>

              <p>
                Feel free to speak to us about your holiday
                expectations and dreams. We would be glad
                to support you.
              </p>
            </div>

            {/* Pricing card */}
            <aside className="rounded-[24px] bg-cream px-6 py-8 text-center md:px-8 md:py-9">

              <p className="text-[15px] font-medium text-navy/75">
                Double room (Non AC)
              </p>

              <div className="mt-4 flex items-baseline justify-center gap-2">
                <span className="font-display text-[46px] leading-none md:text-[56px]">
                  USD 25
                </span>

                <span className="text-[16px] text-navy/70">
                  / night
                </span>
              </div>

              <p className="mt-4 text-[15px] font-medium">
                Minimum 7 days stay
              </p>

              <p className="mx-auto mt-4 max-w-xs text-[14px] leading-relaxed text-navy/70">
                Special prices can be discussed for rooms
                with air conditioning too.
              </p>

              <div className="mt-6 flex justify-center">
                <AnimatedLink
                  href="/contact"
                  label="Contact Us"
                />
              </div>

            </aside>
          </div>

          {/* Facilities */}
          <section className="mt-14 md:mt-20">

            <h2 className="text-center font-display text-[38px] leading-tight md:text-[50px]">
              Facilities
            </h2>

            <div className="mt-8 grid grid-cols-1 items-start gap-7 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-10">

              {/* First and second columns */}
              {FACILITIES.map((group, index) => (
                <ul
                  key={index}
                  className="list-disc space-y-4 pl-5 text-[16px] leading-relaxed text-navy/75"
                >
                  {group.map((facility) => (
                    <li
                      key={facility}
                      className="pl-1 marker:text-navy"
                    >
                      {facility}
                    </li>
                  ))}
                </ul>
              ))}

              {/* Third column */}
              <ul className="list-disc space-y-4 pl-5 text-[16px] leading-relaxed text-navy/75">

                <li className="pl-1 marker:text-navy">
                  Many room types ranging from themed and
                  double rooms to family/group rooms.

                  <span className="mt-1 block text-[14px]">
                    Early booking recommended.
                  </span>

                  <Link
                    href="/#rooms"
                    className="mt-2 inline-block font-medium text-navy underline decoration-navy/30 underline-offset-4 transition-colors hover:decoration-navy"
                  >
                    View room types
                  </Link>
                </li>

                <li className="pl-1 marker:text-navy">
                  Relaxed travel to nearby tourist attractions.

                  <Link
                    href="/#nearby"
                    className="mt-2 block font-medium text-navy underline decoration-navy/30 underline-offset-4 transition-colors hover:decoration-navy"
                  >
                    View attractions
                  </Link>
                </li>

                <li className="pl-1 marker:text-navy">
                  Much more...
                </li>

              </ul>
            </div>
          </section>

        </div>
      </section>
    </main>
  );
}