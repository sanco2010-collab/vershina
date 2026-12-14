/**
 * Фон «небо степи»: солнце с лучами (как на флаге), горы Алатау вдали, степь и полоса орнамента.
 * Декоративный, без текста.
 */
export function Scene() {
  const rays = Array.from({ length: 32 }, (_, i) => i * (360 / 32))
  return (
    <svg className="scene" viewBox="0 0 400 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--sky-top)" />
          <stop offset="1" stopColor="var(--sky-low)" />
        </linearGradient>
      </defs>
      <rect width="400" height="600" fill="url(#sky)" />
      <g transform="translate(300 150)" fill="var(--sun)">
        {rays.map(a => (
          <path key={a} d="M-4 -62 L0 -84 L4 -62Z" transform={`rotate(${a})`} opacity=".85" />
        ))}
        <circle r="54" />
      </g>
      <path d="M-20 430 L40 360 L80 390 L140 300 L175 335 L215 280 L270 350 L320 320 L420 400 L420 600 L-20 600Z" fill="var(--hill1)" />
      <path d="M140 300 L158 322 L148 320 L140 330 L132 318Z M215 280 L232 302 L222 300 L214 310 L205 298Z" fill="#fff" opacity=".85" />
      <path d="M-20 500 Q100 450 200 480 T420 470 L420 600 L-20 600Z" fill="var(--hill2)" />
      <path d="M-20 560 Q120 530 230 548 T420 540 L420 600 L-20 600Z" fill="var(--hill3)" />
    </svg>
  )
}

/** Знак: золотое солнце над вершиной. */
export function Logo() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="12" r="7" fill="#ffc72c" />
      <path d="M2 29 L12 15 L16 20 L20 14 L30 29Z" fill="currentColor" />
    </svg>
  )
}

/** Замок: закрытый или открытый. */
export function Lock({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="lockico">
      <path d={open ? 'M7 11V7a5 5 0 0 1 9.6-2' : 'M7 11V7a5 5 0 0 1 10 0v4'} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="4" y="11" width="16" height="11" rx="3" fill="currentColor" />
      <circle cx="12" cy="16.5" r="1.8" fill="var(--gate-bg)" />
    </svg>
  )
}
