"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

const BEACHES = [
  { name: "Turtle Beach", image: "beach-01.webp" },
  { name: "Polhena Beach", image: "beach-02.webp" },
  { name: "Mirissa", image: "beach-03.webp" },
  { name: "Madiha Beach", image: "beach-04.webp" },
  { name: "Weligama Beach", image: "beach-05.webp" },
  { name: "Jungle Beach", image: "beach-06.webp" },
  { name: "Hiriketiya Beach", image: "beach-07.webp" },
];

const MIDDLE = Math.floor(BEACHES.length / 2); // the centre card (Madiha Beach)

// Eased white fade. Opacity stays low for the first part, then ramps up near the edge,
// so there is no visible band where the fade begins.
// Pass the RGB of the neighbouring section's background.
const fadeStops = (rgb: string) =>
  `rgba(${rgb},0) 0%, rgba(${rgb},0.02) 20%, rgba(${rgb},0.08) 38%, rgba(${rgb},0.22) 55%, rgba(${rgb},0.5) 72%, rgba(${rgb},0.82) 88%, rgb(${rgb}) 100%`;

const TOP_RGB = "245,239,227"; // #f5efe3 (section above)
const BOTTOM_RGB = "255,255,255"; // #ffffff (section below)

// Photo + name. Used by both the phone grid and the desktop fan.
function BeachCard({ name, image }: { name: string; image: string }) {
  return (
    <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] border border-white/70 bg-[#d5e3df] shadow-xl">
      <img src={`/images/beaches/${image}`} alt={name} className="h-full w-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 pb-4 pt-14">
        <h3 className="text-center text-[15px] font-medium leading-tight text-white lg:text-[clamp(13px,1.2vw,17px)]">
          {name}
        </h3>
      </div>
    </div>
  );
}

export default function Beaches() {
  // Becomes true once, when the cards scroll into view. That starts the spread animation.
  const ref = useRef<HTMLDivElement>(null);
  const spread = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      id="beaches"
      className="relative overflow-hidden bg-[#315752] px-5 pb-32 pt-32 md:pb-44 md:pt-44"
    >
      <img
        src="/images/nattu-adnan-atSUvc1hMwk-unsplash.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/25" />

      {/* Top fade: #f5efe3 into the photo */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 md:h-56"
        style={{ background: `linear-gradient(to top, ${fadeStops(TOP_RGB)})` }}
      />

      {/* Bottom fade: photo into white */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 md:h-56"
        style={{ background: `linear-gradient(to bottom, ${fadeStops(BOTTOM_RGB)})` }}
      />

      <div className="relative mx-auto max-w-[1440px]">
        <h2 className="text-center font-display text-[40px] leading-tight text-white md:text-[64px]">
          Beaches near the hotel
        </h2>

        <div ref={ref} className="brizo-section-content">
          {/* ---------- PHONES + TABLETS: 2-column grid, the cards slide out from the middle ---------- */}
          <div className="mx-auto grid max-w-[420px] grid-cols-2 gap-x-4 gap-y-6 lg:hidden">
            {BEACHES.map((beach, index) => {
              const isLast = index === BEACHES.length - 1; // the 7th card sits alone, centred
              const col = index % 2;
              const row = Math.floor(index / 2);

              // Where the card sits while the cards are still stacked in the middle of the grid
              const stackX = isLast ? "0px" : col === 0 ? "calc((100% + 16px) / 2)" : "calc((100% + 16px) / -2)";
              const stackY = `calc(${1.5 - row} * (100% + 24px))`;
              const tilt = index % 2 === 0 ? "-6deg" : "6deg";

              return (
                <div
                  key={beach.image}
                  className={`transition-[translate,rotate] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isLast ? "col-span-2 w-[calc(50%-8px)] justify-self-center" : ""
                  }`}
                  style={{
                    translate: spread ? "0px 0px" : `${stackX} ${stackY}`,
                    rotate: spread ? "0deg" : tilt,
                    transitionDelay: spread ? `${150 + Math.abs(index - MIDDLE) * 90}ms` : "0ms",
                    zIndex: 10 - Math.abs(index - MIDDLE),
                    position: "relative",
                  }}
                >
                  <BeachCard {...beach} />
                </div>
              );
            })}
          </div>

          {/* ---------- DESKTOP: wide, gentle fan. Every name is fully visible ---------- */}
          {/* --w = card width. It shrinks on smaller laptops so the whole fan always fits. */}
          <div className="relative mx-auto hidden h-[calc(var(--w)*2.4)] w-full [--w:clamp(100px,11.2vw,170px)] lg:block">
            {BEACHES.map((beach, index) => {
              const offset = index - MIDDLE; // -3 ... 0 ... +3

              return (
                <div
                  key={beach.image}
                  className="absolute inset-x-0 top-0 flex justify-center"
                  style={{ zIndex: 10 - Math.abs(offset) }}
                >
                  {/* Every card turns around one far-away point below the cards (origin 587%).
                      9deg is the angle between two cards. Raise it to spread the fan more. */}
                  <div
                    className={`w-[var(--w)] origin-[50%_587%] transition-[rotate] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      spread ? "rotate-[calc(var(--i)*9deg)]" : "rotate-0"
                    }`}
                    // cards next to the centre move first, the outer ones follow
                    style={
                      {
                        "--i": offset,
                        transitionDelay: spread ? `${150 + Math.abs(offset) * 90}ms` : "0ms",
                      } as React.CSSProperties
                    }
                  >
                    <BeachCard {...beach} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}