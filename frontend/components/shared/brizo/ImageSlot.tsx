"use client";

import React, { useState } from 'react'
import { twMerge } from 'tailwind-merge'

type Props = {
  /** e.g. /images/rooms/room-01.webp — shown when it exists. */
  src: string
  alt: string
  /** CSS aspect ratio, e.g. '4 / 5' or '16 / 9'. */
  ratio?: string
  /** 'arch' gives the rounded-top arch from the About section. */
  shape?: 'rounded' | 'arch' | 'circle' | 'square'
  className?: string
  children?: React.ReactNode
}

export function ImageSlot({ src, alt, ratio = '4 / 3', shape = 'rounded', className, children }: Props) {
  const [failed, setFailed] = useState(false)
  const filename = src.split('/').pop()
  return (
    <div
      className={twMerge(
        'relative w-full overflow-hidden bg-cream',
        shape === 'rounded' && 'rounded-2xl',
        shape === 'arch' && 'rounded-t-full rounded-b-2xl',
        shape === 'circle' && 'rounded-full',
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <span className="max-w-full truncate rounded-full bg-paper/80 px-3 py-1 text-xs text-ink/60">
            {filename}
          </span>
        </div>
      )}
      {children}
    </div>
  )
}
