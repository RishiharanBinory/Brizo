/**
 * Every photo on the site, in one place. Drop the real file at `src`
 * (under the site's /public folder) and the ImageSlot shows it automatically.
 * Ratios are CSS aspect-ratio strings; sizes are the export size to aim for.
 */
export const IMAGES = {
  hero: {
    pool: { src: '/images/hero/hero-pool.webp', ratio: '16 / 9', size: '2400 × 1350', alt: 'Brizo Paradiso pool and villa front' },
  },
  about: {
    pool: { src: '/images/about/about-pool.webp', ratio: '3 / 4', size: '900 × 1200', alt: 'By the pool' },
    roof: { src: '/images/about/about-roof.webp', ratio: '3 / 4.6', size: '900 × 1380', alt: 'On the roof' },
    steps: { src: '/images/about/about-steps.webp', ratio: '3 / 4', size: '900 × 1200', alt: 'Up the steps' },
  },
  rooms: [
    { src: '/images/rooms/room-01.webp', ratio: '4 / 3', size: '1600 × 1200', alt: 'Room 1' },
    { src: '/images/rooms/room-02.webp', ratio: '4 / 3', size: '1600 × 1200', alt: 'Room 2' },
    { src: '/images/rooms/room-03.webp', ratio: '4 / 3', size: '1600 × 1200', alt: 'Room 3' },
    { src: '/images/rooms/room-04.webp', ratio: '4 / 3', size: '1600 × 1200', alt: 'Room 4' },
    { src: '/images/rooms/room-05.webp', ratio: '4 / 3', size: '1600 × 1200', alt: 'Room 5' },
  ],
  amenities: [
    { src: '/images/amenities/amenity-01.webp', ratio: '4 / 5', size: '960 × 1200', alt: 'Amenity 1' },
    { src: '/images/amenities/amenity-02.webp', ratio: '4 / 5', size: '960 × 1200', alt: 'Amenity 2' },
    { src: '/images/amenities/amenity-03.webp', ratio: '4 / 5', size: '960 × 1200', alt: 'Amenity 3' },
    { src: '/images/amenities/amenity-04.webp', ratio: '4 / 5', size: '960 × 1200', alt: 'Amenity 4' },
  ],
  beaches: {
    background: { src: '/images/beaches/beaches-water.webp', ratio: '16 / 9', size: '2400 × 1350', alt: 'Teal water near the hotel' },
    cards: [
      { src: '/images/beaches/beach-01.webp', ratio: '4 / 5', size: '1000 × 1250', alt: 'Beach 1' },
      { src: '/images/beaches/beach-02.webp', ratio: '4 / 5', size: '1000 × 1250', alt: 'Beach 2' },
      { src: '/images/beaches/beach-03.webp', ratio: '4 / 5', size: '1000 × 1250', alt: 'Beach 3' },
    ],
  },
  experience: {
    centre: { src: '/images/experience/experience-centre.webp', ratio: '1 / 1', size: '1200 × 1200', alt: 'About us' },
    small: [
      { src: '/images/experience/experience-01.webp', ratio: '1 / 1', size: '600 × 600', alt: 'Experience 1' },
      { src: '/images/experience/experience-02.webp', ratio: '1 / 1', size: '600 × 600', alt: 'Experience 2' },
    ],
  },
} as const
