"use client";

import Image from "next/image";
import {
  useCallback, useEffect, useId, useRef, useState, type CSSProperties,
} from "react";
import { maskContours, type Contour } from "./hero-mask-data";

type HeroProps = {
  imageSrc?: string;
  ctaHref?: string;
};

type Phase = "mask" | "reveal" | "ready";

const MASK_DURATION = 4750;
const PALETTE = [[86, 67, 53], [153, 126, 103], [233, 219, 198]] as const;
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
  } else if (ms < 4020) {
    points = c.dolphin;
    extra = detailPaths(c.dolphinDetails, 1);
    size = u * (1.055 - .045 * smooth((ms - 3050) / 970));
    color = blend(PALETTE[2], PALETTE[2], 0);
  } else {
    const t = clamp((ms - 4020) / (MASK_DURATION - 4020));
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

const TITLE_LINES = ["A boutique hotel", "near Matara,", "Polhena Beach"];
const DESCRIPTION =
  "Easy access to a local family-friendly beach and yet a few minutes away from popular attractions such as Doctor House, Shimaguni, Madiha Beach, Mirissa and Weligama.";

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

export default function Hero({
  imageSrc = "/images/hero/brizo-coast.webp",
  ctaHref = "#rooms",
}: HeroProps = {}) {
  const [phase, setPhase] = useState<Phase>("mask");
  const imageRef = useRef<HTMLImageElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const maskRef = useRef<SVGMaskElement>(null);
  const baseRef = useRef<SVGRectElement>(null);
  const screenRef = useRef<SVGRectElement>(null);
  const positionRef = useRef<SVGGElement>(null);
  const outlineRef = useRef<SVGPathElement>(null);
  const maskId = "brizo-mask-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const skipIntro = useCallback(() => setPhase("ready"), []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { if (media.matches) skipIntro(); };
    sync();
    if (window.location.hash) skipIntro();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [skipIntro]);

  useEffect(() => {
    if (phase !== "mask" || window.location.hash ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo({ top: 0, behavior: "instant" });

    let raf = 0, timeout = 0, startAt: number | null = null;
    let started = false, cancelled = false;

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
      if (shadeRef.current) shadeRef.current.style.opacity = String(smooth((ms - 4470) / 620));
    }

    function tick(now: number) {
      if (cancelled) return;
      if (startAt === null) startAt = now;
      const elapsed = Math.min(MASK_DURATION, now - startAt);
      paint(elapsed);
      if (elapsed >= MASK_DURATION) setPhase("reveal");
      else raf = requestAnimationFrame(tick);
    }

    function start() {
      if (cancelled || started) return;
      started = true;
      window.clearTimeout(timeout);
      paint(0);
      raf = requestAnimationFrame(tick);
    }

    const image = imageRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skipIntro();
    };
    document.addEventListener("keydown", onKey);
    paint(0);
    if (image?.complete && image.naturalWidth > 0) start();
    else {
      image?.addEventListener("load", start, { once: true });
      image?.addEventListener("error", skipIntro, { once: true });
      timeout = window.setTimeout(skipIntro, 3500);
    }
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timeout);
      image?.removeEventListener("load", start);
      image?.removeEventListener("error", skipIntro);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      shadeRef.current?.style.removeProperty("opacity");
    };
  }, [phase, imageSrc, skipIntro]);

  // Release all temporary animation styles at the end of the hero entrance.
  useEffect(() => {
    if (phase !== "reveal") return;
    const timeout = window.setTimeout(() => setPhase("ready"), 2350);
    return () => window.clearTimeout(timeout);
  }, [phase]);

  return (
    <>
      <section id="top" className="brizo-hero-hero"
        data-intro-phase={phase} aria-label="Brizo Paradiso welcome">
        <div className="brizo-hero-photo">
          <Image ref={imageRef} src={imageSrc}
            alt="Brizo Paradiso Hotel and swimming pool at dusk"
            fill sizes="100vw" loading="eager" fetchPriority="high"
            unoptimized className="brizo-hero-image" />
        </div>
        <div ref={shadeRef} className="brizo-hero-shade" aria-hidden="true" />
        <div className="brizo-hero-copy">
          <p className="brizo-hero-eyebrow">Polhena Beach, Sri Lanka</p>
          <h1 aria-label={TITLE_LINES.join(" ")}>
            {TITLE_LINES.map((line, index) => (
              <span key={line} className="brizo-hero-title-line" aria-hidden="true">
                <RevealWords text={line} offset={[0, 3, 5][index]} />
              </span>
            ))}
          </h1>
          <p className="brizo-hero-description">
            <RevealWords text={DESCRIPTION} />
          </p>
          <a className="brizo-hero-cta" href={ctaHref}>
            Explore your stay <span aria-hidden="true">↗</span>
          </a>
        </div>
        <span className="brizo-hero-location">Southern coast · Sri Lanka</span>
      </section>

      {phase === "mask" && (
        <div className="brizo-hero-intro" aria-label="Brizo Paradiso opening animation">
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
            <rect ref={screenRef} width="1440" height="900" fill="#564335"
              mask={"url(#" + maskId + ")"} />
          </svg>
          <button className="brizo-hero-skip" type="button" onClick={skipIntro}>
            Skip intro
          </button>
        </div>
      )}
      <noscript><style>{`
        .brizo-hero-intro { display:none!important; }
        .brizo-hero-hero .brizo-hero-copy,
        .brizo-hero-hero .brizo-hero-shade,
        .brizo-hero-hero .brizo-hero-location,
        .brizo-site-navbar { opacity:1!important; visibility:visible!important; pointer-events:auto!important; }
      `}</style></noscript>
    </>
  );
}
