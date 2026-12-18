"use client";

import React from 'react'

import { Block } from './Block'

export function Typography() {
  return (
    <Block
      title="Typography"
      intro="Two families. A tall, narrow serif speaks for the hotel in every section heading; a clean sans carries everything a guest reads or taps."
      tone="linen"
    >
      {/* Pairing */}
      <div className="grid gap-5 md:grid-cols-2">
        {FAMILIES.map((f) => (
          <div key={f.role} className="flex flex-col rounded-2xl bg-paper p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-ink/60">{f.role}</p>
              <span className="rounded-full border border-ink/15 px-3 py-1 text-[12px] font-medium">
                Proposed – replace with your fonts
              </span>
            </div>
            <p className={`mt-6 text-[64px] leading-none md:text-[88px] ${f.className}`}>Aa</p>
            <p className={`mt-4 text-[28px] leading-[1.2] ${f.className}`}>{f.name}</p>
            <p className="mt-3 text-[15px] leading-[1.6] text-ink/70">{f.uses}</p>
            <p className="mt-auto pt-6 text-[13px] text-ink/60">
              Weights: {f.weights} · Swap: <code className="rounded bg-cream px-1.5 py-0.5">{f.token}</code> in index.css
            </p>
          </div>
        ))}
      </div>

      {/* Specimen */}
      <div className="mt-14 rounded-2xl bg-paper px-6 py-12 text-center md:px-12 md:py-16">
        <p className="text-[14px] font-medium">Hello from Brizo Paradiso Hotel</p>
        <p className="mx-auto mt-4 max-w-[18ch] font-display text-[44px] leading-[1.08] md:text-[72px] md:leading-[1.05]">
          A boutique hotel near Matara, Polhena beach
        </p>
        <p className="mx-auto mt-6 max-w-[56ch] text-[16px] leading-[1.7] text-ink/75 md:text-lg">
          Easy access to a local family friendly beach and yet few minutes away from popular attractions such as
          Doctor House, Shimaguni, Madiha beach, Mirissa and Weligama.
        </p>
      </div>

      {/* Scale */}
      <div className="mt-14">
        <div className="hidden grid-cols-12 gap-4 border-b border-ink/15 pb-3 text-[13px] text-ink/60 md:grid">
          <span className="col-span-6">Style · sample</span>
          <span className="col-span-2">Desktop</span>
          <span className="col-span-2">Mobile</span>
          <span className="col-span-2">Weight · tracking</span>
        </div>
        {SCALE.map((s) => (
          <div key={s.name} className="grid gap-2 border-b border-ink/10 py-6 md:grid-cols-12 md:items-baseline md:gap-4">
            <div className="min-w-0 md:col-span-6">
              <p className="text-[13px] text-ink/60">{s.name}</p>
              <p className={`mt-2 truncate ${s.className}`} style={{ fontSize: s.sample, lineHeight: s.lh }}>
                {s.text}
              </p>
            </div>
            <p className="text-[14px] tabular-nums md:col-span-2">
              <span className="text-ink/55 md:hidden">Desktop </span>
              {s.desktop}
            </p>
            <p className="text-[14px] tabular-nums md:col-span-2">
              <span className="text-ink/55 md:hidden">Mobile </span>
              {s.mobile}
            </p>
            <p className="text-[14px] md:col-span-2">{s.weight}</p>
          </div>
        ))}
        <p className="mt-6 max-w-[70ch] text-[14px] leading-[1.6] text-ink/65">
          Sizes scale fluidly between mobile and desktop with clamp(). Body copy never drops below 16px, nothing uses a
          weight under 400, and paragraphs stop at about 65 characters a line.
        </p>
      </div>
    </Block>
  )
}

const FAMILIES = [
  {
    role: 'Primary · headings',
    name: 'Instrument Serif',
    className: 'font-display',
    uses: 'Hero heading and every main section heading, plus the selected room title in the preview.',
    weights: 'Regular 400, Italic for rare emphasis',
    token: '--font-display',
  },
  {
    role: 'Secondary · everything else',
    name: 'DM Sans',
    className: 'font-body font-medium',
    uses: 'Paragraphs, navigation, buttons, room names, prices, review text, captions and footer.',
    weights: '400 body, 500 UI & names, 600 prices',
    token: '--font-body',
  },
]

const SCALE = [
  { name: 'Display · hero heading', text: 'A boutique hotel near Matara', className: 'font-display', sample: 56, lh: 1.05, desktop: '72 / 1.05', mobile: '44 / 1.08', weight: '400 · −1%' },
  { name: 'H2 · section heading', text: 'Our aesthetically designed rooms', className: 'font-display', sample: 48, lh: 1.1, desktop: '56 / 1.1', mobile: '36 / 1.12', weight: '400 · −0.5%' },
  { name: 'H3 · room & feature title', text: 'Villa Carrubo', className: 'font-display', sample: 32, lh: 1.2, desktop: '32 / 1.2', mobile: '26 / 1.2', weight: '400 · 0' },
  { name: 'Lead · introduction', text: 'Experience the warmth of Sri Lankan hospitality', className: 'font-body font-medium', sample: 20, lh: 1.6, desktop: '20 / 1.6', mobile: '18 / 1.6', weight: '500 · 0' },
  { name: 'Body · paragraphs, reviews', text: 'A serene, locally-rooted environment where every detail is crafted with care.', className: 'font-body', sample: 16, lh: 1.7, desktop: '16 / 1.7', mobile: '16 / 1.65', weight: '400 · 0' },
  { name: 'UI · nav, buttons, room names', text: 'Rooms   Amenities   Beaches   Contact us', className: 'font-body font-medium', sample: 15, lh: 1.2, desktop: '15 / 1.2', mobile: '16 / 1.2', weight: '500 · +1%' },
  { name: 'Price', text: '[Price] / night', className: 'font-body font-semibold tabular-nums', sample: 16, lh: 1.4, desktop: '16 / 1.4', mobile: '16 / 1.4', weight: '600 · 0' },
  { name: 'Meta · captions, guest location', text: '7 bedrooms · 300m to Madiha Beach', className: 'font-body text-ink/65', sample: 13, lh: 1.5, desktop: '13 / 1.5', mobile: '13 / 1.5', weight: '400 · +1%' },
]
