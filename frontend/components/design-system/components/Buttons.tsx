"use client";

import React from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Pause } from 'lucide-react'

import { Block } from './Block'

export function Buttons() {
  return (
    <Block
      title="Buttons & controls"
      intro="Pills, always. One black primary per view; everything else is quieter. Hover them — these are the real states."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Primary */}
        <Spec label="Primary" note="Hero 'Contact us', room 'Book now'. Black fill, white text; arrow slides 4px on hover.">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="group inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-ink px-7 text-[15px] font-medium tracking-[0.01em] text-paper transition-[background-color,transform] duration-200 ease-lux hover:bg-ink/85 active:scale-[0.97]"
          >
            Contact us
            <ArrowRight className="size-4 transition-transform duration-200 ease-lux group-hover:translate-x-1" />
          </a>
        </Spec>

        {/* Over photo */}
        <Spec label="On photography" note="White pill over the hero and footer images, as in your beaches reference. Hover dims to cream." ground="cream">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="group inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-paper px-7 text-[15px] font-medium tracking-[0.01em] text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-[background-color,transform] duration-200 ease-lux hover:bg-linen active:scale-[0.97]"
          >
            Book your stay
            <ArrowRight className="size-4 transition-transform duration-200 ease-lux group-hover:translate-x-1" />
          </a>
        </Spec>

        {/* Secondary */}
        <Spec label="Secondary" note="Outline pill for 'View all rooms', 'Get directions'. Border darkens from 20% to full black.">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex h-12 items-center whitespace-nowrap rounded-full border border-ink/20 px-7 text-[15px] font-medium tracking-[0.01em] transition-[border-color,transform] duration-200 ease-lux hover:border-ink active:scale-[0.97]"
          >
            View all rooms
          </a>
        </Spec>

        {/* Text link */}
        <Spec label="Text link" note="Nav links and inline links. A 1px underline draws in from the left.">
          <div className="flex flex-wrap gap-6">
            {['Rooms', 'Amenities', 'Beaches'].map((l) => (
              <a
                key={l}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="group relative whitespace-nowrap py-1 text-[15px] font-medium"
              >
                {l}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-200 ease-lux group-hover:scale-x-100" />
              </a>
            ))}
          </div>
        </Spec>

        {/* Room row */}
        <Spec label="Room selection row" note="Name and price on one line, arrow on the right. Selected: black left rule and arrow; others at 60%.">
          <div className="w-full">
            {[
              { n: 'Olive Suite', on: true },
              { n: 'Almond Suite', on: false },
            ].map((r) => (
              <button
                key={r.n}
                className={`group flex w-full items-center justify-between gap-4 border-b border-ink/10 py-3 pl-4 text-left transition-colors duration-200 ease-lux ${
                  r.on ? 'border-l-2 border-l-ink text-ink' : 'border-l-2 border-l-transparent text-ink/60 hover:text-ink'
                }`}
              >
                <span className="text-[16px] font-medium">{r.n}</span>
                <span className="flex items-center gap-3 text-[14px] font-semibold tabular-nums">
                  [price]
                  <ArrowRight className={`size-4 transition-transform duration-200 ease-lux ${r.on ? 'translate-x-0' : '-translate-x-1 opacity-40 group-hover:translate-x-0'}`} />
                </span>
              </button>
            ))}
          </div>
        </Spec>

        {/* Carousel controls */}
        <Spec label="Carousel controls" note="44px circles for reviews and amenities, with a pause control. Hover fills black.">
          <div className="flex items-center gap-3">
            {[ChevronLeft, Pause, ChevronRight].map((Icon, i) => (
              <button
                key={i}
                aria-label={['Previous', 'Pause', 'Next'][i]}
                className="grid size-11 place-items-center rounded-full border border-ink/20 transition-[background-color,color,border-color] duration-150 ease-lux hover:border-ink hover:bg-ink hover:text-paper"
              >
                <Icon className="size-4" />
              </button>
            ))}
          </div>
        </Spec>
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/10 pt-8 text-[14px] md:grid-cols-5">
        {SPECS.map((s) => (
          <div key={s.k}>
            <dt className="text-ink/55">{s.k}</dt>
            <dd className="mt-1 font-medium">{s.v}</dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

function Spec({
  label,
  note,
  ground = 'linen',
  children,
}: {
  label: string
  note: string
  ground?: 'linen' | 'cream'
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col">
      <div className={`flex min-h-[150px] items-center justify-center rounded-2xl px-6 py-8 ${ground === 'cream' ? 'bg-cream' : 'bg-linen'}`}>
        {children}
      </div>
      <p className="mt-4 font-medium">{label}</p>
      <p className="mt-1 text-[14px] leading-[1.55] text-ink/70">{note}</p>
    </div>
  )
}

const SPECS = [
  { k: 'Height', v: '48px · 44px min touch' },
  { k: 'Padding', v: '28px horizontal' },
  { k: 'Radius', v: 'Full pill (9999px)' },
  { k: 'Label', v: 'Sans 15 / 500' },
  { k: 'Transition', v: '200ms · ease-lux' },
]
