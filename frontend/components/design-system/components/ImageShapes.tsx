"use client";

import React from 'react'
import { ImageIcon } from 'lucide-react'

import { Block } from './Block'

export function ImageShapes() {
  return (
    <Block
      title="Image shapes"
      intro="Every image sits in a shape that belongs to its section. These are empty containers: your photographs drop into them by filename, cropped with object-fit: cover and a focal point per image."
      tone="cream"
    >
      <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-5">
        {/* Arch */}
        <Shape name="Arch" spec="Top radius 50% of width · 3:4" use="Introduction trio">
          <div className="flex h-full items-end justify-center gap-2">
            <Placeholder className="aspect-[3/4] w-[30%] rounded-t-full rounded-b-xl" />
            <Placeholder className="aspect-[3/4.6] w-[36%] rounded-t-full rounded-b-xl" />
            <Placeholder className="aspect-[3/4] w-[30%] rounded-t-full rounded-b-xl" />
          </div>
        </Shape>

        {/* Rounded rect */}
        <Shape name="Soft rectangle" spec="Radius 24px · 3:2 preview, 4:5 cards" use="Rooms, About, Amenities">
          <div className="flex h-full items-center">
            <Placeholder className="aspect-[3/2] w-full rounded-3xl" label="3:2" />
          </div>
        </Shape>

        {/* Circle */}
        <Shape name="Circle" spec="1:1 · centre 100%, orbit 26%" use="Experience / About us">
          <div className="relative flex h-full items-center justify-center">
            <Placeholder className="aspect-square w-[58%] rounded-full" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const a = (i / 7) * Math.PI * 2 - Math.PI / 2
              return (
                <div
                  key={i}
                  className="absolute aspect-square w-[16%] rounded-full border border-ink/15 bg-paper"
                  style={{ left: `${50 + Math.cos(a) * 42 - 8}%`, top: `${50 + Math.sin(a) * 42 - 8}%` }}
                />
              )
            })}
          </div>
        </Shape>

        {/* Tilted cards */}
        <Shape name="Tilted card" spec="Radius 20px · 3:4 · ±6° to ±30°" use="Beaches arc">
          <div className="relative h-full">
            {ARC.map((c, i) => (
              <div
                key={i}
                className="absolute aspect-[3/4] w-[22%] rounded-[10px] border border-ink/15 bg-paper shadow-[0_6px_16px_rgba(0,0,0,0.08)]"
                style={{ left: `${c.x}%`, top: `${c.y}%`, transform: `translate(-50%,-50%) rotate(${c.r}deg)` }}
              />
            ))}
          </div>
        </Shape>

        {/* Full bleed */}
        <Shape name="Full bleed" spec="Radius 0 · 16:9 desktop, 9:16 mobile" use="Hero, Footer">
          <div className="flex h-full items-center">
            <Placeholder className="aspect-[16/10] w-full" label="16:9" />
          </div>
        </Shape>
      </div>

      <div className="mt-14 grid gap-6 border-t border-ink/15 pt-8 text-[14px] leading-[1.6] text-ink/75 md:grid-cols-3">
        <p>
          <span className="font-medium text-ink">Placeholder until upload:</span> light cream fill, a thin outline
          icon and the expected filename, so every empty slot says which photo it is waiting for.
        </p>
        <p>
          <span className="font-medium text-ink">No layout shift:</span> each container fixes its aspect ratio
          before the image loads; images fade in over 240ms once decoded.
        </p>
        <p>
          <span className="font-medium text-ink">Shadows only on tilted cards</span>, where they lift the card off
          the page. Everything else stays flat.
        </p>
      </div>
    </Block>
  )
}

function Shape({ name, spec, use, children }: { name: string; spec: string; use: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <div className="aspect-square">{children}</div>
      <p className="mt-5 font-medium">{name}</p>
      <p className="mt-1 text-[13px] leading-[1.5] text-ink/65">{spec}</p>
      <p className="text-[13px] leading-[1.5] text-ink/65">{use}</p>
    </div>
  )
}

function Placeholder({ className = '', label }: { className?: string; label?: string }) {
  return (
    <div className={`grid place-items-center border border-ink/15 bg-paper text-ink/40 ${className}`}>
      <div className="flex flex-col items-center gap-1">
        <ImageIcon className="size-5" strokeWidth={1.5} />
        {label && <span className="text-[11px] font-medium">{label}</span>}
      </div>
    </div>
  )
}

const ARC = [
  { x: 12, y: 72, r: -30 },
  { x: 31, y: 48, r: -15 },
  { x: 50, y: 38, r: 0 },
  { x: 69, y: 48, r: 15 },
  { x: 88, y: 72, r: 30 },
]
