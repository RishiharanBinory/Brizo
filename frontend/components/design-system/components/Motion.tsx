"use client";

import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'

import { Block } from './Block'

const EASE = [0.23, 1, 0.32, 1] as const

export function Motion() {
  const [run, setRun] = useState(0)
  const reduce = useReducedMotion()

  return (
    <Block
      title="Motion"
      intro="Quiet and short. Things fade and rise into place as you reach them; nothing bounces, spins or loops on its own."
    >
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Live demo */}
        <div className="lg:col-span-5">
          <div className="relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-linen px-6 py-10 text-center">
            <div key={run} className="flex flex-col items-center">
              {['Hello from Brizo Paradiso', 'Sun, sea & slow mornings'].map((t, i) => (
                <motion.p
                  key={t}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduce ? 0.15 : 0.28, ease: EASE, delay: i * 0.06 }}
                  className={i === 0 ? 'text-[14px] font-medium' : 'mt-3 font-display text-[36px] leading-[1.1]'}
                >
                  {t}
                </motion.p>
              ))}
              <div className="mt-6 flex gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
                    animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
                    transition={{ duration: reduce ? 0.15 : 0.28, ease: EASE, delay: 0.12 + i * 0.06 }}
                    className={`w-16 rounded-t-full rounded-b-lg border border-ink/15 bg-cream ${i === 1 ? 'h-24' : 'h-20 self-end'}`}
                  />
                ))}
              </div>
            </div>
            <button
              onClick={() => setRun((r) => r + 1)}
              className="absolute bottom-4 right-4 inline-flex h-11 items-center gap-2 rounded-full border border-ink/20 bg-paper px-4 text-[14px] font-medium transition-[border-color] duration-150 ease-lux hover:border-ink"
            >
              <RotateCcw className="size-4" />
              Replay reveal
            </button>
          </div>

          {/* Curve */}
          <div className="mt-5 flex items-center gap-5 rounded-2xl border border-ink/10 p-5">
            <svg viewBox="0 0 100 100" className="size-20 shrink-0" aria-hidden>
              <rect x="0" y="0" width="100" height="100" fill="none" stroke="currentColor" strokeOpacity="0.1" />
              <path d="M0 100 C23 0, 32 0, 100 0" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <div className="min-w-0">
              <p className="font-medium">ease-lux</p>
              <p className="text-[13px] tabular-nums text-ink/65">cubic-bezier(0.23, 1, 0.32, 1)</p>
              <p className="mt-1 text-[13px] leading-[1.5] text-ink/65">Fast start, long soft landing. Used for every entrance and hover.</p>
            </div>
          </div>
        </div>

        {/* Spec */}
        <div className="lg:col-span-7">
          <div className="hidden grid-cols-12 gap-4 border-b border-ink/15 pb-3 text-[13px] text-ink/60 sm:grid">
            <span className="col-span-4">Moment</span>
            <span className="col-span-5">Behaviour</span>
            <span className="col-span-3">Timing</span>
          </div>
          {SPEC.map((s) => (
            <div key={s.k} className="grid gap-1 border-b border-ink/10 py-4 sm:grid-cols-12 sm:gap-4">
              <p className="font-medium sm:col-span-4">{s.k}</p>
              <p className="text-[14px] leading-[1.6] text-ink/75 sm:col-span-5">{s.v}</p>
              <p className="text-[14px] tabular-nums text-ink/65 sm:col-span-3">{s.t}</p>
            </div>
          ))}

          <div className="mt-8 rounded-2xl bg-cream p-6">
            <p className="font-medium">Reduced motion</p>
            <p className="mt-2 text-[14px] leading-[1.65] text-ink/75">
              Reveals become a plain 150ms fade, parallax is off, the amenities section becomes a swipe slider with no
              pinning, and review autoplay stops. Everything stays reachable and readable.
            </p>
          </div>
        </div>
      </div>
    </Block>
  )
}

const SPEC = [
  { k: 'Text reveal', v: 'Fade in, rise 24px. Heading, then paragraph, then button.', t: '280ms · 60ms stagger' },
  { k: 'Image reveal', v: 'Clip opens from the bottom while the image settles from 104% to 100%.', t: '280ms · ease-lux' },
  { k: 'Hero parallax', v: 'Photo drifts up to 8% slower than the page. Tied to scroll, no duration.', t: 'Scroll-scrubbed' },
  { k: 'Room switch', v: 'Crossfade old image to new; info panel text swaps with a short fade.', t: '300ms · ease-glide' },
  { k: 'Amenities pin', v: 'Pinned while cards move right to left, released after the last card. Desktop only.', t: 'Scroll-scrubbed' },
  { k: 'Review carousel', v: 'Slide one card; pause on hover, focus or the pause button.', t: '300ms · every 6s' },
  { k: 'Orbit & arc', v: 'Circles and beach cards appear one after another, in the order of the curve.', t: '240ms · 50ms stagger' },
  { k: 'Hover & press', v: 'Colour and arrow shifts on hover; buttons press to 97%.', t: '150–200ms / 120ms' },
]
