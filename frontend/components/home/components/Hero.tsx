"use client";

import { imageProps } from "./imageProps";
import React from 'react'

export function Hero({ onBook }: { onBook?: () => void }) {
  return (
    <section id="top" className="relative flex min-h-[640px] items-start overflow-hidden md:min-h-[780px]">
      <img
        {...imageProps("/images/hero/hero-pool.webp")}
        alt="Brizo Paradiso Hotel with its pool and coconut palms"
        className="absolute inset-0 h-full w-full object-cover object-[50%_70%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(12,28,54,0.55),rgba(12,28,54,0.15)_45%,rgba(12,28,54,0)_70%)]" />
      <div className="relative mx-auto w-full max-w-4xl px-5 pt-24 text-center text-white md:pt-28">
        <h1 className="font-display text-[46px] leading-[1.04] tracking-[-0.01em] sm:text-[60px] md:text-[80px]">
          A boutique hotel near <span className="italic">Matara</span>, Polhena beach
        </h1>
        <p className="mx-auto mt-5 max-w-[52ch] text-[16px] leading-[1.65] text-white/90 md:text-[18px]">
          Find an island stay with elegantly curated rooms, a swim-friendly pool and the sea just a short walk away.
          Ideal for a relaxed beach escape in Matara, near Polhena Beach.
        </p>
        <button
          onClick={onBook}
          className="mt-8 inline-flex items-center rounded-full bg-white px-8 py-3.5 text-[15px] font-semibold text-navy shadow-[0_8px_24px_rgba(12,28,54,0.25)] transition-[background-color,transform] duration-150 hover:bg-cream active:scale-[0.98]"
        >
          Book Now
        </button>
      </div>
    </section>
  )
}
