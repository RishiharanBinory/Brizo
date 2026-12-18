"use client";

import React from 'react'

type Props = {
  title: string
  intro?: string
  tone?: 'paper' | 'linen' | 'cream'
  children: React.ReactNode
}

export function Block({ title, intro, tone = 'paper', children }: Props) {
  const bg = tone === 'paper' ? 'bg-paper' : tone === 'cream' ? 'bg-cream' : 'bg-linen'
  return (
    <section className={`${bg} border-b border-ink/10`}>
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:px-12 md:py-24">
        <div className="mb-10 grid gap-4 md:mb-14 md:grid-cols-12">
          <h2 className="font-display text-[36px] leading-[1.1] md:col-span-5 md:text-[48px]">{title}</h2>
          {intro && (
            <p className="text-[16px] leading-[1.7] text-ink/70 md:col-span-6 md:col-start-7 md:pt-3">{intro}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}
