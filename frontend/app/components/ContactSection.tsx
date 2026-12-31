import { AnimatedLink } from "./AnimatedButton";

export default function ContactSection() {
  return (
    <section
      id="contact-preview"
      className="bg-white"
    >
      <div className="liquid-coast-card relative mx-auto flex min-h-[500px] max-w-7xl items-center justify-center overflow-hidden rounded-[24px] px-6 py-20 md:min-h-[650px] md:rounded-[32px]">

        {/* Original video background */}
        <video
          className="liquid-coast-video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source
            src="/videos/sea.mp4"
            type="video/mp4"
          />
        </video>

        {/* Desktop localised video blur filter */}
        <svg
          width="0"
          height="0"
          className="absolute pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <filter
              id="cta-centre-blur"
              filterUnits="objectBoundingBox"
              primitiveUnits="objectBoundingBox"
              x="0"
              y="0"
              width="1"
              height="1"
              colorInterpolationFilters="sRGB"
            >
              {/* Blurred video */}
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="0.009 0.015"
                edgeMode="duplicate"
                result="blurredVideo"
              />

              {/* Centre region */}
              <feFlood
                floodColor="#ffffff"
                x="0.18"
                y="0.20"
                width="0.64"
                height="0.60"
                result="centreMask"
              />

              {/* Smooth mask edges */}
              <feGaussianBlur
                in="centreMask"
                stdDeviation="0.09 0.12"
                x="0"
                y="0"
                width="1"
                height="1"
                result="softMask"
              />

              <feComposite
                in="blurredVideo"
                in2="softMask"
                operator="in"
                result="localBlur"
              />

              <feMerge>
                <feMergeNode in="SourceGraphic" />
                <feMergeNode in="localBlur" />
              </feMerge>
            </filter>
          </defs>
        </svg>

        {/* Mobile localised blurred video */}
        <div
          className="liquid-coast-mobile-blur"
          aria-hidden="true"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source
              src="/videos/sea.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        {/* CTA content */}
        <div className="liquid-coast-content relative z-10 mx-auto max-w-3xl text-center">

          <h2>
            Your coastal escape
            <br />
            starts here
          </h2>

          <p className="mx-auto mt-6 max-w-xl">
            Let us know your travel plans and accommodation
            requirements. Our team would be delighted to
            assist you
          </p>

          {/* Contact Us button */}
          <div className="mt-8">
            <AnimatedLink
              href="/contact"
              label="Contact Us"
            />
          </div>

        </div>
      </div>
    </section>
  );
}