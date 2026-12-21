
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
                initial={{
                  opacity: 0,
                  y: 16,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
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
          
          {/* Left side - Tropical island doodle */}
          <motion.div
            {...fadeIn}
            aria-hidden="true"
            className="pointer-events-none absolute -left-[200px] top-[28%] hidden w-[150px] text-navy xl:block"
          >
            <svg
              viewBox="0 0 220 180"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-auto w-full"
            >
              {/* Palm tree trunks */}
              <path d="M88 135 Q85 99 61 64 M77 135 Q77 97 56 65 M125 135 Q128 98 156 59 M137 135 Q140 100 162 60" />

              {/* Left palm leaves */}
              <path d="M58 61 Q30 43 9 62 Q12 33 58 61 Q25 18 12 33 Q36 18 58 61 Q38 9 58 12 Q75 27 58 61 Q79 19 97 22 Q77 35 58 61 Q99 35 116 49 Q85 46 58 61" />

              {/* Right palm leaves */}
              <path d="M159 57 Q125 34 107 53 Q116 27 159 57 Q131 9 120 19 Q151 6 159 57 Q166 8 191 14 Q174 27 159 57 Q197 22 212 45 Q185 38 159 57 Q197 42 210 65 Q182 51 159 57" />

              {/* Coconuts */}
              <circle cx="58" cy="66" r="4" />
              <circle cx="65" cy="66" r="4" />

              <circle cx="157" cy="62" r="4" />
              <circle cx="165" cy="62" r="4" />

              {/* Palm trunk details */}
              <path d="M63 80 L71 84 M70 94 L79 98 M76 109 L84 113 M79 124 L88 127 M145 80 L152 83 M138 94 L145 98 M132 109 L140 113 M128 123 L137 127" />

              {/* Small island and ocean waves */}
              <path d="M25 143 Q109 113 193 143" />

              <path d="M23 158 Q40 148 58 158 T93 158 T128 158 T163 158 T198 158" />

              <path d="M48 172 Q68 161 88 172 T128 172 T168 172" />
            </svg>
          </motion.div>

         
          {/* Right side - Hand-drawn sailboat */}
          <motion.div
            {...fadeIn}
            aria-hidden="true"
            className="pointer-events-none absolute -right-[200px] top-[-10%] hidden w-[150px] text-navy xl:block"
          >
            <svg
              viewBox="0 0 220 190"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-auto w-full"
            >

              {/* Main mast */}
              <path d="M105 15 L105 135" />

              {/* Left sail */}
              <path d="M99 30 Q64 82 39 119 Q73 114 99 119 Z" />

              {/* Right sail */}
              <path d="M111 38 Q149 67 170 119 Q142 114 111 119 Z" />

              {/* Flag */}
              <path d="M105 15 Q123 5 140 16 Q125 28 105 24" />

              {/* Sail details */}
              <path d="M93 48 Q76 82 63 99" />
              <path d="M116 58 Q140 85 151 106" />

              {/* Wooden boat shape */}
              <path d="M22 133 Q104 142 194 128 L170 153 Q105 174 47 150 Z" />

              {/* Wooden boat details */}
              <path d="M36 141 Q109 157 182 139" />
              <path d="M49 149 Q105 165 167 151" />

              {/* Ocean waves */}
              <path d="M21 167 Q36 158 51 167 T81 167 T111 167 T141 167 T171 167 T201 167" />

              <path d="M45 181 Q62 172 79 181 T113 181 T147 181 T181 181" />

            </svg>
          </motion.div>


          {/* Centre hotel image */}
          <div className="absolute left-1/2 top-1/2 aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2">

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
              }}
              className="group h-full w-full overflow-hidden rounded-full bg-[#d5e3df]"
            >

              <img
                src="/images/experience/experience-centre.webp"
                alt="Brizo Paradiso Hotel"
                className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />

            </motion.div>

            <p className="mt-4 text-center font-display text-3xl text-black">
              Brizo Paradiso
            </p>

          </div>

          {/* Nearby location circles */}
          {PLACES.map((place, index) => {

            // Calculate circular positions
            const angle =
              (index * 2 * Math.PI) / PLACES.length -
              Math.PI / 2;

            const radius = 41;

            const x =
              50 + radius * Math.cos(angle);

            const y =
              50 + radius * Math.sin(angle);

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
                  initial={{
                    opacity: 0,
                    scale: 0.7,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                  }}
                  whileHover={{
                    scale: 1.08,
                  }}
                  viewport={{
                    once: true,
                  }}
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
                  initial={{
                    opacity: 0,
                    y: 5,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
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
