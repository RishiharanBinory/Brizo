import { AnimatedAnchor } from "./AnimatedButton";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[80svh] items-start overflow-hidden md:min-h-[100svh]"
    >
      <picture>
        {/* Mobile image */}
        <source
          media="(max-width: 767px)"
          srcSet="/images/Sunlit%20Tropical%20Villa%20and%20Pool.png"
        />

        {/* Desktop image */}
        <img
          src="/images/hero/hero-pool.webp"
          alt="Brizo Paradiso Hotel with its pool and coconut palms"
          className="absolute inset-0 h-full w-full object-cover object-[50%_70%]"
        />
      </picture>

      {/* Top darkening for text legibility */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(12,28,54,0.55),rgba(12,28,54,0.15)_45%,rgba(12,28,54,0)_70%)]" />

      {/* Bottom fade into the white next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:h-64"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.02) 20%, rgba(255,255,255,0.08) 38%, rgba(255,255,255,0.22) 55%, rgba(255,255,255,0.5) 72%, rgba(255,255,255,0.82) 88%, rgb(255,255,255) 100%)",
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pt-30 text-center text-white md:pt-40">

        {/* Main heading */}
        <h1 className="font-display text-[36px] leading-[1.04] tracking-[-0.01em] sm:text-[60px] md:text-[68px]">
          A boutique hotel near{" "}
          <span className="italic">Matara</span>, Polhena beach
        </h1>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-[75ch] text-[14px] leading-[1.65] text-white/90 md:text-[18px]">
          Find an island stay with elegantly curated rooms, a
          swim-friendly pool and the sea just a short walk away.
          Ideal for a relaxed beach escape in Matara, near
          Polhena Beach.
        </p>

        {/* Animated Book Now button */}
        <AnimatedAnchor
          href="#rooms"
          label="Book Now"
          className="mt-8 inline-flex shadow-[0_8px_24px_rgba(12,28,54,0.25)]"
        />

      </div>
    </section>
  );
}