"use client";

import React from 'react'

import { Block } from './Block'

export function Spacing() {
  return (
    <Block
      title="Space & grid"
      intro="Space is the luxury here. Sections breathe at 128px on desktop and still keep 72px on a phone, so nothing feels crammed."
    >
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Scale */}
        <div className="lg:col-span-6">
          <p className="text-sm font-medium">Spacing scale (4px base)</p>
          <ul className="mt-5 space-y-2.5">
            {SCALE.map((s) => (
              <li key={s.v} className="flex items-center gap-4">
                <span className="w-12 shrink-0 text-right text-[13px] tabular-nums text-ink/60">{s.v}</span>
                <span className="h-3 rounded-full bg-ink" style={{ width: `${Math.min(s.v, 160) / 1.6}%` }} />
                <span className="min-w-0 truncate text-[13px] text-ink/65">{s.use}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Section + container */}
        <div className="lg:col-span-6">
          <p className="text-sm font-medium">Section padding & container</p>
          <div className="mt-5 overflow-hidden rounded-2xl border border-ink/10">
            <div className="grid grid-cols-4 border-b border-ink/10 bg-linen px-4 py-3 text-[13px] text-ink/60">
              <span />
              <span>Desktop</span>
              <span>Tablet</span>
              <span>Mobile</span>
            </div>
            {ROWS.map((r) => (
              <div key={r.k} className="grid grid-cols-4 border-b border-ink/10 px-4 py-3 text-[14px] tabular-nums last:border-b-0">
                <span className="text-ink/65">{r.k}</span>
                <span>{r.d}</span>
                <span>{r.t}</span>
                <span>{r.m}</span>
              </div>
            ))}
          </div>

          <p className="mt-10 text-sm font-medium">12-column grid · 1280 max</p>
          <div className="mt-4 grid h-20 grid-cols-12 gap-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="rounded-md bg-cream" />
            ))}
          </div>
          <p className="mt-4 text-sm font-medium">4-column grid · mobile</p>
          <div className="mt-4 grid h-20 max-w-[240px] grid-cols-4 gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-md bg-cream" />
            ))}
          </div>
        </div>
      </div>
    </Block>
  )
}

const SCALE = [
  { v: 4, use: 'Icon to label' },
  { v: 8, use: 'Tight groups, price to unit' },
  { v: 12, use: 'Room name to meta' },
  { v: 16, use: 'Heading to body (small)' },
  { v: 24, use: 'Heading to body, card padding' },
  { v: 32, use: 'Between cards' },
  { v: 48, use: 'Heading group to content' },
  { v: 64, use: 'Between blocks in a section' },
  { v: 96, use: 'Section padding, tablet' },
  { v: 128, use: 'Section padding, desktop' },
  { v: 160, use: 'Hero breathing room' },
]

const ROWS = [
  { k: 'Section Y', d: '128', t: '96', m: '72' },
  { k: 'Gutter X', d: '48', t: '32', m: '20' },
  { k: 'Column gap', d: '24', t: '20', m: '16' },
  { k: 'Container', d: '1280', t: '100%', m: '100%' },
]
