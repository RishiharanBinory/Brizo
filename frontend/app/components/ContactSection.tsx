
import Link from "next/link";
import Image from "next/image";
import { AnimatedLink } from "./AnimatedButton";

export default function ContactSection() {
  return (
    <section
      id="contact-preview"
      className="bg-white px-5 py-12 sm:px-8 md:px-12 md:py-20 lg:px-16"
    >
      {/* Rounded image container */}
      <div className="relative mx-auto flex min-h-[500px] max-w-7xl items-center justify-center overflow-hidden rounded-[24px] px-6 py-20 md:min-h-[650px] md:rounded-[32px]">

        {/* Background image */}
        <Image
          src="/images/contact/contact-background.webp"
          alt="Brizo Paradiso Hotel"
          fill
          sizes="(max-width: 768px) 100vw, 1152px"
          className="object-cover object-center"
        />

        {/* Dark background overlay */}
     <div className="pointer-events-none absolute inset-0 bg-black/50" />
         {/* Centred content */}
        <div className="relative z-10 mx-auto max-w-3xl text-center text-white">

          <h2 className="font-display text-[40px] leading-[1.1] [text-shadow:0_2px_12px_rgba(0,0,0,0.4)] sm:text-[56px] md:text-[72px]">
            Your coastal escape
            <br />
            starts here.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-[15px] font-medium leading-relaxed text-white md:text-[18px]">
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
