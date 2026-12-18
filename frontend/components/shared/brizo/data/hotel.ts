/** Copy for the hero and About. Anything marked PLACEHOLDER needs the hotel's real figure. */
export const HERO = {
  title: 'A boutique hotel near Matara, Polhena beach',
  lead: 'Easy access to a local family-friendly beach and just a few minutes away from popular attractions such as Doctor House, Mirissa and Weligama.',
  cta: 'Book your stay',
}

export const ABOUT = {
  eyebrow: 'Hello from Brizo Paradiso Hotel',
  body: 'Brizo Paradiso Hotel is a charming boutique hotel nestled walking distance from the beach. Experience the warmth of Sri Lankan hospitality in a serene, locally-rooted environment where every detail is crafted with care.',
  // PLACEHOLDER figures — confirm with the hotel.
  stats: [
    { value: '8', label: 'Rooms and suites' },
    { value: '2', label: 'Swimming pools' },
    { value: '12', label: 'Things to do nearby' },
  ],
  gallery: [
    { key: 'pool', label: 'By the pool' },
    { key: 'roof', label: 'On the roof' },
    { key: 'steps', label: 'Up the steps' },
  ] as const,
}
