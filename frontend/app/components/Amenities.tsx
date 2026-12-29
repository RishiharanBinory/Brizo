"use client";

import { useEffect, useRef } from "react";
import type { PointerEvent, KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
type Amenity = {
  title: string;
  body: string;
  src: string;
  href?: string;
};

const ITEMS: Amenity[] = [
  {
    title: "Co-Working Space",
    body: "A comfortable workspace with unlimited Wi-Fi for digital nomads and remote workers.",
    src: "/images/amenities/coworking.webp",
    href: "/coworking",
  },
  {
    title: "Airport Transfer",
    body: "Airport pick-up and drop-off transport can be arranged on request.",
    src: "/images/amenities/airport.webp",
  },
  {
    title: "Rooftop Sun Terrace",
    body: "Enjoy breathtaking sunsets and panoramic views from our rooftop terrace.",
    src: "/images/about/about-roof.webp",
  },
  {
    title: "Swimming Pool",
    body: "Refresh yourself in our beautiful pool surrounded by tropical greenery.",
    src: "/images/amenities/pool.jpg",
  },
  {
    title: "Restaurant & Kitchen",
    body: "Savour authentic Sri Lankan cuisine prepared by our experienced chef.",
    src: "/images/amenities/dining.jpg",
  },
  {
    title: "Beach Access",
    body: "Just 300m from Madiha Beach and 600m from Polhena Beach.",
    src: "/images/amenities/beach.jpg",
  },
];

function AmenityCard({
  item,
  duplicate = false,
}: {
  item: Amenity;
  duplicate?: boolean;
}) {
  return (
    <article className="flex w-[280px] shrink-0 flex-col overflow-hidden rounded-[24px] bg-white sm:w-[320px] lg:w-[27vw]">

      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#e4e1d8]">
        <img
          src={item.src}
          alt={item.title}
          loading="lazy"
          draggable={false}
          className="pointer-events-none h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">

        <h3 className="font-display text-[26px] leading-tight text-navy md:text-[30px]">
          {item.title}
        </h3>

        <p className="mt-2 text-[15px] leading-relaxed text-navy/70">
          {item.body}
        </p>

        {/* Coworking text link */}
        {item.href && (
          <Link
            href={item.href}
            tabIndex={duplicate ? -1 : undefined}
            draggable={false}
            className="group mt-3 inline-flex items-center gap-1.5 self-start text-[14px] font-medium text-navy underline-offset-4 transition-colors hover:text-sea-deep hover:underline"
          >
            View Details

            <ArrowUpRight
              size={15}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        )}

      </div>
    </article>
  );
}

export default function Amenities() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  const isHovered = useRef(false);
  const isFocused = useRef(false);
  const isPressed = useRef(false);
  const isDragging = useRef(false);
  const preventClick = useRef(false);
  const keyboardPaused = useRef(false);

  const startX = useRef(0);
  const startScroll = useRef(0);
  const resumeAfter = useRef(0);

  const SCROLL_SPEED = 30;
  const RESUME_DELAY = 2000;

  {/* Keep scrolling inside the repeated middle group */}
  function normalizePosition(position: number) {
    const width = groupRef.current?.offsetWidth ?? 0;

    if (!width) return position;

    return width + (((position - width) % width) + width) % width;
  }

  {/* Automatic scrolling animation */}
  useEffect(() => {
    const slider = sliderRef.current;
    const group = groupRef.current;

    if (!slider || !group) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frameId: number;
    let lastTime = 0;
    let position = group.offsetWidth;

    slider.scrollLeft = position;

    function animate(time: number) {
      if (!slider || !group) return;

      const delta = lastTime
        ? Math.min(time - lastTime, 50)
        : 0;

      lastTime = time;

      const shouldPause =
        isHovered.current ||
        isFocused.current ||
        isPressed.current ||
        keyboardPaused.current ||
        motionPreference.matches ||
        document.hidden ||
        time < resumeAfter.current;

      if (shouldPause) {
        position = slider.scrollLeft;
      } else {
        position += (SCROLL_SPEED * delta) / 1000;

        position = normalizePosition(position);

        slider.scrollLeft = position;
      }

      frameId = requestAnimationFrame(animate);
    }

    frameId = requestAnimationFrame(animate);

    const observer = new ResizeObserver(() => {
      position = normalizePosition(slider.scrollLeft);
      slider.scrollLeft = position;
    });

    observer.observe(group);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, []);

  {/* Start desktop drag or mobile swipe */}
  function handlePointerDown(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (event.button !== 0 || !sliderRef.current) return;

    isPressed.current = true;
    isDragging.current = false;
    preventClick.current = false;

    startX.current = event.clientX;
    startScroll.current = sliderRef.current.scrollLeft;
  }

  {/* Move cards in either direction */}
  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (!isPressed.current || !sliderRef.current) return;

    const distance = event.clientX - startX.current;

    // Prevent accidental dragging when clicking a link
    if (!isDragging.current && Math.abs(distance) < 6) {
      return;
    }

    if (!isDragging.current) {
      isDragging.current = true;
      preventClick.current = true;

      event.currentTarget.setPointerCapture(
        event.pointerId
      );

      sliderRef.current.style.cursor = "grabbing";
    }

    sliderRef.current.scrollLeft = normalizePosition(
      startScroll.current - distance
    );
  }

  {/* Finish dragging and resume automatic scrolling */}
  function stopDragging(
    event?: PointerEvent<HTMLDivElement>
  ) {
    isPressed.current = false;
    isDragging.current = false;

    if (sliderRef.current) {
      sliderRef.current.style.cursor = "grab";
    }

    if (
      event &&
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    }

    resumeAfter.current =
      performance.now() + RESUME_DELAY;
  }

function moveAmenity(direction: number) {
  const slider = sliderRef.current;

  if (!slider) return;

  const card = groupRef.current
    ?.firstElementChild as HTMLElement | null;

  const distance = (card?.offsetWidth ?? 280) + 24;

  resumeAfter.current = performance.now() + RESUME_DELAY;

  slider.scrollLeft = normalizePosition(slider.scrollLeft);

  slider.scrollTo({
    left: slider.scrollLeft + direction * distance,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

  {/* Keyboard navigation without visible buttons */}
  function handleKeyDown(
    event: KeyboardEvent<HTMLDivElement>
  ) {
    if (!sliderRef.current) return;

    // Preserve normal keyboard behaviour for the View Details link
    if (event.target !== event.currentTarget) return;

    const card =
      groupRef.current?.firstElementChild as HTMLElement | null;

    const distance = (card?.offsetWidth ?? 280) + 24;

    if (event.key === "ArrowRight") {
      event.preventDefault();

      sliderRef.current.scrollLeft = normalizePosition(
        sliderRef.current.scrollLeft + distance
      );
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();

      sliderRef.current.scrollLeft = normalizePosition(
        sliderRef.current.scrollLeft - distance
      );
    }

    if (event.key === " ") {
      event.preventDefault();
      keyboardPaused.current = !keyboardPaused.current;
    }
  }

  return (
    <section
      id="amenities"
      className="overflow-hidden bg-paper"
    >

      {/* Section heading */}
     <div className="brizo-heading-spacing px-5 text-center md:px-10">
        <h2 className="font-display text-[38px] leading-tight text-navy md:text-[56px]">
          Hotel Amenities
        </h2>
      </div>

      {/* Interactive slider */}
      <div
        ref={sliderRef}
        tabIndex={0}
        aria-label="Hotel amenities. Drag or use arrow keys to browse. Press Space to toggle automatic scrolling."
        className="no-scrollbar w-full cursor-grab touch-pan-y select-none overflow-x-auto"

        onMouseEnter={() => {
          isHovered.current = true;
        }}

        onMouseLeave={() => {
          isHovered.current = false;

          if (isPressed.current && !isDragging.current) {
            stopDragging();
          }

          resumeAfter.current =
            performance.now() + RESUME_DELAY;
        }}

        onFocusCapture={() => {
          isFocused.current = true;
        }}

        onBlurCapture={(event) => {
          if (
            !event.currentTarget.contains(
              event.relatedTarget as Node | null
            )
          ) {
            isFocused.current = false;
          }
        }}

        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        onLostPointerCapture={stopDragging}

        onKeyDown={handleKeyDown}

        onWheel={() => {
          resumeAfter.current =
            performance.now() + RESUME_DELAY;
        }}

        onClickCapture={(event) => {
          if (preventClick.current) {
            event.preventDefault();
            event.stopPropagation();

            preventClick.current = false;
          }
        }}
      >

        <div className="flex w-max">

          {/* First duplicate group */}
          <div
            className="flex shrink-0 gap-6 pr-6"
            aria-hidden="true"
          >
            {ITEMS.map((item) => (
              <AmenityCard
                key={`before-${item.title}`}
                item={item}
                duplicate
              />
            ))}
          </div>

          {/* Original group */}
          <div
            ref={groupRef}
            className="flex shrink-0 gap-6 pr-6"
          >
            {ITEMS.map((item) => (
              <AmenityCard
                key={item.title}
                item={item}
              />
            ))}
          </div>

          {/* Final duplicate group */}
          <div
            className="flex shrink-0 gap-6 pr-6"
            aria-hidden="true"
          >
            {ITEMS.map((item) => (
              <AmenityCard
                key={`after-${item.title}`}
                item={item}
                duplicate
              />
            ))}
          </div>
        </div>
         </div>

            {/* Amenities navigation buttons */}

         <div className="mt-6 flex items-center justify-center gap-3">

        <button
          type="button"
          aria-label="Previous amenity"
          onClick={() => moveAmenity(-1)}
          className="flex h-11 w-11 items-center justify-center
            rounded-full border border-navy/30 bg-white
            text-black transition-colors duration-300
            hover:border-[#17A9BF] hover:bg-[#17A9BF]
            hover:text-white"
        >
          <ArrowLeft size={20} strokeWidth={1.8} />
        </button>

        <button
          type="button"
          aria-label="Next amenity"
          onClick={() => moveAmenity(1)}
          className="flex h-11 w-11 items-center justify-center
            rounded-full border border-navy/30 bg-white
            text-black transition-colors duration-300
            hover:border-[#17A9BF] hover:bg-[#17A9BF]
            hover:text-white"
        >
          <ArrowRight size={20} strokeWidth={1.8} />
        </button>

          </div>

    </section>
  );
}