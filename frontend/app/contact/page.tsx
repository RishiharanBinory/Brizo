"use client";

import type { FormEvent } from "react";
import Image from "next/image";
import Navbar from "../components/Navbar";
import { AnimatedAnchor, AnimatedButton } from "../components/AnimatedButton";

const HOTEL_EMAIL = "hola@brizoparadiso.lk";
const HOTEL_LOCATION = "Brizo Paradiso Polhena, 1310 Samson Dias Road, Polhena, Matara, Sri Lanka";
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOTEL_LOCATION)}`;
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(HOTEL_LOCATION)}&z=16&output=embed`;

const inputClass =
  "mt-2 w-full rounded-[14px] border border-navy/15 bg-sand px-4 py-3.5 text-[16px] font-normal text-navy outline-none focus:border-sea focus:ring-2 focus:ring-sea/20";

export default function ContactPage() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Inquiry from ${data.get("name")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Mobile: ${data.get("phone") || "Not provided"}`,
      `Email: ${data.get("email")}`,
      "",
      String(data.get("msg") || ""),
    ].join("\n");
    window.location.href = `mailto:${HOTEL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <main className="min-h-screen overflow-x-clip bg-sand font-body text-navy">
      <Navbar />

      {/* Contact hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-14 pt-28 sm:px-8 md:pb-20 md:pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="space-y-5">
          <p className="text-[13px] uppercase tracking-[0.14em] text-navy/65">
            Polhena · Matara · Sri Lanka
          </p>
          <h1 className="font-display text-[64px] leading-none sm:text-[80px] lg:text-[100px]">
            Contact <em className="text-sea-deep">Us</em>
          </h1>
          <p className="max-w-lg text-[17px] leading-[1.8] text-navy/75 md:text-[18px]">
            Send us an inquiry and we will get back to you, or reach us directly using the details below.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <AnimatedAnchor href="tel:+94771310540" label="Call us" />
            <AnimatedAnchor href={`mailto:${HOTEL_EMAIL}`} label="Email us" />
          </div>
        </div>

        {/* Arched hotel logo and golden shell */}
        <div className="relative mx-auto w-full max-w-[400px]">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[200px] rounded-b-[24px] border-[10px] border-white bg-cream shadow-[0_16px_40px_rgba(19,40,74,0.16)]">
            <Image
              src="/images/contact/contact-beach.webp"
              alt="Brizo Paradiso Polhena"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 400px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Inquiry form and contact information */}
      <section id="form" className="mx-auto grid max-w-6xl scroll-mt-28 items-stretch gap-7 px-5 pb-16 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        <div className="relative overflow-hidden rounded-[28px] bg-white p-6 shadow-sm sm:p-9 lg:p-10">
          <h2 className="relative mb-7 font-display text-[36px] leading-tight md:text-[44px]">
            Send us an inquiry
          </h2>
          <form onSubmit={handleSubmit} className="relative space-y-5">
            <label className="block text-[15px] font-semibold">
              Your Name *
              <input name="name" autoComplete="name" required className={inputClass} />
            </label>
            <label className="block text-[15px] font-semibold">
              Mobile Number
              <input name="phone" type="tel" autoComplete="tel" className={inputClass} />
            </label>
            <label className="block text-[15px] font-semibold">
              Email Address *
              <input name="email" type="email" autoComplete="email" required className={inputClass} />
            </label>
            <label className="block text-[15px] font-semibold">
              Your Message *
              <textarea name="msg" rows={5} required className={`${inputClass} min-h-[150px] resize-y`} />
            </label>
            <AnimatedButton type="submit" label="Send Message" className="inline-flex w-full" />
            <p className="text-[13px] leading-relaxed text-navy/65">
              Opens your email application to send the inquiry.
            </p>
          </form>
        </div>

        <div className="relative flex flex-col gap-7 overflow-hidden rounded-[28px] bg-navy p-6 text-white sm:p-9 lg:p-10">
          <h2 className="relative font-display text-[36px] leading-tight md:text-[44px]">Contact Information</h2>
          <div className="relative space-y-6 text-[17px] leading-relaxed text-white/90">
            <div>
              <h3 className="mb-1 text-[13px] font-semibold uppercase tracking-widest text-[#a5dedd]">Address</h3>
              <address className="not-italic">
                Brizo Paradiso Polhena,<br />
                1310 Samson Dias Road,<br />
                Polhena, Matara, Sri Lanka.
              </address>
            </div>
            <div>
              <h3 className="mb-1 text-[13px] font-semibold uppercase tracking-widest text-[#a5dedd]">Phone</h3>
              <a href="tel:+94771310540" className="hover:underline">+94 77 1310 540</a>
            </div>
            <div>
              <h3 className="mb-1 text-[13px] font-semibold uppercase tracking-widest text-[#a5dedd]">Email</h3>
              <a href={`mailto:${HOTEL_EMAIL}`} className="break-words hover:underline">{HOTEL_EMAIL}</a>
            </div>
          </div>
          <div className="relative grid grid-cols-2 gap-3 pt-1">
            {[{ label: "Check-in", time: "2:00 PM" }, { label: "Check-out", time: "11:00 AM" }].map(({ label, time }) => (
              <div key={label} className="rounded-2xl bg-white/10 p-4 sm:p-5">
                <p className="text-[14px] text-white/75">{label}</p>
                <p className="mt-1 font-display text-[28px] leading-tight sm:text-[34px]">{time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Google Maps */}
      <section id="map" className="mx-auto max-w-6xl scroll-mt-28 px-5 pb-20 sm:px-8">
        <div className="relative">
          <div className="overflow-hidden rounded-[28px] border-[8px] border-white bg-white shadow-[0_14px_34px_rgba(19,40,74,0.14)]">
            <iframe
              src={MAP_EMBED}
              title="Brizo Paradiso Hotel Location"
              className="block h-[360px] w-full border-0 md:h-[460px]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[15px] text-navy/70">Polhena, Matara, Sri Lanka.</p>
          <AnimatedAnchor
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            label="Open in Google Maps"
          />
        </div>
      </section>

      {/* Coastal Footer */}
      <footer className="relative mt-16 bg-navy text-white">

        {/* Wave transition */}
        <div className="absolute -top-[28px] left-0 w-full">
          <svg
            viewBox="0 0 1440 40"
            preserveAspectRatio="none"
            className="block h-[30px] w-full fill-navy"
            aria-hidden="true"
          >
            <path d="M0,18 C240,-8 480,38 720,18 C960,-8 1200,38 1440,18 L1440,40 L0,40 Z" />
          </svg>
        </div>

        <div className="relative flex min-h-[180px] items-center justify-center overflow-hidden md:min-h-[250px]">

          {/* Coastal corner illustrations */}
          {(["left", "right"] as const).map((side) => (
            <div
              key={side}
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-0 h-full w-[28%] max-w-[380px] ${side === "left" ? "left-0" : "right-0"}`}
              style={{
                backgroundImage: "url('/images/contact/coastal-footer.png')",
                backgroundSize: "300% auto",
                backgroundPosition: `${side} bottom`,
                backgroundRepeat: "no-repeat",
              }}
            />
          ))}

          {/* Footer text */}
          <div className="relative z-10 mx-auto flex max-w-[55%] flex-col items-center gap-3 py-12 text-center">

            <p className="font-display text-[24px] leading-tight md:text-[32px]">
              Brizo Paradiso Hotel
            </p>

            <p className="text-[12px] leading-relaxed text-white/80 md:text-[14px]">
              Check-in 2:00 PM · Check-out 11:00 AM
            </p>

          </div>

        </div>
      </footer>
    </main>
  );
}
