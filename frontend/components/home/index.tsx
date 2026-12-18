"use client";

import React from 'react'

import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Arches } from './components/Arches'
import { Rooms } from './components/Rooms'
import { Amenities } from './components/Amenities'
import { Beaches } from './components/Beaches'
import { Nearby } from './components/Nearby'
import { Footer } from './components/Footer'

type Props = Partial<typeof args> & { onBook?: () => void }

export default function Home(props: Props) {
  const { featuredRoom, onBook } = { ...args, ...props }
  const handleBook = onBook ?? (() => {
    const url = process.env.NEXT_PUBLIC_BOOKING_URL;
    if (url) window.location.assign(url);
    else document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" });
  })
  return (
    <main className="min-h-full w-full bg-sand font-body text-navy">
      <div className="relative">
        <Nav onBook={handleBook} />
        <Hero onBook={handleBook} />
      </div>
      <About />
      <Arches />
      <Rooms initialRoom={featuredRoom} />
      <Amenities />
      <Beaches />
      <Nearby />
      <Footer />
    </main>
  )
}

export const args = {
  featuredRoom: 'Villa Carrubo',
}

export const argTypes = {
  featuredRoom: {
    control: 'select',
    options: ['Olive Suite', 'Almond Suite', 'Trullo Suite', 'Villa Mandorla', 'Villa Carrubo'],
  },
}
