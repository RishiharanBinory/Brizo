"use client";

import { imageProps } from "./imageProps";
import React from 'react'

export function Arches() {
  return (
    <section className="bg-paper px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-end gap-10 sm:grid-cols-3 sm:gap-6 md:gap-10">
        {ARCHES.map((a) => (
          <figure key={a.n} className={`mx-auto w-full max-w-[320px] ${a.tall ? 'sm:max-w-none' : 'sm:max-w-[88%]'}`}>
            <div className={`overflow-hidden rounded-t-full ${a.tall ? 'aspect-[3/4.2]' : 'aspect-[3/4]'}`}>
              <img {...imageProps(a.src)} alt={a.caption} className="h-full w-full object-cover" />
            </div>
            <figcaption className="mt-5 text-center">
              <span className="block text-[12px] font-medium tabular-nums text-navy/60">{a.n}</span>
              <span className="mt-1 block font-display text-[24px] leading-tight md:text-[28px]">{a.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

const ARCHES = [
  { n: '01', caption: 'By the pool', tall: false, src: '/images/about/about-pool.webp' },
  { n: '02', caption: 'On the roof', tall: true, src: '/images/about/about-roof.webp' },
  { n: '03', caption: 'Up the steps', tall: false, src: '/images/about/about-steps.webp' },
]
