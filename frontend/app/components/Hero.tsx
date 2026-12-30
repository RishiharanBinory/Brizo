"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatedAnchor } from "./AnimatedButton";
import { Star } from "lucide-react";

type Phase = "mask" | "reveal" | "ready";

// Golden shimmer intro timing (milliseconds).
const INTRO_TEXT = "Brizo Paradiso";
const LETTER_DELAY = 120;
const INTRO_HOLD = 1400;
const INTRO_FADE = 500;

// Existing cinematic hero transition — unchanged.
const HERO_REVEAL_DURATION = 2200;

const photos = [
  { src: "/images/hero/beach.webp", alt: "Polhena Beach", type: "beach" },
  { src: "/images/hero/room.webp", alt: "Boutique hotel accommodation", type: "room" },
  { src: "/images/hero/hotel.webp", alt: "Brizo Paradiso Hotel and swimming pool", type: "hotel" },
  { src: "/images/hero/dining.webp", alt: "Dining at Brizo Paradiso", type: "dining" },
  { src: "/images/hero/turtle.webp", alt: "Sea turtle experience", type: "turtle" },
];

const TITLE = "A boutique hotel near Matara";
const HIGHLIGHT = "Polhena Beach";
const DESCRIPTION = "Easy access to a local family-friendly beach and yet a few minutes away from popular attractions such as Doctor House, Shimaguni, Madiha Beach, Mirissa and Weligama.";

type HeroProps = {
  imageSrc?: string;
  ctaHref?: string;
};

