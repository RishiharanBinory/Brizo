"use client";

import React from 'react'

import { Block } from './Block'

export function LayoutDirection() {
  return (
    <Block
      title="Desktop & mobile direction"
      intro="Every section is redesigned for the phone, not shrunk. The creative compositions — arches, orbit, arc — survive at every size."
      tone="linen"
    >
      <div className="hidden grid-cols-12 gap-6 border-b border-ink/15 pb-3 text-[13px] text-ink/60 md:grid">
        <span className="col-span-3">Section</span>
        <span className="col-span-5">Desktop</span>
        <span className="col-span-4">Mobile</span>
      </div>
      <ol>
        {SECTIONS.map((s) => (
          <li key={s.name} className="grid gap-3 border-b border-ink/10 py-6 md:grid-cols-12 md:gap-6">
            <h3 className="font-display text-[24px] leading-[1.2] md:col-span-3">{s.name}</h3>
            <div className="md:col-span-5">
              <p className="text-[13px] text-ink/55 md:hidden">Desktop</p>
              <p className="text-[15px] leading-[1.65] text-ink/80">{s.desktop}</p>
            </div>
            <div className="md:col-span-4">
              <p className="text-[13px] text-ink/55 md:hidden">Mobile</p>
              <p className="text-[15px] leading-[1.65] text-ink/80">{s.mobile}</p>
            </div>
          </li>
        ))}
      </ol>
    </Block>
  )
}

const SECTIONS = [
  {
    name: 'Navigation & hero',
    desktop:
      'Transparent nav over a full-bleed hotel photo: logo left, links centred, white "Contact us" pill right. Heading and description centred in the sky, top third. Nav turns white on scroll.',
    mobile:
      'Logo and menu icon. Menu opens as a full-screen off-white sheet with large links. Hero fills the screen height; the crop keeps the facade and pool in view, heading drops to 44px.',
  },
  {
    name: 'Introduction',
    desktop:
      'Centred greeting and lead paragraph, a hairline-divided stat row (7 bedrooms · 300m Madiha · 600m Polhena), then three arches with the centre one taller and captioned.',
    mobile:
      'Lead paragraph left-aligned, stats stay in one compact row. The taller arch leads full-width; the other two sit side by side beneath it.',
  },
  {
    name: 'About the hotel',
    desktop: 'Asymmetric two columns: a large soft-rectangle image across 7 columns, heading and copy in 5, offset down.',
    mobile: 'Image first at 4:5, heading and copy below, single column.',
  },
  {
    name: 'Rooms',
    desktop:
      'Seven rooms as a list on the left (5 cols): name, price, arrow. A large 3:2 preview on the right (7 cols) with a white info panel and "Book now". Preview height is fixed, so switching never shifts the page.',
    mobile:
      'Preview on top, the seven rooms below as full-width tap rows. Tapping a row crossfades the preview and scrolls it back into view.',
  },
  {
    name: 'Amenities',
    desktop:
      'Section pins on entry; scrolling down slides 4:5 cards from right to left until the last is fully in view, then releases. Reverses on the way up.',
    mobile: 'No pinning. A swipe slider with snap points, cards at 82% width so the next one peeks in.',
  },
  {
    name: 'Guest reviews',
    desktop: 'Three equal cards visible, slow right-to-left advance, arrow and pause controls under the row.',
    mobile: 'One card at a time with swipe, dots and pause. Autoplay off when reduced motion is on.',
  },
  {
    name: 'Experience / About us',
    desktop:
      'Heading centred above one large circle (≈420px) with seven smaller circles (≈110px) evenly spaced on an orbit around it.',
    mobile:
      'Same orbit, scaled: centre ≈220px, orbit circles ≈60px, radius fitted to the screen width so nothing overflows.',
  },
  {
    name: 'Beaches near the hotel',
    desktop:
      'Seven tilted rounded cards on an upward arc: low at the left, highest in the middle, low at the right, rotation −30° to +30°. Names under each.',
    mobile:
      'A tighter, shallower arc of smaller cards, all seven visible; beach names and details listed beneath in order.',
  },
  {
    name: 'Footer',
    desktop:
      'Full-width water photo fading to white at the top. Logo, links, contact and address in black on the pale top; copyright in white over the water.',
    mobile: 'One column, centred, generous tap targets; the fade gets taller so black text stays on a light ground.',
  },
]
