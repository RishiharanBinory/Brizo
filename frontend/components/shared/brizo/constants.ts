/** Placeholder — swap for the real booking engine link. */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || '#rooms'

export const HOTEL_NAME = 'Brizo Paradiso'
export const HOTEL_LOCATION = 'Polhena beach, Matara'

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Beaches', href: '#beaches' },
  { label: 'Experiences', href: '#experience' },
]

/** One duration and one easing for all motion. */
export const MOTION = {
  duration: 0.24,
  ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
}