export default function Hero({
  ctaHref = "#rooms",
}: HeroProps = {}) {
  const [phase, setPhase] = useState<Phase>("mask");
  const [introActive, setIntroActive] = useState(true);
  const [typedCount, setTypedCount] = useState(0);
  const [introLeaving, setIntroLeaving] = useState(false);
  const [active, setActive] = useState(2);
  const sliderRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(2);
  const finishIntro = useCallback(() => {
    setIntroActive(false);
    setPhase("ready");
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { if (media.matches) finishIntro(); };
    sync();
    if (window.location.hash) finishIntro();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [finishIntro]);

  useEffect(() => {
    if (!introActive || window.location.hash ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo({ top: 0, behavior: "instant" });

    let timer = 0;
    let count = 0;
    let cancelled = false;

    function beginExit() {
      if (cancelled) return;
      setIntroLeaving(true);
      timer = window.setTimeout(() => {
        if (cancelled) return;
        setIntroActive(false);
        setPhase("reveal");
      }, INTRO_FADE);
    }

    function typeNext() {
      if (cancelled) return;
      count += 1;
      setTypedCount(count);
      timer = window.setTimeout(
        count < INTRO_TEXT.length ? typeNext : beginExit,
        count < INTRO_TEXT.length ? LETTER_DELAY : INTRO_HOLD
      );
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finishIntro();
    };

    document.addEventListener("keydown", onKey);
    timer = window.setTimeout(typeNext, LETTER_DELAY);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [introActive, finishIntro]);

  useEffect(() => {
    if (phase !== "reveal") return;
    const timeout = window.setTimeout(finishIntro, HERO_REVEAL_DURATION);
    return () => window.clearTimeout(timeout);
  }, [phase, finishIntro]);

  const scrollToPhoto = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const slider = sliderRef.current;
    const card = slider?.children[index] as HTMLElement | undefined;
    if (!slider || !card) return;
    slider.scrollTo({
      left: card.offsetLeft - (slider.clientWidth - card.offsetWidth) / 2,
      behavior,
    });
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    function centerActive() {
      if (slider && slider.clientWidth > 0) scrollToPhoto(activeRef.current, "auto");
    }
    centerActive();
    const observer = new ResizeObserver(centerActive);
    observer.observe(slider);
    return () => observer.disconnect();
  }, [scrollToPhoto]);

  const handleScroll = () => {
    const slider = sliderRef.current;
    if (!slider || slider.clientWidth === 0) return;
    const center = slider.scrollLeft + slider.clientWidth / 2;
    let closest = 0;
    let distance = Infinity;
    Array.from(slider.children).forEach((element, index) => {
      const card = element as HTMLElement;
      const currentDistance = Math.abs(center - (card.offsetLeft + card.offsetWidth / 2));
      if (currentDistance < distance) {
        distance = currentDistance;
        closest = index;
      }
    });
    activeRef.current = closest;
    setActive(closest);
  };

  return (
    <>
      <section id="home" className="brizo-hero" data-intro-phase={phase}>
        <div className="brizo-hero-content">
          <div className="brizo-seashell">
            <Image src="/images/hero/seashell-new.png" alt="" width={240} height={180} />
          </div>
          <div className="brizo-coral">
            <Image src="/images/hero/coral-new.png" alt="" width={240} height={180} />
          </div>
          <p className="brizo-hero-location">Polhena Beach, Sri Lanka</p>
          <h1 className="brizo-hero-title" aria-label={TITLE + " " + HIGHLIGHT}>
            <span aria-hidden="true" className="brizo-intro-title-line">
              {TITLE}
            </span>
            <span className="brizo-hero-highlight" aria-hidden="true">
              {HIGHLIGHT}
            </span>
          </h1>
          <p className="brizo-hero-description">{DESCRIPTION}</p>
          <div className="brizo-intro-button-wrap">
          <AnimatedAnchor
            href={ctaHref}
            label="Explore your stay"
            className="brizo-hero-button"
          />

          {/* Google review rating */}
          <a
            href="https://www.google.com/maps/search/?api=1&query=Brizo+Paradiso+Hotel+Matara"
            target="_blank"
            rel="noopener noreferrer"
            className="brizo-google-rating"
            aria-label="View Google reviews for Brizo Paradiso Hotel"
          >
            <svg
              className="brizo-google-icon"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M43.61 24.46c0-1.36-.12-2.67-.35-3.96H24v7.49h11.01a9.41 9.41 0 0 1-4.08 6.18v5.13h6.61c3.86-3.56 6.07-8.8 6.07-14.84z"
              />
              <path
                fill="#34A853"
                d="M24 44c5.51 0 10.13-1.83 13.51-4.96l-6.61-5.13c-1.83 1.23-4.17 1.95-6.9 1.95-5.32 0-9.82-3.59-11.43-8.42H5.73v5.29A20 20 0 0 0 24 44z"
              />
              <path
                fill="#FBBC05"
                d="M12.57 27.44A12 12 0 0 1 12 24c0-1.19.2-2.34.57-3.44v-5.29H5.73A20 20 0 0 0 4 24c0 3.23.77 6.29 1.73 8.73z"
              />
              <path
                fill="#EA4335"
                d="M24 12.14c3 0 5.69 1.03 7.81 3.05l5.85-5.85C34.12 6.04 29.51 4 24 4 16.18 4 9.42 8.48 5.73 15.27l6.84 5.29C14.18 15.73 18.68 12.14 24 12.14z"
              />
            </svg>
            <span className="brizo-google-stars" aria-hidden="true">
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  size={16}
                  fill="currentColor"
                  strokeWidth={1.5}
                />
              ))}
            </span>

            <span className="brizo-google-score">
              5.0/5
            </span>

            <span className="brizo-google-label">
              · 100+ reviews
            </span>
          </a>
        </div>
        </div>

        <div className="brizo-desktop-gallery">
          {photos.map((photo) => (
            <div key={photo.type} className={`brizo-photo brizo-photo-${photo.type}`}>
              <Image src={photo.src} alt={photo.alt} fill
                sizes={photo.type === "hotel" ? "38vw" : "16vw"}
                priority={photo.type === "hotel"} className="brizo-photo-image" />
            </div>
          ))}
        </div>

        <div className="brizo-mobile-gallery">
          <div ref={sliderRef} onScroll={handleScroll} className="brizo-mobile-slider" aria-label="Hotel photo gallery">
            {photos.map((photo, index) => (
              <div key={photo.type} className={`brizo-mobile-photo ${active === index ? "is-active" : ""}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="72vw" className="brizo-photo-image" />
              </div>
            ))}
          </div>
          <div className="brizo-gallery-dots" aria-label="Gallery pagination">
            {photos.map((photo, index) => (
              <button key={photo.type} type="button" aria-label={`Show ${photo.alt}`}
                aria-current={active === index ? "true" : undefined}
                onClick={() => scrollToPhoto(index)}
                className={`brizo-gallery-dot ${active === index ? "is-active" : ""}`} />
            ))}
          </div>
        </div>
      </section>

      {introActive && (
        <div
          className={`brizo-hero-intro brizo-new-intro brizo-golden-intro${introLeaving ? " is-leaving" : ""}`}
          style={{ transitionDuration: `${INTRO_FADE}ms` }}
          aria-hidden="true"
        >
                <div className="brizo-golden-title">
            <span className="brizo-golden-reserve">
              {INTRO_TEXT}
            </span>

            <span className="brizo-golden-text">
              {INTRO_TEXT.slice(0, typedCount)
                .split("")
                .map((letter, index) => (
                  <span
                    key={index}
                    className="brizo-shimmer-letter"
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </span>
                ))}
            </span>

            {/* Coastal location reveal */}
            <span
              className={`brizo-golden-location ${
                typedCount === INTRO_TEXT.length
                  ? "is-visible"
                  : ""
              }`}
            >
              Polhena · Sri Lanka
            </span>
          </div>

          {/* Intro-only styles. Existing globals.css stays unchanged. */}
          <style>{`
            .brizo-new-intro.brizo-golden-intro {
              display: grid;
              place-items: center;
              padding: 24px;
              background: #f7f1e4;
              color: #13284a;
              opacity: 1;
              transition-property: opacity;
              transition-timing-function: ease-in-out;
          
            }
    
            .brizo-new-intro.brizo-golden-intro.is-leaving {
              opacity: 0;
            }

            .brizo-golden-intro .brizo-golden-title {
              position: relative;
              font-family: var(--font-hero-serif, Georgia), serif;
              font-size: clamp(28px, 6vw, 84px);
              font-weight: 400;
              line-height: 1.1;
              white-space: nowrap;
            }

            .brizo-golden-intro .brizo-golden-reserve {
              visibility: hidden;
            }

            .brizo-golden-intro .brizo-golden-text {
              position: absolute;
              top: 0;
              left: 0;
              white-space: pre;
            }

            .brizo-golden-intro .brizo-shimmer-letter {
              display: inline-block;
              animation: brizo-golden-shimmer 850ms
                cubic-bezier(.22, 1, .36, 1) both;
            }
                /* Coastal location text */

            .brizo-golden-intro .brizo-golden-location {
              display: block;

              margin-top: 18px;

              font-family: var(--font-hero-sans, Arial), sans-serif;
              font-size: clamp(10px, 1vw, 14px);
              font-weight: 400;

              letter-spacing: 0.3em;
              text-transform: uppercase;
              text-align: center;

              color: #8b7952;
              opacity: 0;
              transform: translateY(12px);
            }


            /* Location entrance animation */

            .brizo-golden-intro .brizo-golden-location.is-visible {
              animation: brizo-location-fade-up
                800ms cubic-bezier(.22, 1, .36, 1)
                250ms both;
            }


            /* Gentle fade-up effect */

            @keyframes brizo-location-fade-up {
              from {
                opacity: 0;
                transform: translateY(12px);
              }

              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            @keyframes brizo-golden-shimmer {
              0% {
                opacity: 0;
                color: #c8aa65;
                filter: blur(4px);
              }
              40% {
                opacity: 1;
                color: #c8aa65;
                text-shadow: 0 0 10px #e3ce96;
              }
              100% {
                opacity: 1;
                color: #13284a;
                filter: blur(0);
                text-shadow: none;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .brizo-new-intro.brizo-golden-intro {
                display: none !important;
              }
            }
              /* Final mobile intro overrides */

                @media (max-width: 767px) {

                  .brizo-new-intro.brizo-golden-intro
                  .brizo-golden-title {
                  transform: translateY(-25px);
                    font-size: clamp(30px, 12vw, 48px) !important;
                    text-align: center;
                  }

                  .brizo-new-intro.brizo-golden-intro
                  .brizo-golden-location {
                    font-size: 10px !important;
                    letter-spacing: 0.08em !important;

                    display: block;
                    width: max-content;
                    margin: 14px auto 0;
                    text-align: center;
                  }
                }
          `}</style>
        </div>
      )}

      <noscript><style>{`
        .brizo-new-intro { display: none !important; }
        .brizo-hero[data-intro-phase] .brizo-hero-content,
        .brizo-hero[data-intro-phase] .brizo-desktop-gallery,
        .brizo-hero[data-intro-phase] .brizo-mobile-gallery,
        .brizo-site-navbar { opacity: 1 !important; visibility: visible !important; pointer-events: auto !important; }
      `}</style></noscript>
    </>
  );
}
