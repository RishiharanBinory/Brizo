type P = { className?: string }

// Hand-drawn line icons. They take their colour from the text colour (text-navy etc.).

/* ---------- Palm island ---------- */

// One palm leaf, drawn pointing right from (0, 0) with a drooping tip.
function Frond({ angle, size }: { angle: number; size: number }) {
  // Leaves that point left are mirrored so they droop downwards too.
  const pointsLeft = Math.cos((angle * Math.PI) / 180) < 0
  const transform = pointsLeft
    ? `scale(-1 1) rotate(${180 - angle}) scale(${size})`
    : `rotate(${angle}) scale(${size})`

  return (
    <g transform={transform}>
      <path d="M0 0C14-18 40-20 60-2C66 4 68 12 66 22C56 8 30 4 0 0Z" />
      <path d="M3-1C24-11 46-10 62 4" />
    </g>
  )
}

// A bunch of leaves around one point, with two coconuts underneath.
function Crown({ x, y, fronds }: { x: number; y: number; fronds: [number, number][] }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {fronds.map(([angle, size]) => (
        <Frond key={angle} angle={angle} size={size} />
      ))}
      <circle cx="-4" cy="6" r="3.4" />
      <circle cx="4" cy="7" r="3.4" />
    </g>
  )
}

// [angle, size] for each leaf
const LEFT_LEAVES: [number, number][] = [[-172, 0.9], [-138, 0.86], [-100, 0.66], [-62, 0.76], [-24, 0.86]]
const RIGHT_LEAVES: [number, number][] = [[-8, 0.9], [-42, 0.86], [-80, 0.66], [-118, 0.76], [-156, 0.86]]

// Little dots of sand on the island
const SAND = [[62, 153], [78, 150], [96, 149], [112, 151], [128, 149], [146, 151], [160, 154], [88, 156], [120, 157], [104, 153], [70, 158], [140, 157]]

export function PalmIsland({ className }: P) {
  return (
    <svg viewBox="0 26 220 172" className={className} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* trunks (outline + rings) */}
        <path d="M82 150C80 124 72 100 60 78M97 150C95 124 86 102 70 84M80.8 139.2L90.1 141.8M78.6 127.1L87.7 130M75.6 115.4L84.4 118.7M71.8 103.9L80.1 107.9M67.3 92.8L74.9 97.6" />
        <path d="M124 150C124 124 134 98 152 72M139 150C136 124 142 102 160 78M124.6 139.1L133.1 141.7M126.6 126.6L134.2 129.7M130.2 114.1L136.8 117.8M135.1 101.6L140.9 106.1M141.3 89.2L146.6 94.4" />

        <Crown x={66} y={80} fronds={LEFT_LEAVES} />
        <Crown x={158} y={74} fronds={RIGHT_LEAVES} />

        {/* island and waves */}
        <path d="M32 160C56 148 84 145 110 145S168 148 190 160" />
        <path d="M30 176C42 168 54 168 66 176S90 184 102 176 126 168 138 176 162 184 174 176 190 170 196 172" />
        <path d="M54 192C64 186 74 186 84 192S104 198 114 192 134 186 144 192" />
      </g>
      <g fill="currentColor">
        {SAND.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />
        ))}
      </g>
    </svg>
  )
}

/* ---------- Starfish ---------- */

// [x, y, radius] for every dot on the starfish
const STAR_DOTS = [[50, 30, 1.7], [50, 22, 1.6], [50, 14, 1.4], [45.4, 26, 1.2], [54.6, 26, 1.2], [46.6, 18, 1.2], [53.4, 18, 1.2], [69, 43.8, 1.7], [76.6, 41.3, 1.6], [84.2, 38.9, 1.4], [71.4, 38.2, 1.2], [74.2, 47, 1.2], [79.4, 36.9, 1.2], [81.5, 43.3, 1.2], [61.8, 66.2, 1.7], [66.5, 72.7, 1.6], [71.2, 79.1, 1.4], [67.8, 66.7, 1.2], [60.4, 72.1, 1.2], [71.6, 73.9, 1.2], [66.1, 77.9, 1.2], [38.2, 66.2, 1.7], [33.5, 72.7, 1.6], [28.8, 79.1, 1.4], [39.6, 72.1, 1.2], [32.2, 66.7, 1.2], [33.9, 77.9, 1.2], [28.4, 73.9, 1.2], [31, 43.8, 1.7], [23.4, 41.3, 1.6], [15.8, 38.9, 1.4], [25.8, 47, 1.2], [28.6, 38.2, 1.2], [18.5, 43.3, 1.2], [20.6, 36.9, 1.2], [55.3, 42.7, 1.3], [58.6, 52.8, 1.3], [50, 59, 1.3], [41.4, 52.8, 1.3], [44.7, 42.7, 1.3], [50, 50, 1.6]]

export function Starfish({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M50 7C58.5 7 57.1 29.2 62.3 33C67.6 36.8 88.3 28.6 90.9 36.7C93.5 44.8 72 50.3 70 56.5C68 62.7 82.2 79.8 75.3 84.8C68.4 89.8 56.5 71 50 71C43.5 71 31.6 89.8 24.7 84.8C17.8 79.8 32 62.7 30 56.5C28 50.3 6.5 44.8 9.1 36.7C11.7 28.6 32.4 36.8 37.7 33C42.9 29.2 41.5 7 50 7Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <g fill="currentColor">
        {STAR_DOTS.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
    </svg>
  )
}

/* ---------- Other doodles (unchanged) ---------- */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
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
