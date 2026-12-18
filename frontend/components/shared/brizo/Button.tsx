"use client";

import React from 'react'
import { twMerge } from 'tailwind-merge'

type Variant = 'solid' | 'outline' | 'light'

type Props = {
  children: React.ReactNode
  href?: string
  variant?: Variant
  className?: string
  onClick?: () => void
  external?: boolean
}

export function Button({ children, href, variant = 'solid', className, onClick, external }: Props) {
  const classes = twMerge(
    'inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full px-6 font-body text-sm font-medium tracking-wide transition-[background-color,color,border-color,transform] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink',
    variant === 'solid' && 'bg-ink text-paper hover:bg-ink/85',
    variant === 'outline' && 'border border-ink text-ink hover:bg-ink hover:text-paper',
    variant === 'light' && 'bg-paper text-ink hover:bg-cream',
    className,
  )
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  )
}
