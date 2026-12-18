
"use client";

import React from "react";
import { imageProps } from "./imageProps";

const ITEMS = [
  {
    title: "Breakfast in the garden",
    when: "Every morning",
    body: "A fresh, local breakfast under the trees to start your day.",
    src: "/images/amenities/amenity-01.webp",
  },
  {
    title: "Walk to the beach",
    when: "7 min on foot",
    body: "Just a short, easy walk down a sandy lane to Polhena Beach.",
    src: "/images/amenities/amenity-02.webp",
  },
  {
    title: "Make chocolate",
    when: "Thursdays",
    body: "A hands-on chocolate experience with local Sri Lankan cacao.",
    src: "/images/amenities/amenity-03.webp",
  },
  {
    title: "Long pool days",
    when: "Open 7am – 9pm",
    body: "A peaceful pool to swim in anytime, with loungers in the palm shade.",
    src: "/images/amenities/amenity-04.webp",
  },
];

function AmenityCard({ item }: { item: (typeof ITEMS)[number] }) {
  return (
    <article className="
      flex shrink-0 flex-col
      w-[280px] sm:w-[320px] lg:w-[27vw]
      overflow-hidden rounded-[24px]
      bg-white
    ">
      {/* Amenity image */}
      <div className="
        relative aspect-[4/3]
        overflow-hidden bg-[#e4e1d8]
      ">
        <img
          {...imageProps(item.src)}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />

        {/* Availability label */}
        <span className="
          absolute left-4 top-4
          rounded-full bg-white/90
          px-3 py-1 text-[12px]
          font-medium text-navy
        ">
          {item.when}
        </span>
      </div>

      {/* Amenity content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="
          font-display text-[26px]
          leading-tight text-navy
          md:text-[30px]
        ">
          {item.title}
        </h3>

        <p className="
          mt-3 font-body text-[15px]
          leading-relaxed text-navy/70
        ">
          {item.body}
        </p>
      </div>
    </article>
  );
}

export function Amenities() {
  return (
    <section
      id="amenities"
      className="overflow-hidden bg-cream py-20 md:py-28"
    >

      {/* Section heading */}
      <div className="mb-12 px-5 text-center md:px-10">
        <h2 className="
          font-display text-[38px]
          leading-tight text-navy
          md:text-[56px]
        ">
          Hotel Amenities
        </h2>
      </div>

      {/* Full-width automatic slider */}
      <div
        className="amenities-slider no-scrollbar"
        tabIndex={0}
        aria-label="Hotel amenities. Focus or hover to pause scrolling."
      >
        <div className="amenities-track">

          {/* Original set of cards */}
          <div className="amenities-group">
            {ITEMS.map((item) => (
              <AmenityCard
                key={item.title}
                item={item}
              />
            ))}
          </div>

          {/* Duplicate set for seamless looping */}
          <div
            className="amenities-group amenities-duplicate"
            aria-hidden="true"
          >
            {ITEMS.map((item) => (
              <AmenityCard
                key={`duplicate-${item.title}`}
                item={item}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
