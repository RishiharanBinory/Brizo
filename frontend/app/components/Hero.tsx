"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { AnimatedAnchor } from "./AnimatedButton";
import { maskContours, type Contour } from "./hero-mask-data";
import { Star } from "lucide-react";

type Phase = "mask" | "reveal" | "ready";

const MASK_DURATION = 4750;
const FINAL_OPEN_AT = 4020;
const PHOTO_FADE_START = 3780;
const PALETTE = [[250, 247, 241], [250, 247, 241], [250, 247, 241]] as const;
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function toPath(points: Contour) {
  return "M" + points.map(([x, y]) =>
    x.toFixed(2) + " " + y.toFixed(2)
  ).join("L") + "Z";
}

function detailPaths(paths: Contour[], scale: number) {
  if (scale < .003) return "";
  return paths.map((points) => {
    const cx = points.reduce((sum, p) => sum + p[0], 0) / points.length;
    const cy = points.reduce((sum, p) => sum + p[1], 0) / points.length;
    return toPath(points.map(([x, y]) => [
      cx + (x - cx) * scale, cy + (y - cy) * scale,
    ]));
  }).join("");
}

function blend(a: readonly number[], b: readonly number[], t: number) {
  return "rgb(" + a.map((v, i) => Math.round(lerp(v, b[i], t))).join(",") + ")";
}

// Deform the perimeter locally while keeping the shape centered.
function organicMorph(a: Contour, b: Contour, t: number, amount = .16): Contour {
  return a.map(([x, y], i) => {
    const phase = i / a.length * Math.PI * 2;
    const local = clamp(t + Math.sin(Math.PI * t) * amount *
      (.65 * Math.sin(phase * 2 + .5) + .35 * Math.cos(phase * 3 - 1)));
    const q = smooth(local);
    return [lerp(x, b[i][0], q), lerp(y, b[i][1], q)];
  });
}

function scaled(points: Contour, k: number): Contour {
  return points.map(([x, y]) => [x * k, y * k]);
}

// Convert the existing circle's point order into a wide, rounded,
// viewport-shaped aperture. It extends beyond all four screen corners.
function fullAperture(width: number, height: number): Contour {
  return maskContours.finalCircle.map(([x, y]) => {
    const a = Math.atan2(y, x);
    const cx = Math.cos(a), cy = Math.sin(a);
    const radius = 1 / Math.pow(
      Math.pow(Math.abs(cx), 12) + Math.pow(Math.abs(cy), 12), 1 / 12
    );
    return [cx * radius * width * .56, cy * radius * height * .56];
  });
}

// Same centered B -> jellyfish -> dolphin motion as the approved preview.
function openingFrame(ms: number, w: number, h: number) {
  const c = maskContours;
  const u = Math.min(h * .78 / 440, w * .84 / 550);
  let points = c.letterB;
  let extra = detailPaths(c.letterDetails, 1);
  let size = u;
  let color = blend(PALETTE[0], PALETTE[0], 0);

  if (ms < 1050) {
    size = u * (1 - .045 * smooth(ms / 1050));
  } else if (ms < 1610) {
    const t = clamp((ms - 1050) / 560), q = smooth(t);
    points = organicMorph(c.letterB, c.jellyfish, t);
    extra = detailPaths(c.letterDetails, 1 - smooth(t / .48))
      + detailPaths(c.jellyfishDetails, smooth((t - .28) / .72));
    size = u * (lerp(.955, 1.06, q) - .10 * Math.sin(Math.PI * t)
      + .055 * Math.sin(Math.PI * t) * t);
    color = blend(PALETTE[0], PALETTE[1], q);
  } else if (ms < 2450) {
    points = c.jellyfish;
    extra = detailPaths(c.jellyfishDetails, 1);
    size = u * (1.06 - .055 * smooth((ms - 1610) / 840));
    color = blend(PALETTE[1], PALETTE[1], 0);
  } else if (ms < 3050) {
    const t = clamp((ms - 2450) / 600), q = smooth(t);
    points = organicMorph(c.jellyfish, c.dolphin, t, .19);
    extra = detailPaths(c.jellyfishDetails, 1 - smooth(t / .7))
      + detailPaths(c.dolphinDetails, smooth(t));
    size = u * (lerp(1.005, 1.055, q) - .095 * Math.sin(Math.PI * t));
    color = blend(PALETTE[1], PALETTE[2], q);
  } else if (ms < FINAL_OPEN_AT) {
    points = c.dolphin;
    extra = detailPaths(c.dolphinDetails, 1);
    size = u * (1.055 - .045 * smooth((ms - 3050) / 970));
    color = blend(PALETTE[2], PALETTE[2], 0);
  } else {
    const t = clamp((ms - FINAL_OPEN_AT) / (MASK_DURATION - FINAL_OPEN_AT));
    points = organicMorph(scaled(c.dolphin, u * 1.01), fullAperture(w, h), t, .20);
    points = points.map(([x, y], i) => {
      const a = i / points.length * Math.PI * 2;
      const surge = Math.sin(Math.PI * t) * .065;
      return [x * (1 + surge * Math.sin(a * 3 + .9)),
        y * (1 + surge * Math.cos(a * 4 - .4))];
    });
    extra = "";
    size = 1;
    color = blend(PALETTE[2], PALETTE[2], 0);
  }
  return { d: toPath(points) + extra, size, color };
}

