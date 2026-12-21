
"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
} from "lucide-react";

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

      {/* Back to homepage */}
      <div className="mx-auto max-w-6xl px-5 pt-8 md:px-10">
       <Link
        href="/"
        className="group inline-flex items-center gap-3 rounded-full border border-navy bg-transparent px-6 py-3 text-[15px] font-semibold text-navy transition-all duration-300 hover:bg-navy hover:text-white"
        >
        <ArrowLeft
            size={20}
            className="transition-transform duration-300 group-hover:-translate-x-1"
        />
        Back to Home
        </Link>
      </div>

      {/* Page heading */}
      <section className="px-5 pb-12 pt-12 text-center md:px-10">
        <h1 className="font-display text-[48px] leading-tight md:text-[72px]">
          Contact Us
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-navy/75 md:text-[18px]">
          Let us know your travel plans and accommodation
          requirements. Our team would be delighted to
          assist you.
        </p>
      </section>

      {/* Inquiry form and contact information */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-16 md:grid-cols-2 md:px-10">

        {/* Left side - Inquiry form */}
        <div className="rounded-[28px] bg-white p-6 shadow-sm md:p-9">

          <h2 className="mb-7 font-display text-[32px]">
            Send us an inquiry
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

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

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-navy px-8 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#0E5D62]"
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
        <div className="flex flex-col gap-6">

          {/* Contact information */}
          <div className="rounded-[28px] bg-white p-6 shadow-sm md:p-9">

            <h2 className="mb-7 font-display text-[32px]">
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
                  <h3 className="font-semibold">Address</h3>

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
                  <h3 className="font-semibold">Phone</h3>

                  <a
                    href="tel:+94771310540"
                    className="mt-1 block text-navy/75 hover:text-[#31AAB7]"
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
                  <h3 className="font-semibold">Email</h3>

                  <a
                    href={`mailto:${HOTEL_EMAIL}`}
                    className="mt-1 block break-words text-navy/75 hover:text-[#31AAB7]"
                  >
                    {HOTEL_EMAIL}
                  </a>
                </div>
              </div>

              {/* Check-in and check-out */}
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
          <div className="flex-1 overflow-hidden rounded-[28px] bg-white shadow-sm">
            <iframe
              src={MAP_URL}
              title="Brizo Paradiso Hotel Location"
              width="100%"
              height="100%"
              className="min-h-[300px] w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </section>
    </main>
  );
}
