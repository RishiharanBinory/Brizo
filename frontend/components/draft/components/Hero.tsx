"use client";

import React from 'react'
import { ImageSlot } from '../../shared/brizo/ImageSlot'
import { Button } from '../../shared/brizo/Button'
import { Reveal } from '../../shared/brizo/Reveal'
import { BOOKING_URL } from '../../shared/brizo/constants'
import { HERO } from '../../shared/brizo/data/hotel'
import { IMAGES } from '../../shared/brizo/data/images'

export function Hero() {
  const img = IMAGES.hero.pool
  return (
    <section id="hero" className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-ink sm:min-h-[760px]">
      <ImageSlot
        src={img.src}
        alt={img.alt}
        ratio="auto"
        shape="square"
        className="absolute inset-0 -z-10 h-full"
      />
      {/* Flat scrim so the white type always reads over the photo. */}
      <div className="absolute inset-0 -z-10 bg-ink/45" aria-hidden="true" />

      <div className="section w-full pt-32 sm:pt-40">
        <Reveal className="container-site flex flex-col items-center gap-6 text-center text-paper">
          <h1 className="max-w-3xl font-display text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {HERO.title}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-pretty text-paper/90 sm:text-lg">
            {HERO.lead}
          </p>
          <Button href={BOOKING_URL} external variant="light" className="mt-2">
            {HERO.cta}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
