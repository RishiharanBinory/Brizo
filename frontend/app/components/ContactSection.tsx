import { AnimatedLink } from "./AnimatedButton";

export default function ContactSection() {
  return (
    <section
      id="contact-preview"
      className="bg-white"
    >
      <div className="liquid-coast-card relative mx-auto flex min-h-[500px] max-w-7xl items-center justify-center overflow-hidden rounded-[24px] px-6 py-20 md:min-h-[650px] md:rounded-[32px]">

        {/* Video background */}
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
        {/* Video contrast overlay */}
        <div
          className="liquid-coast-overlay"
          aria-hidden="true"
      />

        {/* CTA content */}
        <div className="liquid-coast-content relative z-10 mx-auto max-w-3xl text-center">

          <h2>
            Your coastal escape
            <br />
            starts here.
          </h2>

          <p className="mx-auto mt-6 max-w-xl">
            Let us know your travel plans and accommodation
            requirements. Our team would be delighted to
            assist you.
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