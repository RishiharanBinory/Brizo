"use client";

import React from 'react'

import { Navbar } from '../shared/brizo/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Accommodation } from './components/Accommodation'
import { Amenities } from './components/Amenities'
import { Reviews } from './components/Reviews'
import { Beaches } from './components/Beaches'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'

type Props = Partial<typeof args>

export default function Home(props: Props) {
  const { menuOpen } = { ...args, ...props }
  return (
    <div id="top" className="relative min-w-0 bg-linen font-body text-ink">
      <Navbar defaultOpen={menuOpen} />
      <main>
        <Hero />
        <About />
        <Accommodation />
        <Amenities />
        <Reviews />
        <Beaches />
        <Experience />
      </main>
      <Footer />
    </div>
  )
}

export const args = {
  menuOpen: false,
}

export const argTypes = {
  menuOpen: { control: 'boolean' },
}
