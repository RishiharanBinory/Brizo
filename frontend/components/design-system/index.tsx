"use client";

import React from 'react'

import { Block } from './components/Block'
import { Palette } from './components/Palette'
import { Typography } from './components/Typography'
import { Buttons } from './components/Buttons'
import { ImageShapes } from './components/ImageShapes'
import { Spacing } from './components/Spacing'
import { LayoutDirection } from './components/LayoutDirection'
import { Motion } from './components/Motion'

type Props = Partial<typeof args>

export default function DesignSystemBoard(props: Props) {
  const { hotelName, location } = { ...args, ...props }
  return (
    <main className="min-h-full bg-linen font-body text-ink">
      {/* Board header */}
      <header className="border-b border-ink/10 bg-paper">
        <div className="mx-auto max-w-[1200px] px-5 pb-14 pt-12 sm:px-8 md:px-12 md:pb-20 md:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] font-medium text-ink/60">
            <span>{hotelName} · Mood board & design system</span>
            <span>Stage 2 · v0.1 for review</span>
          </div>
          <h1 className="mt-10 max-w-[16ch] font-display text-[44px] leading-[1.05] sm:text-[60px] md:text-[80px]">
            Sun-washed calm, a short walk from {location}
          </h1>
          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <p className="text-[17px] leading-[1.7] text-ink/75 md:col-span-7 md:text-lg">
              A bright, editorial hotel site where the photography carries all the colour. The interface stays
              white, off-white and light cream with black type, so the pool, the sea and the palms are the only
              saturated things on the page. Generous space, soft shapes and slow, quiet motion make it feel like a
              boutique stay rather than a booking engine.
            </p>
            <dl className="grid grid-cols-3 gap-4 border-t border-ink/10 pt-5 text-sm md:col-span-4 md:col-start-9 md:grid-cols-1 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              {DIRECTION.map((d) => (
                <div key={d.k}>
                  <dt className="text-ink/55">{d.k}</dt>
                  <dd className="mt-1 font-medium">{d.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      <Block
        title="What the references tell us"
        intro="Three references, read for structure, shape and motion. The page order follows your overall design sketch; the beach arc follows the tilted-card screenshot; the footer uses your water texture."
        tone="linen"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {REFERENCES.map((r) => (
            <figure key={r.title} className="flex flex-col">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-cream">
                <img src={r.src} alt={r.title} className="h-full w-full object-cover" style={{ objectPosition: r.pos }} />
              </div>
              <figcaption className="mt-4">
                <p className="font-medium">{r.title}</p>
                <p className="mt-1 text-[15px] leading-[1.6] text-ink/70">{r.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 grid gap-10 border-t border-ink/10 pt-10 md:grid-cols-2 lg:grid-cols-4">
          {ANALYSIS.map((a) => (
            <div key={a.title}>
              <h3 className="font-display text-[26px] leading-[1.15]">{a.title}</h3>
              <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.6] text-ink/75">
                {a.points.map((p) => (
                  <li key={p} className="border-l border-ink/15 pl-3">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>

      <Palette />
      <Typography />
      <Buttons />
      <ImageShapes />
      <Spacing />
      <LayoutDirection />
      <Motion />

      <footer className="border-t border-ink/10 bg-paper">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-5 py-8 text-[13px] text-ink/60 sm:px-8 md:px-12">
          <span>Next: desktop & mobile layouts for each section, built on these tokens.</span>
          <span>Fonts are proposals until you send yours.</span>
        </div>
      </footer>
    </main>
  )
}

export const args = {
  hotelName: 'Brizo Paradiso Hotel',
  location: 'Polhena beach',
}

export const argTypes = {
  hotelName: { control: 'text' },
  location: { control: 'text' },
}

const DIRECTION = [
  { k: 'Mood', v: 'Luxurious, warm, bright' },
  { k: 'Pace', v: 'Relaxed, unhurried' },
  { k: 'Voice', v: 'Editorial, sophisticated' },
]

const REFERENCES = [
  {
    title: 'Overall design sketch',
    src: 'https://cdn.magicpatterns.com/uploads/2jmRUDr7AMX26tVRLHaVyg/WhatsApp_Image_2026-12-18_at_11.08.14_AM.jpg',
    pos: 'center 18%',
    note: 'Full-bleed hero, arched intro images, room list beside a large preview, amenity cards, beaches, circular About us.',
  },
  {
    title: 'Beaches arrangement',
    src: 'https://cdn.magicpatterns.com/uploads/cLjji6fvP9vuTq9bbdULCs/Screenshot_2026-12-18_113643.png',
    pos: 'center 60%',
    note: 'Rounded portrait cards, each tilted to follow an arc: lowest at the edges, highest in the middle.',
  },
  {
    title: 'Footer background',
    src: 'https://cdn.magicpatterns.com/uploads/qTLfxRC2GqWojJXVSJsFwj/Deep_Teal_Pool_Water_Texture_(1).png',
    pos: 'center 30%',
    note: 'Pool water fading into white at the top, so the page dissolves into the footer with no hard edge.',
  },
]

const ANALYSIS = [
  {
    title: 'Concept',
    points: [
      'Photography leads; the UI is a quiet white frame around it',
      'Soft geometry: arches, circles, rounded cards',
      'Centred headings, black on white',
    ],
  },
  {
    title: 'Structure',
    points: [
      'Nav & hero → Introduction → About',
      'Rooms → Amenities → Reviews',
      'Experience circle → Beaches → Footer',
    ],
  },
  {
    title: 'Distinctive',
    points: [
      'Arched trio with a taller centre image',
      'Seven circles orbiting one large circle',
      'Seven tilted cards on a speedometer arc',
    ],
  },
  {
    title: 'Motion',
    points: [
      'Soft fade-and-rise reveals on scroll',
      'Pinned horizontal amenity scroll',
      'Room image crossfade, calm review carousel',
    ],
  },
]
