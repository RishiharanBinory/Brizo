"use client";

import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from './Button'
import { BOOKING_URL, HOTEL_NAME, MOTION, NAV_LINKS } from './constants'

type Props = { defaultOpen?: boolean }

/** Sits over the hero photo; white type — the Hero must darken its photo for contrast. */
export function Navbar({ defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-[var(--gutter)]">
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <a href="#top" className="font-display text-2xl whitespace-nowrap text-paper">
          {HOTEL_NAME}
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm whitespace-nowrap text-paper/90 transition-colors hover:text-paper"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button href={BOOKING_URL} external variant="light" className="hidden sm:inline-flex">
            Book now
          </Button>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex size-11 items-center justify-center rounded-full text-paper transition-colors hover:bg-paper/15 lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: MOTION.duration, ease: MOTION.ease }}
            className="container-site rounded-2xl bg-paper p-6 shadow-lg lg:hidden"
          >
            <nav className="flex flex-col">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-ink/10 py-3 font-display text-2xl text-ink last:border-0"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <Button href={BOOKING_URL} external className="mt-4 w-full">
              Book now
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
