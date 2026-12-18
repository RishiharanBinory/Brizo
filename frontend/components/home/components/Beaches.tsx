
"use client";

import React from "react";
import { imageProps } from "./imageProps";

const BEACHES = [
  { name: "Turtle Beach", image: "beach-01.webp", rotation: -30, offset: 120 },
  { name: "Polhena Beach", image: "beach-02.webp", rotation: -20, offset: 55 },
  { name: "Mirissa", image: "beach-03.webp", rotation: -10, offset: 15 },
  { name: "Madiha Beach", image: "beach-04.webp", rotation: 0, offset: 0 },
  { name: "Weligama Beach", image: "beach-05.webp", rotation: 10, offset: 15 },
  { name: "Jungle Beach", image: "beach-06.webp", rotation: 20, offset: 55 },
  { name: "Hiriketiya Beach", image: "beach-07.webp", rotation: 30, offset: 120 },
];

export function Beaches() {
  return (
    <section
      id="beaches"
      className="relative overflow-hidden bg-[#315752] px-5 py-20 md:py-28"
    >
      {/* Background image */}
      <img
        {...imageProps("/images/beaches/beaches-water.webp")}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative mx-auto max-w-[1440px]">

        {/* Section heading */}
        <h2 className="text-center font-display text-[40px] leading-tight text-white md:text-[64px]">
          Beaches near the hotel
        </h2>

        {/* Curved beach cards */}
        <div className="
          no-scrollbar
          mt-16 flex snap-x snap-mandatory
          gap-5 overflow-x-auto pb-10
          md:mt-20 md:grid md:grid-cols-7
          md:gap-5 md:overflow-visible
          md:px-10 md:pb-36
        ">
          {BEACHES.map((beach) => (
            <div
              key={beach.image}
              className="
                w-[230px] shrink-0 snap-center
                md:w-full
                md:translate-y-[var(--offset)]
                md:rotate-[var(--rotation)]
                transition-transform duration-500
                ease-out md:hover:z-20
                md:hover:-translate-y-2
                md:hover:rotate-0
              "
              style={
                {
                  "--rotation": `${beach.rotation}deg`,
                  "--offset": `${beach.offset}px`,
                } as React.CSSProperties
              }
            >
              <div className="
                group relative aspect-[3/4]
                overflow-hidden rounded-[24px]
                bg-[#d5e3df] shadow-xl
              ">
                <img
                  {...imageProps(
                    `/images/beaches/${beach.image}`
                  )}
                  alt={beach.name}
                  className="
                    h-full w-full object-cover
                    transition-transform duration-700
                    group-hover:scale-105
                  "
                />

                {/* Beach name */}
                <div className="
                  absolute inset-x-0 bottom-0
                  bg-gradient-to-t from-black/75
                  to-transparent px-4 pb-5 pt-12
                ">
                  <h3 className="text-center font-body text-sm font-medium text-white">
                    {beach.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
