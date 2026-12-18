"use client";

import React from 'react'

type P = { className?: string }

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function PalmIsland({ className }: P) {
  return (
    <svg viewBox="0 0 140 110" className={className} aria-hidden>
      <g {...stroke}>
        {/* island mound */}
        <path d="M18 92c12-10 30-14 52-14s40 4 52 14" />
        <path d="M8 98c18 4 40 6 62 6s46-2 62-6" />
        <path d="M30 104c6 1 12 1 18 0M88 104c6 1 12 1 18 0" />
        {/* trunk 1 */}
        <path d="M58 80c-2-16-1-32 6-48" />
        <path d="M57 70l4 1M57 60l5 1M58 50l5 1M61 41l4 1" />
        {/* fronds 1 */}
        <path d="M64 32c-10-8-24-8-32 0 8-2 16 0 22 4" />
        <path d="M64 32c-4-10-14-16-24-14 8 2 14 6 18 12" />
        <path d="M64 32c6-10 18-14 28-10-8 0-16 4-22 10" />
        <path d="M64 32c12-4 24 0 30 8-8-4-18-4-26-2" />
        <path d="M64 32c0-8 4-14 10-18-2 6-4 12-6 18" />
        {/* trunk 2 */}
        <path d="M80 80c2-14 8-26 18-36" />
        <path d="M84 68l4 2M88 58l4 2M93 50l3 2" />
        <path d="M98 44c4-8 14-12 22-8-6 0-12 2-18 6" />
        <path d="M98 44c10-2 20 4 22 12-6-6-14-8-20-8" />
        <path d="M98 44c-6-6-16-6-22-2 6 0 12 2 16 4" />
        <path d="M98 44c-2-8 2-16 8-20-2 6-4 12-4 18" />
      </g>
    </svg>
  )
}

export function Starfish({ className }: P) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden>
      <g {...stroke}>
        <path d="M40 6c3 10 6 18 10 22 6 2 16 2 26 3-8 6-16 10-19 14 0 7 4 16 7 26-8-6-15-11-20-12-6 2-13 7-21 13 3-10 6-19 6-26-4-4-12-8-20-14 10-1 20-1 25-3 3-5 4-13 6-23z" />
        <circle cx="40" cy="22" r="1" />
        <circle cx="56" cy="36" r="1" />
        <circle cx="50" cy="56" r="1" />
        <circle cx="30" cy="56" r="1" />
        <circle cx="24" cy="36" r="1" />
        <circle cx="40" cy="40" r="1.2" />
      </g>
    </svg>
  )
}

export function SnorkelMask({ className }: P) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden>
      <g {...stroke}>
        <path d="M10 40c0-12 10-18 22-18h40c12 0 22 6 22 18v6c0 12-8 20-20 20-8 0-12-6-18-6s-8 6-18 6C20 66 10 58 10 46z" />
        <path d="M18 42c0-8 6-12 14-12h12c6 0 8 4 8 10v4c0 6-4 12-12 12H30c-8 0-12-6-12-14zM56 40c0-6 2-10 8-10h12c8 0 14 4 14 12 0 8-4 14-12 14h-10c-8 0-12-6-12-12z" />
        <path d="M24 38l6-4M62 38l6-4" />
        <path d="M100 14v62c0 10-6 16-16 16h-8" />
        <path d="M96 10h8" />
        <path d="M94 42h12" />
      </g>
    </svg>
  )
}

export function Shell({ className }: P) {
  return (
    <svg viewBox="0 0 80 70" className={className} aria-hidden>
      <g {...stroke}>
        <path d="M40 60C20 60 8 46 8 32 8 18 22 8 40 8s32 10 32 24c0 14-12 28-32 28z" />
        <path d="M40 60V12M40 60L22 16M40 60L58 16M40 60L12 28M40 60L68 28" />
        <path d="M32 60c0 4 4 6 8 6s8-2 8-6" />
      </g>
    </svg>
  )
}

export function Wave({ className }: P) {
  return (
    <svg viewBox="0 0 120 20" className={className} aria-hidden>
      <path {...stroke} d="M2 10c10-8 20-8 30 0s20 8 30 0 20-8 30 0 18 8 26 2" />
    </svg>
  )
}