function RevealWords({ text, offset = 0 }: { text: string; offset?: number }) {
  return <>{text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 ? " " : ""}
      <span className="brizo-reveal-word"
        style={{ "--word-index": offset + index } as CSSProperties}>
        <span className="brizo-reveal-word-inner">{word}</span>
      </span>
    </span>
  ))}</>;
}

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
  imageSrc = "/images/hero/hotel.webp",
  ctaHref = "#rooms",
}: HeroProps = {}) {
  const [phase, setPhase] = useState<Phase>("mask");
  const [introActive, setIntroActive] = useState(true);
  const [active, setActive] = useState(2);
  const imageRef = useRef<HTMLImageElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const maskRef = useRef<SVGMaskElement>(null);
  const baseRef = useRef<SVGRectElement>(null);
  const screenRef = useRef<SVGRectElement>(null);
  const positionRef = useRef<SVGGElement>(null);
  const outlineRef = useRef<SVGPathElement>(null);
  const maskId = "brizo-mask-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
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

    let raf = 0, timeout = 0, startAt: number | null = null;
    let started = false, cancelled = false, revealStarted = false;

    function paint(ms: number) {
      const svg = svgRef.current;
      if (!svg) return;
      const { width: w, height: h } = svg.getBoundingClientRect();
      if (!w || !h) return;
      const frame = openingFrame(ms, w, h);
      svg.setAttribute("viewBox", "0 0 " + w + " " + h);
      for (const element of [maskRef.current, baseRef.current, screenRef.current]) {
        element?.setAttribute("width", String(w));
        element?.setAttribute("height", String(h));
      }
      screenRef.current?.setAttribute("fill", frame.color);
      positionRef.current?.setAttribute("transform",
        "translate(" + w / 2 + " " + h / 2 + ") scale(" + frame.size + ")");
      outlineRef.current?.setAttribute("d", frame.d);

      // Keep the photo inside the first three masks only.
      // It is fully transparent before the final aperture starts growing.
      if (imageRef.current) {
        imageRef.current.style.opacity = String(
          1 - smooth((ms - PHOTO_FADE_START) / (FINAL_OPEN_AT - PHOTO_FADE_START))
        );
      }
    }

    function tick(now: number) {
      if (cancelled) return;
      if (startAt === null) startAt = now;
      const elapsed = Math.min(MASK_DURATION, now - startAt);
      paint(elapsed);
      // The real hero begins its staggered reveal while the SVG opens.
      // The mask continues running independently of the hero phase.
      if (!revealStarted && elapsed >= FINAL_OPEN_AT) {
        revealStarted = true;
        setPhase("reveal");
      }

      if (elapsed >= MASK_DURATION) {
        setIntroActive(false);
      } else {
        raf = requestAnimationFrame(tick);
      }
    }

    function start() {
      if (cancelled || started) return;
      started = true;
      window.clearTimeout(timeout);
      paint(0);
      raf = requestAnimationFrame(tick);
    }

    const image = imageRef.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finishIntro();
    };
    document.addEventListener("keydown", onKey);
    paint(0);
    if (image?.complete && image.naturalWidth > 0) start();
    else {
      image?.addEventListener("load", start, { once: true });
      image?.addEventListener("error", finishIntro, { once: true });
      timeout = window.setTimeout(finishIntro, 3500);
    }
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timeout);
      image?.removeEventListener("load", start);
      image?.removeEventListener("error", finishIntro);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [introActive, imageSrc, finishIntro]);

  useEffect(() => {
    if (phase !== "reveal") return;
    const timeout = window.setTimeout(finishIntro, 2350);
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
              <RevealWords text={TITLE} />
            </span>
            <span className="brizo-hero-highlight" aria-hidden="true">
              <RevealWords text={HIGHLIGHT} offset={TITLE.split(" ").length} />
            </span>
          </h1>
          <p className="brizo-hero-description"><RevealWords text={DESCRIPTION} /></p>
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
        <div className="brizo-hero-intro brizo-new-intro" aria-hidden="true">
          <Image ref={imageRef} src={imageSrc} alt="" fill sizes="100vw"
            loading="eager" fetchPriority="high" className="brizo-new-intro-photo" />
          <svg ref={svgRef} className="brizo-hero-intro-svg"
            viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <mask ref={maskRef} id={maskId} maskUnits="userSpaceOnUse"
                x="0" y="0" width="1440" height="900" style={{ maskType: "luminance" }}>
                <rect ref={baseRef} width="1440" height="900" fill="white" />
                <g ref={positionRef} transform="translate(720 450)">
                  <path ref={outlineRef} fill="black" fillRule="evenodd" d="M0 0Z" />
                </g>
              </mask>
            </defs>
            <rect ref={screenRef} width="1440" height="900" fill="#faf7f1" mask={`url(#${maskId})`} />
          </svg>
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
