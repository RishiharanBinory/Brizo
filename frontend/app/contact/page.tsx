"use client";

import type { FormEvent } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import Navbar from "../components/Navbar";

const HOTEL_EMAIL = "hola@brizoparadiso.lk";

const HOTEL_LOCATION =
  "Brizo Paradiso Polhena, 1310 Samson Dias Road, Polhena, Matara, Sri Lanka";

const MAP_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  HOTEL_LOCATION
)}&z=16&output=embed`;

export default function ContactPage() {

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const subject = "Brizo Paradiso Hotel - Inquiry";

    const body = [
      `Name: ${form.get("name")}`,
      `Mobile: ${form.get("mobile") || "Not provided"}`,
      `Email: ${form.get("email")}`,
      "",
      `Message: ${form.get("message")}`,
    ].join("\n");

    window.location.href =
      `mailto:${HOTEL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const inputClass =
    "w-full rounded-xl border border-navy/15 bg-white px-5 py-4 text-[15px] text-navy outline-none transition focus:border-[#31AAB7] focus:ring-2 focus:ring-[#31AAB7]/20";

  return (
    <main className="min-h-screen bg-sand text-navy">

      <Navbar />

      {/* Main contact page */}
      <div className="relative isolate overflow-hidden">

        {/* Top-left shell illustration */}
        <img
          src="/images/contact/shell.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute left-[5%] top-36 hidden w-[115px] select-none object-contain mix-blend-multiply lg:block xl:w-[155px] 2xl:w-[200px]"
        />

        {/* Bottom-right pearl illustration */}
        <img
          src="/images/contact/pearl.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute bottom-10 right-3 hidden w-[clamp(72px,calc(50vw_-_564px),180px)] select-none object-contain mix-blend-multiply xl:block"
        />

        {/* Page heading */}
        <section className="relative z-10 px-5 pb-10 pt-28 text-center md:px-10 md:pb-12 md:pt-36">

          <h1 className="font-display text-[48px] leading-[1.1] text-navy md:text-[72px]">
            Contact Us
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-navy/75 md:text-[18px]">
            Let us know your travel plans and accommodation
            requirements. Our team would be delighted to assist you.
          </p>

        </section>

        {/* Inquiry form and contact information */}
        <section className="relative z-10 mx-auto grid max-w-6xl items-stretch gap-6 px-5 pb-16 md:grid-cols-2 md:gap-8 md:px-10 md:pb-20">

          {/* Left side - Inquiry form */}
          <div className="rounded-[28px] bg-white p-6 shadow-sm md:p-9">

            <h2 className="mb-7 font-display text-[28px] leading-tight md:text-[32px]">
              Send us an inquiry
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Name */}
              <div>

                <label
                  htmlFor="name"
                  className="mb-2 block text-[14px] font-medium"
                >
                  Your Name *
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                  className={inputClass}
                />

              </div>

              {/* Mobile number */}
              <div>

                <label
                  htmlFor="mobile"
                  className="mb-2 block text-[14px] font-medium"
                >
                  Mobile Number
                </label>

                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  placeholder="Enter your mobile number"
                  autoComplete="tel"
                  className={inputClass}
                />

              </div>

              {/* Email address */}
              <div>

                <label
                  htmlFor="email"
                  className="mb-2 block text-[14px] font-medium"
                >
                  Email Address *
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                  className={inputClass}
                />

              </div>

              {/* Message */}
              <div>

                <label
                  htmlFor="message"
                  className="mb-2 block text-[14px] font-medium"
                >
                  Your Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Your questions or booking inquiry"
                  required
                  className={`${inputClass} resize-y`}
                />

              </div>

              {/* Send Message button */}
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-navy px-8 py-4 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-[#0E5D62]"
              >
                Send Message

                <ArrowUpRight size={18} />

              </button>

              <p className="text-[12px] text-navy/60">
                Opens your email application to send the inquiry.
              </p>

            </form>

          </div>

          {/* Right side */}
          <div className="flex min-w-0 flex-col gap-6">

            {/* Contact information */}
            <div className="rounded-[28px] bg-white p-6 shadow-sm md:p-9">

              <h2 className="mb-7 font-display text-[28px] leading-tight md:text-[32px]">
                Contact Information
              </h2>

              <div className="space-y-6">

                {/* Address */}
                <div className="flex items-start gap-4">

                  <MapPin
                    size={24}
                    className="mt-1 shrink-0 text-[#31AAB7]"
                  />

                  <div>

                    <h3 className="font-semibold">
                      Address
                    </h3>

                    <p className="mt-1 leading-relaxed text-navy/75">
                      Brizo Paradiso Polhena,
                      <br />
                      1310 Samson Dias Road,
                      <br />
                      Polhena, Matara, Sri Lanka.
                    </p>

                  </div>

                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">

                  <Phone
                    size={24}
                    className="shrink-0 text-[#31AAB7]"
                  />

                  <div>

                    <h3 className="font-semibold">
                      Phone
                    </h3>

                    <a
                      href="tel:+94771310540"
                      className="mt-1 block text-navy/75 transition-colors hover:text-[#31AAB7]"
                    >
                      +94 77 1310 540
                    </a>

                  </div>

                </div>

                {/* Email */}
                <div className="flex items-start gap-4">

                  <Mail
                    size={24}
                    className="shrink-0 text-[#31AAB7]"
                  />

                  <div className="min-w-0">

                    <h3 className="font-semibold">
                      Email
                    </h3>

                    <a
                      href={`mailto:${HOTEL_EMAIL}`}
                      className="mt-1 block break-words text-navy/75 transition-colors hover:text-[#31AAB7]"
                    >
                      {HOTEL_EMAIL}
                    </a>

                  </div>

                </div>

                {/* Check-in and Check-out */}
                <div className="flex items-start gap-4">

                  <Clock
                    size={24}
                    className="shrink-0 text-[#31AAB7]"
                  />

                  <div className="space-y-2">

                    <p>
                      <span className="font-semibold">
                        Check-in:
                      </span>{" "}
                      2:00 PM
                    </p>

                    <p>
                      <span className="font-semibold">
                        Check-out:
                      </span>{" "}
                      11:00 AM
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* Google Maps */}
            <div className="relative min-h-[300px] flex-1 overflow-hidden rounded-[28px] bg-white shadow-sm">

              <iframe
                src={MAP_URL}
                title="Brizo Paradiso Hotel Location"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}