import { useSkin } from '../lib/skin'

/**
 * Фон «небо степи»: солнце с лучами (как на флаге), горы Алатау вдали, степь и полоса орнамента.
 * Декоративный, без текста.
 */
export function Scene() {
  return useSkin() === 'nb' ? <NbScene /> : <NightScene />
}

function NightScene() {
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
  if (useSkin() === 'nb') return <NbLogo />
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

/* ===== Рисунки для стиля «Тетрадь в клетку» (из версии сокомандника) ===== */

/** Логотип-тетрадь: парабола, на вершине флажок. */
export function NbLogo() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="nblogo">
      <path d="M3 30 Q16 -6 29 30" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M16 12 V3 L23 5.5 L16 8" fill="#ffc72c" stroke="#ffc72c" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="16" cy="12" r="3.6" fill="#ffc72c" />
    </svg>
  )
}

const SCENE_F: [string, number, number, number][] = [
  ['y = −x² + 4', 40, 90, -6],
  ['a² + b² = c²', 250, 70, 4],
  ['Δ = b² − 4ac', 30, 250, -3],
  ['√49 = 7', 300, 230, 7],
  ['π ≈ 3.14', 180, 40, -2],
  ['sin 30° = ½', 40, 170, 3],
  ['x = −b / 2a', 250, 150, -4],
]

/** Большая сцена для входа: вершина параболы с флажком и формулы. */
export function NbScene() {
  return (
    <svg className="scene nbscene" viewBox="0 0 400 600" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g className="nbs-ax">
        <path d="M20 520 H390 M380 512 L392 520 L380 528" />
        <path d="M200 590 V300 M192 312 L200 298 L208 312" />
      </g>
      <path className="nbs-curve" d="M40 600 Q200 120 360 600" pathLength={1} />
      <path className="nbs-trail" d="M40 600 Q120 360 200 360" transform="translate(-6 -16)" />
      <g className="nbs-flag">
        <path d="M200 360 V318" strokeWidth="3" />
        <path d="M200 318 L226 326 L200 334Z" className="f" />
        <circle cx="200" cy="360" r="7" className="f" />
      </g>
      <text x="176" y="404" className="nbs-lab">
        (h, k)
      </text>
      {SCENE_F.map(([s, x, y, r], i) => (
        <text key={i} x={x} y={y} transform={`rotate(${r} ${x} ${y})`} className="nbs-f" style={{ animationDelay: `${0.15 * i}s` }}>
          {s}
        </text>
      ))}
    </svg>
  )
}

/** Рисунок на главной вместо созвездия: парабола y = −x² + 4 с вершиной (0, 4). */
export function NbDoodle() {
  return (
    <svg className="constel nbdood" viewBox="290 14 310 246" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <g className="nbs-ax">
        <path d="M300 220 H590 M582 214 L592 220 L582 226" />
        <path d="M445 250 V30 M439 40 L445 28 L451 40" />
      </g>
      <g className="nbs-tick">
        {[-3, -2, -1, 1, 2, 3].map(k => (
          <path key={k} d={`M${445 + k * 40} 216 v8`} />
        ))}
      </g>
      <path className="nbs-curve" d="M335 250 Q445 -40 555 250" pathLength={1} />
      <path className="nbs-dash" d="M445 105 V220 M445 105 H300" />
      <g className="nbs-flag">
        <path d="M445 105 V70" strokeWidth="2.5" />
        <path d="M445 70 L466 77 L445 84Z" className="f" />
        <circle cx="445" cy="105" r="6" className="f" />
      </g>
      <text x="312" y="98" className="nbs-f">
        y = −x² + 4
      </text>
      <text x="470" y="118" className="nbs-lab">
        (0, 4)
      </text>
    </svg>
  )
}
