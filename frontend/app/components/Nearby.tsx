"use client";

import { motion, MotionConfig } from "framer-motion";

const PLACES = [
  { src: "/images/experience/experience-01.webp", name: "Party Place - 1km" },
  { src: "/images/experience/experience-02.webp", name: "Mirissa Whale watching" },
  { src: "/images/experience/experience-03.webp", name: "The Doctor's House" },
  { src: "/images/experience/experience-04.webp", name: "Local Area" },
  { src: "/images/experience/experience-05.webp", name: "Weligama" },
  { src: "/images/experience/experience-06.webp", name: "Weligama Surf Beach" },
  { src: "/images/experience/experience-07.webp", name: "Matara" },
];

// Fade in once when scrolled into view
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function Nearby() {
  return (
    // Turns animations off automatically for people who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <section id="nearby" className="overflow-hidden bg-paper px-5 py-20 md:px-10 md:py-28">
        <motion.div {...fadeIn} className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-[42px] leading-none text-navy sm:text-[56px] md:text-[80px]">
            Location and
            <br />
            <span className="italic">Nearby Activities</span>
          </h2>
        </motion.div>

        {/* ---------- MOBILE + TABLET: big centre image, then a grid of circles ---------- */}
        <div className="mt-12 lg:hidden">
          <div className="mx-auto w-48 sm:w-56">
            <div className="aspect-square overflow-hidden rounded-full bg-[#d5e3df]">
              <img
                src="/images/experience/experience-centre.webp"
                alt="Brizo Paradiso Hotel"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 text-center font-display text-[24px] text-black">Brizo Paradiso</p>
          </div>

          {/* 2 per row on phones, 3 per row on tablets. A last single item is centred. */}
          <div className="mx-auto mt-12 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-10">
            {PLACES.map((place, index) => (
              <motion.div
                key={place.src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                className="w-[calc(50%-12px)] sm:w-[calc(33.333%-16px)]"
              >
                <div className="aspect-square overflow-hidden rounded-full bg-[#d5e3df]">
                  <img src={place.src} alt={place.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <p className="mt-3 text-center text-[15px] font-medium leading-snug text-black">{place.name}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ---------- DESKTOP: places arranged in a circle around the centre image ---------- */}
        <div className="relative mx-auto mt-20 hidden aspect-square w-full max-w-[1020px] lg:block">
          <div className="absolute left-1/2 top-1/2 aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group h-full w-full overflow-hidden rounded-full bg-[#d5e3df]"
            >
              <img
                src="/images/experience/experience-centre.webp"
                alt="Brizo Paradiso Hotel"
                className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
            </motion.div>
            <p className="mt-4 text-center font-display text-3xl text-black">Brizo Paradiso</p>
          </div>

          {PLACES.map((place, index) => {
            // Position each place around a circle, starting at the top
            const angle = (index * 2 * Math.PI) / PLACES.length - Math.PI / 2;
            const radius = 41; // bigger number = more space between the centre and the circles
            const x = 50 + radius * Math.cos(angle);
            const y = 50 + radius * Math.sin(angle);

            return (
              <div
                key={place.src}
                className="absolute aspect-square w-[16%] -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.08 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group h-full w-full overflow-hidden rounded-full bg-[#d5e3df]"
                >
                  <img
                    src={place.src}
                    alt={place.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
                  className="-mx-[15%] mt-3 text-center text-[16px] font-medium leading-tight text-black"
                >
                  {place.name}
                </motion.p>
              </div>
            );
          })}
        </div>

        <motion.div
          {...fadeIn}
          className="mx-auto mt-12 max-w-2xl text-center text-[16px] leading-relaxed text-navy/80 md:mt-16 md:text-[18px]"
        >
          <p>
            Discover the beauty of Sri Lanka&apos;s southern coast from Brizo Paradiso. Explore nearby beaches,
            coastal attractions, local dining and memorable experiences during your stay.
          </p>
          <p className="mt-4">
            Ask us where the turtles surface at dawn, which café makes the best hoppers, or when the tide is right
            for Polhena&apos;s reef.
          </p>
        </motion.div>
      </section>
    </MotionConfig>
  );
}