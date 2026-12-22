import type { Metadata } from "next";
import Image from "next/image";

import Navbar from "../components/Navbar";
import { AnimatedLink } from "../components/AnimatedButton";
import { BOOKING_URL } from "../components/booking";

export const metadata: Metadata = {
  title: "Our Story | Brizo Paradiso Hotel",
  description:
    "Discover Brizo Paradiso, a seven-bedroom boutique hotel near Madiha and Polhena beaches.",
};

const PHOTOS = {
  hotel: {
    src: "/images/hero/hero-pool.webp",
    alt: "Brizo Paradiso Hotel",
  },
  pool: {
    src: "/images/about/about-pool.webp",
    alt: "Swimming pool",
  },
  roof: {
    src: "/images/about/about-roof.webp",
    alt: "Rooftop sun terrace",
  },
  madiha: {
    src: "/images/beaches/beach-04.webp",
    alt: "Madiha Beach",
  },
  polhena: {
    src: "/images/beaches/beach-02.webp",
    alt: "Polhena Beach",
  },
  dining: {
    src: "/images/amenities/dining.jpg",
    alt: "Restaurant and dining",
  },
};

type Photo = (typeof PHOTOS)[keyof typeof PHOTOS];

const STATS = [
  { value: "300m", label: "to Madiha Beach" },
  { value: "600m", label: "to Polhena Beach" },
  { value: "7", label: "Bedrooms" },
];

const FACILITIES = [
  { photo: PHOTOS.roof, title: "Rooftop sun terrace" },
  { photo: PHOTOS.pool, title: "Swimming pool" },
  { photo: PHOTOS.dining, title: "Authentic restaurant" },
];

const GUESTS = [
  "Family holidays",
  "Romantic stays",
  "Solo travel",
  "Digital nomad work holidays",
];

const bookingHref = BOOKING_URL.startsWith("#")
  ? `/${BOOKING_URL}`
  : BOOKING_URL;

