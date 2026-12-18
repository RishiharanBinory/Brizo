# Brizo Paradiso Hotel — Next.js migration

Most complete source screen (Brizo Paradiso Site / Home 5) is the homepage. The other four Home screens were identical unfinished drafts; the four design-system boards were duplicates. Their unique code is retained with aliases for every original exported page.

## Run
Node.js 20.9+; a maintained LTS is recommended.
    npm ci
    npm run dev
Open http://localhost:3000. Other screens: /draft and /design-system. All original /pages/<slug> routes redirect to the equivalent Next.js page.
    npm run typecheck
    npm run build
    npm start

Copy .env.example to .env.local and set NEXT_PUBLIC_BOOKING_URL to the hotel's real booking link. Without it, Book Now scrolls to the room list. Existing room details link goes to the configured external booking page or the footer; the export had no room-detail page.

## Images
The archive contains URLs, not image bytes. Local files in public/images take precedence, with the original Magic Patterns preview URLs used as fallback. Set NEXT_PUBLIC_USE_PREVIEW_IMAGES=false to disable remote photo fallback. Preview URLs and fonts need internet access. All local filenames are listed in IMAGE-GUIDE.md. The first five rooms shared one preview image in the source; they now have separate local paths.

## Scope
Original responsive sections, five-room selector and crossfade, amenity carousel, arches, three-beach collage, circular about section and footer retained. The source does not implement the seven-room layout, guest reviews, seven-circle orbit, seven-beach arc, pinned scrolling, or the image-based footer described on the mood board; those would be new development, not code migration. Contact information, room prices, hotel copy and other prototype claims from the source are not verified; replace before publishing. Social/contact destinations in the footer are placeholders pending verified details.

The generic Vite editor runtime and canvas editor placements are not part of the website; replaced by Next.js routes. Duplicate screens were consolidated rather than copied four times.

## Validation
Next.js 16.5.3 production build and TypeScript check passed. Rendered homepage HTML was checked for the expected sections and room data. Browser interaction testing could not be completed because the sandbox prevented starting the local server. No external images were downloaded or verified.
