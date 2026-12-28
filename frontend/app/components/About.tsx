import Link from "next/link";
import { PalmIsland, Starfish } from "./Doodles";
import { AnimatedLink } from "./AnimatedButton";

const STATS = [
  { value: "7", label: "Bedrooms" },
  { value: "300m", label: "to Madiha Beach" },
  { value: "600m", label: "to Polhena Beach" },
];

export default function About() {
  return (
    <section id="about" className="relative bg-paper px-5 py-20 md:px-10 md:py-28">
      <Starfish
          className="pointer-events-none absolute
            right-4 top-6 h-10 w-10
            rotate-12 text-black
            md:right-[12%] md:top-10 md:h-16 md:w-16"
        />
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-[20px] font-medium text-sea-deep">Hello from Brizo Paradiso Hotel</h2>
        <p className="mt-5 font-display text-[15px] leading-[1.2] text-navy md:text-[36px] md:leading-[1.15]">
          Brizo Paradiso Hotel is a charming boutique hotel nestled within walking distance of the beach.
          Experience the warmth of Sri Lankan hospitality in a serene, locally rooted environment where{" "}
          <span className="text-sea-deep">every detail is crafted with care.</span>
        </p>
      </div>

<div className="brizo-section-content mx-auto flex max-w-5xl flex-col items-center gap-8 md:flex-row md:justify-center md:gap-12">
        <PalmIsland className="h-24 w-32 shrink-0 text-navy md:h-28 md:w-36" />

        <dl className="grid w-full max-w-2xl grid-cols-3 divide-x divide-navy/15">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-2 text-center md:px-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-[36px] leading-none text-navy sm:text-[44px] md:text-[60px]">{stat.value}</dd>
              <dd className="mt-3 text-[12px] leading-snug text-navy/70 sm:text-[13px] md:text-[14px]">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

     <div className="mt-10 flex justify-center md:mt-12">
      <AnimatedLink
        href="/about"
        label="Our Story"
      />
    </div>
    </section>
  );
}
