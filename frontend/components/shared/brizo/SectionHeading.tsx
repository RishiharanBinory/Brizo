"use client";

import React from 'react'
import { twMerge } from 'tailwind-merge'

type Props = {
  title: React.ReactNode
  /** Optional one or two lines under the title. */
  lead?: React.ReactNode
  align?: 'left' | 'center'
  /** 'dark' for headings over photos or deep colour. */
  tone?: 'ink' | 'light'
  as?: 'h1' | 'h2'
  className?: string
}

export function SectionHeading({ title, lead, align = 'center', tone = 'ink', as = 'h2', className }: Props) {
  const Tag = as
  return (
    <div
      className={twMerge(
        'flex max-w-2xl flex-col gap-4',
        align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left',
        tone === 'light' ? 'text-paper' : 'text-ink',
        className,
      )}
    >
      <Tag
        className={twMerge(
          'font-display font-normal leading-[1.05] tracking-tight text-balance',
          as === 'h1' ? 'text-5xl sm:text-6xl lg:text-7xl' : 'text-4xl sm:text-5xl',
        )}
      >
        {title}
      </Tag>
      {lead && (
        <p className={twMerge('max-w-xl text-base leading-relaxed text-pretty', tone === 'light' ? 'text-paper/90' : 'text-ink/70')}>
          {lead}
        </p>
      )}
    </div>
  )
}
