"use client";

import React from 'react'
import { twMerge } from 'tailwind-merge'

const DOODLES = {
  snorkel: 'https://cdn.magicpatterns.com/uploads/tK6RMHkDkUDXoBmRcuESrb/WhatsApp_Image_2026-12-18_at_11.07.11_AM.jpg',
  cloud: 'https://cdn.magicpatterns.com/uploads/mKVZYGH1tYVgqDMnPgSsUA/WhatsApp_Image_2026-12-18_at_11.06.53_AM.jpg',
  starfish: 'https://cdn.magicpatterns.com/uploads/3UCzZiqGYXmrp3SEqT797e/WhatsApp_Image_2026-12-18_at_11.06.38_AM.jpg',
  palm: 'https://cdn.magicpatterns.com/uploads/bSFhLULYgMHAZQsx95oqLz/WhatsApp_Image_2026-12-18_at_11.06.32_AM.jpg',
} as const

export type DoodleName = keyof typeof DOODLES

type Props = {
  name: DoodleName
  /** Width in px. Kept small — these are accents. */
  size?: number
  className?: string
}

/** Decorative line doodle. multiply blends the white JPG background into the paper. */
export function Doodle({ name, size = 72, className }: Props) {
  return (
    <img
      src={DOODLES[name]}
      alt=""
      aria-hidden="true"
      width={size}
      className={twMerge('pointer-events-none select-none mix-blend-multiply', className)}
      style={{ width: size, height: 'auto' }}
    />
  )
}
