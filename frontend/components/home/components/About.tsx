
import React from "react";
import Link from "next/link";
import { PalmIsland, Starfish } from "./Doodles";

const STATS = [
  {
    value: "7",
    label: "Bedrooms",
  },
  {
    value: "300m",
    label: "to Madiha Beach",
  },
  {
    value: "600m",
    label: "to Polhena Beach",
  },
];

export function About() {
  return (
    <section className="
      relative bg-paper px-5 py-20
      md:px-10 md:py-28
    ">

      {/* Starfish decoration */}
      <Starfish className="
        absolute right-6 top-10
        h-12 w-12 rotate-12 text-navy
        md:right-[12%] md:top-16 md:h-16 md:w-16
      " />

      {/* Introduction content */}
      <div className="mx-auto max-w-4xl text-center">

        <p className="
          text-[16px] font-medium text-sea-deep
        ">
          Hello from Brizo Paradiso Hotel
        </p>

        <p className="
          mt-5 font-display text-[30px]
          leading-[1.2] text-navy
          md:text-[44px] md:leading-[1.15]
        ">
          Brizo Paradiso Hotel is a charming boutique hotel
          nestled within walking distance of the beach.
          Experience the warmth of Sri Lankan hospitality
          in a serene, locally rooted environment where{" "}
          <span className="italic text-sea-deep">
            every detail is crafted with care.
          </span>
        </p>
      </div>

      {/* Hotel statistics */}
      <div className="
        mx-auto mt-14 flex max-w-5xl
        flex-col items-center gap-8
        md:mt-16 md:flex-row
        md:justify-center md:gap-12
      ">

        {/* Palm tree decoration */}
        <PalmIsland className="
          h-24 w-32 shrink-0 text-navy
          md:h-28 md:w-36
        " />

        {/* Statistics */}
        <dl className="
          grid w-full max-w-2xl grid-cols-3
          divide-x divide-navy/15
        ">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="px-2 text-center md:px-6"
            >
              <dt className="sr-only">
                {stat.label}
              </dt>

              <dd className="
                font-display text-[36px]
                leading-none text-navy
                sm:text-[44px] md:text-[60px]
              ">
                {stat.value}
              </dd>

              <dd className="
                mt-3 font-body text-[12px]
                leading-snug text-navy/70
                sm:text-[13px] md:text-[14px]
              ">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Our Story button */}
      <div className="
        mt-10 flex justify-center md:mt-12
      ">
        <Link
          href="/about"
          className="
            inline-flex items-center justify-center
            rounded-full border border-navy
            bg-navy px-8 py-3.5
            font-body text-[15px] font-medium
            text-white transition-all duration-300
            hover:bg-transparent hover:text-navy
          "
        >
          Our Story
        </Link>
      </div>

    </section>
  );
}
