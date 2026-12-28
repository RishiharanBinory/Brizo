"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatedAnchor } from "./AnimatedButton";

const photos = [
  {
    src: "/images/hero/beach.webp",
    alt: "Polhena Beach",
    type: "beach",
  },
  {
    src: "/images/hero/room.webp",
    alt: "Boutique hotel accommodation",
    type: "room",
  },
  {
    src: "/images/hero/hotel.webp",
    alt: "Brizo Paradiso Hotel and swimming pool",
    type: "hotel",
  },
  {
    src: "/images/hero/dining.webp",
    alt: "Dining at Brizo Paradiso",
    type: "dining",
  },
  {
    src: "/images/hero/turtle.webp",
    alt: "Sea turtle experience",
    type: "turtle",
  },
  {
    src: "/images/hero/sunset.webp",
    alt: "Sunset on the southern coast",
    type: "sunset",
  },
];

export default function Hero() {
  const [active, setActive] = useState(2);

  const sliderRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(2);

  const scrollToPhoto = (
    index: number,
    behavior: ScrollBehavior = "smooth"
  ) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const card = slider.children[index] as HTMLElement;

    if (!card) return;

    const left =
      card.offsetLeft -
      (slider.clientWidth - card.offsetWidth) / 2;

    slider.scrollTo({
      left,
      behavior,
    });
  };

  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider) return;

    const observer = new ResizeObserver(() => {
      if (slider.clientWidth > 0) {
        scrollToPhoto(activeRef.current, "auto");
      }
    });

    observer.observe(slider);

    return () => observer.disconnect();
  }, []);

  const handleScroll = () => {
    const slider = sliderRef.current;

    if (!slider) return;

    const center =
      slider.scrollLeft + slider.clientWidth / 2;

    let closest = 0;
    let distance = Infinity;

    Array.from(slider.children).forEach(
      (element, index) => {
        const card = element as HTMLElement;

        const cardCenter =
          card.offsetLeft + card.offsetWidth / 2;

        const currentDistance = Math.abs(
          center - cardCenter
        );

        if (currentDistance < distance) {
          distance = currentDistance;
          closest = index;
        }
      }
    );

    activeRef.current = closest;
    setActive(closest);
  };

  return (
    <section id="home" className="brizo-hero">

      {/* Hero content */}

      <div className="brizo-hero-content">

        {/* Sea illustrations */}

        <div className="brizo-seashell">
          <Image
            src="/images/hero/seashell.png"
            alt=""
            width={240}
            height={180}
          />
        </div>

        <div className="brizo-coral">
          <Image
            src="/images/hero/coral.png"
            alt=""
            width={240}
            height={180}
          />
        </div>

        {/* Location */}

        <p className="brizo-hero-location">
          Polhena Beach, Sri Lanka
        </p>

        {/* Heading */}

        <h1 className="brizo-hero-title">
          A boutique hotel near Matara,

          <span className="brizo-hero-highlight">
            Polhena Beach
          </span>
        </h1>

        {/* Description */}

        <p className="brizo-hero-description">
          Easy access to a local family-friendly beach and
          yet a few minutes away from popular attractions
          such as Doctor House, Shimaguni, Madiha Beach,
          Mirissa and Weligama.
        </p>

        {/* Button */}

        <AnimatedAnchor
            href="#rooms"
            label="Explore your stay"
            className="brizo-hero-button"
          />

      </div>

      {/* Desktop Gallery */}

      <div className="brizo-desktop-gallery">

        {photos.map((photo) => (
          <div
            key={photo.type}
            className={`brizo-photo brizo-photo-${photo.type}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={
                photo.type === "hotel"
                  ? "36vw"
                  : "14vw"
              }
              priority={photo.type === "hotel"}
              className="brizo-photo-image"
            />
          </div>
        ))}

      </div>

      {/* Mobile Gallery */}

      <div className="brizo-mobile-gallery">

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="brizo-mobile-slider"
          aria-label="Hotel photo gallery"
        >
          {photos.map((photo, index) => (
            <div
              key={photo.type}
              className={`brizo-mobile-photo ${
                active === index ? "is-active" : ""
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="72vw"
                className="brizo-photo-image"
              />
            </div>
          ))}
        </div>

        {/* Pagination */}

        <div
          className="brizo-gallery-dots"
          aria-label="Gallery pagination"
        >
          {photos.map((photo, index) => (
            <button
              key={photo.type}
              type="button"
              aria-label={`Show ${photo.alt}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => scrollToPhoto(index)}
              className={`brizo-gallery-dot ${
                active === index ? "is-active" : ""
              }`}
            />
          ))}
        </div>

      </div>

    </section>
  );
}