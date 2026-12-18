"use client";

import React from 'react'

import { Block } from './Block'

export function Palette() {
  return (
    <Block
      title="Colour palette"
      intro="Four values, nothing more. Sections alternate between white, off-white and light cream so the page changes tone without ever drawing a line."
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {SWATCHES.map((s) => (
          <div key={s.hex} className="flex flex-col">
            <div
              className="aspect-[4/5] rounded-2xl border border-ink/10 p-5 sm:aspect-[3/4]"
              style={{ background: s.hex }}
            >
              <span className={`font-display text-[40px] leading-none ${s.dark ? 'text-paper' : 'text-ink'}`}>Aa</span>
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-2">
              <p className="font-medium">{s.name}</p>
              <p className="text-sm tabular-nums text-ink/60">{s.ratio}</p>
            </div>
            <p className="text-sm tabular-nums text-ink/60">{s.hex}</p>
            <p className="mt-2 text-[14px] leading-[1.55] text-ink/70">{s.use}</p>
          </div>
        ))}
      </div>

      {/* Ratio bar */}
      <div className="mt-12">
        <p className="text-sm font-medium">Usage across a page</p>
        <div className="mt-3 flex h-12 overflow-hidden rounded-full border border-ink/10">
          {SWATCHES.map((s) => (
            <div key={s.hex} style={{ background: s.hex, width: s.ratio }} className="border-r border-ink/10 last:border-r-0" />
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        {/* Section rhythm */}
        <div className="lg:col-span-7">
          <p className="text-sm font-medium">Section rhythm, top to bottom</p>
          <ol className="mt-4 overflow-hidden rounded-2xl border border-ink/10">
            {RHYTHM.map((r) => (
              <li
                key={r.name}
                className="flex items-center justify-between gap-4 border-b border-ink/10 px-5 py-3 text-[14px] last:border-b-0"
                style={{ background: r.photo ? undefined : r.hex }}
              >
                <span className={r.photo ? 'font-medium' : ''}>{r.name}</span>
                <span className="text-ink/60">{r.photo ? 'Full-bleed photograph' : r.label}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Rules */}
        <div className="lg:col-span-5">
          <p className="text-sm font-medium">Rules</p>
          <ul className="mt-4 space-y-4 text-[15px] leading-[1.6] text-ink/75">
            <li>
              <span className="font-medium text-ink">Teal, turquoise and green are photography only.</span> They come
              from the pool, the sea and the palms in your images, never from a button, a heading or a background.
            </li>
            <li>
              <span className="font-medium text-ink">Black does all the work of an accent:</span> primary buttons,
              selected room, active carousel control.
            </li>
            <li>
              <span className="font-medium text-ink">Secondary text and hairlines are black at reduced opacity</span>{' '}
              (70% for body, 60% for meta, 10–15% for rules), never a new grey or beige.
            </li>
            <li>
              <span className="font-medium text-ink">Over photographs</span> text turns white, with a soft black
              scrim (0 → 35%) only where the image is bright behind it.
            </li>
          </ul>
        </div>
      </div>
    </Block>
  )
}

const SWATCHES = [
  { name: 'Pure white', hex: '#FFFFFF', ratio: '40%', use: 'Cards, nav, room preview panel, primary section ground.', dark: false },
  { name: 'Off-white', hex: '#FAF9F6', ratio: '30%', use: 'Page base and the sections between white ones.', dark: false },
  { name: 'Light cream', hex: '#F5F1E8', ratio: '20%', use: 'Amenities and experience grounds, image placeholders, review cards.', dark: false },
  { name: 'Black', hex: '#000000', ratio: '10%', use: 'All type, primary buttons, selected states, hairlines at low opacity.', dark: true },
]

const RHYTHM = [
  { name: 'Navigation & hero', hex: '', label: '', photo: true },
  { name: 'Introduction', hex: '#FFFFFF', label: 'White', photo: false },
  { name: 'About the hotel', hex: '#FAF9F6', label: 'Off-white', photo: false },
  { name: 'Rooms', hex: '#FFFFFF', label: 'White', photo: false },
  { name: 'Amenities', hex: '#F5F1E8', label: 'Light cream', photo: false },
  { name: 'Guest reviews', hex: '#FAF9F6', label: 'Off-white', photo: false },
  { name: 'Experience / About us', hex: '#F5F1E8', label: 'Light cream', photo: false },
  { name: 'Beaches near the hotel', hex: '#FFFFFF', label: 'White', photo: false },
  { name: 'Footer', hex: '', label: '', photo: true },
]