function PhotoCard({
  photo,
  className,
  eager = false,
}: {
  photo: Photo;
  className: string;
  eager?: boolean;
}) {
  return (
    <div
      className={`absolute overflow-hidden rounded-[18px] border-[5px] border-white bg-cream shadow-[0_10px_26px_rgba(19,40,74,0.16)] sm:rounded-[24px] sm:border-[8px] ${className}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority={eager}
        sizes="(max-width: 640px) 50vw, 340px"
        className="object-cover"
      />
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-sand font-body text-navy">

      <Navbar />

      {/* Our Story - Introduction */}
      <section className="px-5 pb-12 pt-24 sm:px-10 md:pb-14 md:pt-28 lg:px-10">

        <div className="mx-auto max-w-6xl">

          {/* Main content and photo cards */}
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-16">

            {/* Story content */}
            <div>

              <h1 className="font-display text-[56px] leading-[0.95] sm:text-[70px] lg:text-[84px]">
                Our Story
              </h1>

              <div className="mt-6 space-y-5 text-[16px] leading-[1.85] text-navy/75 md:text-[18px]">

                <p>
                  Brizo Paradiso Hotel is a charming boutique
                  hotel nestled within walking distance of the
                  beach (300m from Madiha Beach and 600 metres
                  from the pristine Polhena Beach).
                </p>

                <p>
                  Our small seven-bedroom hotel offers a
                  personalised experience with luxurious local
                  charm and high-quality food.
                </p>

              </div>

            </div>

            {/* Three fanned photo cards */}
            <div className="relative mx-auto aspect-[1.25] w-full max-w-[540px]">

              <PhotoCard
                photo={PHOTOS.madiha}
                className="left-[3%] top-[19%] z-10 h-[69%] w-[40%] -rotate-[9deg]"
                eager
              />

              <PhotoCard
                photo={PHOTOS.roof}
                className="right-[3%] top-[19%] z-20 h-[69%] w-[40%] rotate-[9deg]"
                eager
              />

              <PhotoCard
                photo={PHOTOS.pool}
                className="left-[30%] top-[8%] z-30 h-[79%] w-[40%]"
                eager
              />

            </div>

          </div>

          {/* Hotel facts */}
          <dl className="mt-4 grid grid-cols-3 gap-2 sm:gap-5 md:mt-8">

            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="min-w-0 rounded-[18px] bg-white px-2 py-5 text-center sm:px-5 md:rounded-[22px] md:py-7"
              >

                <dt className="font-display text-[32px] leading-none sm:text-[44px] md:text-[48px]">
                  {stat.value}
                </dt>

                <dd className="mt-2 text-[11px] leading-snug text-navy/70 sm:text-[14px] md:text-[16px]">
                  {stat.label}
                </dd>

              </div>
            ))}

          </dl>

        </div>

      </section>

      {/* Location - Stacked photo cards */}
      <section className="bg-cream px-5 py-12 sm:px-8 md:py-20 lg:px-10">

        <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-16">

          {/* Photo stack */}
          <div className="relative mx-auto aspect-[1.4] w-full max-w-[520px]">

            <PhotoCard
              photo={PHOTOS.hotel}
              className="left-[12%] top-[12%] z-10 h-[75%] w-[76%] -rotate-[8deg]"
            />

            <PhotoCard
              photo={PHOTOS.polhena}
              className="left-[12%] top-[12%] z-20 h-[75%] w-[76%] -rotate-[3deg]"
            />

            <PhotoCard
              photo={PHOTOS.pool}
              className="left-[12%] top-[12%] z-30 h-[75%] w-[76%] rotate-[3deg]"
            />

          </div>

          {/* Location content */}
          <div>

            <h2 className="font-display text-[38px] leading-[1.05] md:text-[52px]">
              Calm here, close to everything
            </h2>

            <p className="mt-6 text-[16px] leading-[1.85] text-navy/75 md:text-[18px]">
              The hotel is situated in a calm neighbourhood,
              yet popular destinations such as Mirissa Coconut
              Hill, Mirissa Beach and whale-watching experiences
              are just a few minutes away by taxi or public
              transport.
            </p>

          </div>

        </div>

      </section>

      {/* Facilities */}
      <section
        id="stay"
        className="px-5 py-14 sm:px-8 md:py-24 lg:px-10"
      >

        <div className="mx-auto max-w-6xl">

          {/* Facilities heading */}
          <div className="mx-auto max-w-3xl text-center">

            <h2 className="font-display text-[38px] leading-[1.05] md:text-[52px]">
              Made for unforgettable memories
            </h2>

            <p className="mt-5 text-[16px] leading-[1.85] text-navy/75 md:text-[18px]">
              Whether you&apos;re seeking a peaceful family
              holiday, romantic stay, solo travel or digital
              nomad work holiday, our rooftop sun terrace,
              sparkling swimming pool and authentic restaurant
              with our talented chef create the perfect setting
              for unforgettable memories.
            </p>

          </div>

          {/* Facility cards */}
          <div className="mx-auto mt-10 grid max-w-md gap-8 md:mt-14 md:max-w-none md:grid-cols-3 md:gap-7">

            {FACILITIES.map(({ photo, title }) => (
              <figure
                key={title}
                className="min-w-0"
              >

                <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border-[6px] border-white bg-cream shadow-[0_10px_25px_rgba(19,40,74,0.12)]">

                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 90vw, 360px"
                    className="object-cover"
                  />

                </div>

                <figcaption className="relative z-10 mx-4 -mt-9 flex min-h-[76px] items-center justify-center rounded-2xl bg-white px-4 py-4 text-center shadow-[0_8px_22px_rgba(19,40,74,0.10)]">

                  <h3 className="font-display text-[25px] leading-tight sm:text-[28px]">
                    {title}
                  </h3>

                </figcaption>

              </figure>
            ))}

          </div>

        </div>

      </section>

      {/* Guest types */}
      <section
        id="guests"
        className="bg-cream px-5 py-12 sm:px-8 md:py-20 lg:px-10"
      >

        <div className="mx-auto max-w-6xl">

          <h2 className="text-center font-display text-[38px] leading-tight md:text-[52px]">
            Whichever way you travel
          </h2>

          <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4 md:gap-5">

            {GUESTS.map((guest) => (
              <li
                key={guest}
                className="flex min-h-[100px] items-center justify-center rounded-[20px] bg-white px-4 py-5 text-center font-display text-[23px] leading-tight md:min-h-[124px] md:text-[28px]"
              >
                {guest}
              </li>
            ))}

          </ul>

        </div>

      </section>

      {/* Closing statement and booking */}
      <section className="bg-navy px-5 py-14 text-white md:py-20">

        <div className="mx-auto max-w-3xl text-center">

          <p className="font-display text-[30px] leading-[1.25] sm:text-[36px] md:text-[44px]">
            Experience the warmth of Sri Lankan hospitality
            in a serene, locally-rooted environment where
            every detail is crafted with care.
          </p>

          <AnimatedLink
            href={bookingHref}
            label="Book Now"
            className="mt-8 inline-flex border-white!"
          />

        </div>

      </section>

      {/* Footer */}
      <footer className="px-5 py-6 text-[14px] text-navy/70 sm:px-8 lg:px-10">

        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 sm:flex-row">

          <span>Brizo Paradiso Hotel</span>

          <span>Near Madiha and Polhena beaches</span>

        </div>

      </footer>

    </main>
  );
}