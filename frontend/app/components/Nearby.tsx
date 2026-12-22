"use client";

import { motion, MotionConfig } from "framer-motion";

const PLACES = [
  {
    src: "/images/experience/experience-01.webp",
    name: "Party Place - 1km",
  },
  {
    src: "/images/experience/experience-02.webp",
    name: "Mirissa Whale watching",
  },
  {
    src: "/images/experience/experience-03.webp",
    name: "The Doctor's House",
  },
  {
    src: "/images/experience/experience-04.webp",
    name: "Local Area",
  },
  {
    src: "/images/experience/experience-05.webp",
    name: "Weligama",
  },
  {
    src: "/images/experience/experience-06.webp",
    name: "Weligama Surf Beach",
  },
  {
    src: "/images/experience/experience-07.webp",
    name: "Matara",
  },
];

// Fade in when scrolled into view
const fadeIn = {
  initial: {
    opacity: 0,
    y: 20,
  },
  whileInView: {
    opacity: 1,
    y: 0,
  },
  viewport: {
    once: true,
  },
  transition: {
    duration: 0.6,
  },
};

export default function Nearby() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="nearby"
        className="overflow-hidden bg-paper px-5 pb-4 pt-20 md:px-10 md:pb-6 md:pt-28"
      >

        {/* Section heading */}
        <motion.div
          {...fadeIn}
          className="mx-auto max-w-5xl text-center"
        >
          <h2 className="font-display text-[42px] leading-none text-navy sm:text-[56px] md:text-[80px]">
            Location and
            <br />
            <span className="italic">
              Nearby Activities
            </span>
          </h2>
        </motion.div>

        {/* ===================================
            MOBILE AND TABLET LAYOUT
        =================================== */}

        <div className="mt-12 lg:hidden">

          {/* Centre hotel image */}
          <div className="mx-auto w-48 sm:w-56">
            <div className="aspect-square overflow-hidden rounded-full bg-[#d5e3df]">
              <img
                src="/images/experience/experience-centre.webp"
                alt="Brizo Paradiso Hotel"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-3 text-center font-display text-[24px] text-black">
              Brizo Paradiso
            </p>
          </div>

          {/* Mobile location grid */}
          <div className="mx-auto mt-12 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-10">
            {PLACES.map((place, index) => (
              <motion.div
                key={place.src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  margin: "0px 0px -60px 0px",
                }}
                transition={{
                  duration: 0.5,
                  delay: (index % 2) * 0.1,
                }}
                className="w-[calc(50%_-_12px)] sm:w-[calc(33.333%_-_16px)]"
              >
                <div className="aspect-square overflow-hidden rounded-full bg-[#d5e3df]">
                  <img
                    src={place.src}
                    alt={place.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className="mt-3 text-center text-[15px] font-medium leading-snug text-black">
                  {place.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===================================
            DESKTOP CIRCULAR LAYOUT
        =================================== */}

        <div className="relative mx-auto mt-16 hidden aspect-square w-full max-w-[1020px] lg:block">

          {/* Dolphin doodle - Top right */}
          <motion.div
            {...fadeIn}
            aria-hidden="true"
            className="pointer-events-none absolute -right-[105px] top-[-10%] hidden w-[100px] xl:block 2xl:-right-[185px] 2xl:w-[155px]"
          >
            <img
              src="/images/dolphin.png"
              alt=""
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </motion.div>

          {/* Fishing doodle - Middle left */}
          <motion.div
            {...fadeIn}
            aria-hidden="true"
            className="pointer-events-none absolute -left-[105px] top-[30%] hidden w-[100px] xl:block 2xl:-left-[185px] 2xl:w-[155px]"
          >
            <img
              src="/images/fishing.png"
              alt=""
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </motion.div>

          {/* Seahorse doodle - Bottom right */}
          <motion.div
            {...fadeIn}
            aria-hidden="true"
            className="pointer-events-none absolute -right-[105px] top-[76%] hidden w-[100px] xl:block 2xl:-right-[185px] 2xl:w-[155px]"
          >
            <img
              src="/images/seahorse.png"
              alt=""
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </motion.div>

         {/* Centre hotel image */}
        <div className="absolute left-1/2 top-1/2 aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2">

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#d5e3df]"
          >
            <img
              src="/images/experience/experience-centre.webp"
              alt="Brizo Paradiso Hotel"
              className="h-[65%] w-[65%] object-contain transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </motion.div>

          <p className="mt-4 text-center font-display text-3xl text-black">
            Brizo Paradiso
          </p>

        </div>

          {/* Nearby location circles */}
          {PLACES.map((place, index) => {

            const angle =
              (index * 2 * Math.PI) / PLACES.length -
              Math.PI / 2;

            const radius = 41;

            const x = 50 + radius * Math.cos(angle);
            const y = 50 + radius * Math.sin(angle);

            return (
              <div
                key={place.src}
                className="absolute aspect-square w-[16%] -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                }}
              >

                {/* Location photograph */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.08 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="group h-full w-full overflow-hidden rounded-full bg-[#d5e3df]"
                >
                  <img
                    src={place.src}
                    alt={place.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />
                </motion.div>

                {/* Location name */}
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1 + 0.2,
                  }}
                  className="-mx-[15%] mt-3 text-center text-[16px] font-medium leading-tight text-black"
                >
                  {place.name}
                </motion.p>
              </div>
            );
          })}
        </div>

        {/* ===================================
            DISCOVER THE SOUTHERN COAST
        =================================== */}

        <motion.div
          {...fadeIn}
          className="mx-auto mt-10 max-w-5xl md:mt-12"
        >
          <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10">

            {/* Left side - Heading */}
            <div className="text-center md:border-r md:border-[#B59A65]/40 md:py-2 md:pr-10 md:text-left">
              <h3 className="font-display text-[34px] leading-[1.1] text-navy sm:text-[40px] md:text-[48px]">
                Discover the
                <br className="hidden md:block" />
                {" "}southern coast.
              </h3>
            </div>

            {/* Right side - Description */}
            <div className="text-center md:text-left">
              <p className="text-[15px] leading-[1.8] text-navy/75 md:text-[17px]">
                Explore nearby beaches, coastal attractions,
                local dining and memorable experiences during
                your stay. Ask our team about hidden coastal
                spots and local favourites.
              </p>
            </div>

          </div>
        </motion.div>

      </section>
    </MotionConfig>
  );
}