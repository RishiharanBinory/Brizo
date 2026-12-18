
"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { imageProps } from "./imageProps";


const EXPERIENCE_IMAGES = [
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
    name: "Weligama ",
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

export function Nearby() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="nearby"
      className="overflow-hidden bg-cream px-5 py-20 md:px-10 md:py-28"
    >
      {/* Section heading */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl text-center"
      >
       <h2 className="
          font-display text-[42px] leading-none
          text-navy sm:text-[56px] md:text-[80px]
        ">
          Location and
          <br />
          <span className="italic">Nearby Activities</span>
        </h2>
      </motion.div>

      {/* Circular image arrangement */}
      <div className="
        relative mx-auto mt-12
        aspect-square w-full max-w-[760px]
        md:mt-16
      ">

        {/* Main central image */}
        <div className="
          absolute left-1/2 top-1/2
          aspect-square w-[40%]
          -translate-x-1/2 -translate-y-1/2
        ">
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.9 }
            }
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
              group h-full w-full overflow-hidden
              rounded-full bg-[#d5e3df]
            "
          >
            <img
              {...imageProps(
                "/images/experience/experience-centre.webp"
              )}
              alt="Brizo Paradiso Hotel"
              className="
                h-full w-full object-cover
                transition-transform duration-700
                motion-safe:group-hover:scale-105
              "
            />
          </motion.div>

          {/* Central image name */}
          <p className="
            mt-2 text-center font-display
            text-[16px] text-black
            sm:text-xl md:mt-4 md:text-2xl
          ">
            Brizo Paradiso
          </p>
        </div>

        {/* Seven surrounding images */}
        {EXPERIENCE_IMAGES.map((image, index) => {

          const angle =
            (index * 2 * Math.PI) /
              EXPERIENCE_IMAGES.length -
            Math.PI / 2;

          const radius = 38;

          const x = 50 + radius * Math.cos(angle);
          const y = 50 + radius * Math.sin(angle);

          return (
            <div
              key={image.src}
              className="
                absolute aspect-square w-[17%]
                -translate-x-1/2 -translate-y-1/2
              "
              style={{
                left: `${x}%`,
                top: `${y}%`,
              }}
            >
              {/* Circular image */}
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, scale: 0.7 }
                }
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { scale: 1.08 }
                }
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="
                  group h-full w-full
                  overflow-hidden rounded-full
                  bg-[#d5e3df]
                "
              >
                <img
                  {...imageProps(image.src)}
                  alt={image.name}
                  loading="lazy"
                  className="
                    h-full w-full object-cover
                    transition-transform duration-700
                    motion-safe:group-hover:scale-105
                  "
                />
              </motion.div>

              {/* Individual image name */}
              <motion.p
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 5 }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: reduceMotion
                    ? 0
                    : index * 0.1 + 0.2,
                }}
                className="
                  mt-2 text-center font-body
                  text-[10px] font-medium
                  leading-tight text-black
                  sm:text-[13px]
                  md:mt-3 md:text-[15px]
                "
              >
                {image.name}
              </motion.p>
            </div>
          );
        })}
      </div>

      {/* About us description */}
      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 20 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="
          mx-auto mt-12 max-w-2xl
          text-center font-body text-[16px]
          leading-relaxed text-navy/80
          md:mt-16 md:text-[18px]
        "
      >
        <p>
          Discover the beauty of Sri Lanka's southern coast
          from Brizo Paradiso. Explore nearby beaches,
          coastal attractions, local dining and memorable
          experiences during your stay.
        </p>
         

        <p className="mt-4">
          Ask us where the turtles surface at dawn,
          which café makes the best hoppers,
          or when the tide is right for Polhena&apos;s reef.
        </p>
      </motion.div>
    </section>
  );
}
