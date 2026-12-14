/**
 * Свои аватарки: круглый «дух вершины» с разными цветами и аксессуарами.
 * Нарисованы кодом (SVG), без чужих картинок.
 */
type Acc = 'none' | 'glasses' | 'cap' | 'phones' | 'bow' | 'ears' | 'crown' | 'scarf'
interface Look {
  bg: string
  body: string
  acc: Acc
}

export const AVATARS: Record<string, Look> = {
  a1: { bg: '#3b2a7a', body: '#a78bfa', acc: 'none' },
  a2: { bg: '#1f4d6b', body: '#5ee0c1', acc: 'glasses' },
  a3: { bg: '#5a1f4d', body: '#ff8fc8', acc: 'bow' },
  a4: { bg: '#2d3a7a', body: '#7db8ff', acc: 'cap' },
  a5: { bg: '#4a2a14', body: '#ffc72c', acc: 'ears' },
  a6: { bg: '#20364a', body: '#e8e3ff', acc: 'phones' },
  a7: { bg: '#3f1a6b', body: '#c38bff', acc: 'crown' },
  a8: { bg: '#123d34', body: '#8ef0a6', acc: 'scarf' },
  a9: { bg: '#4b1b2a', body: '#ff9e7a', acc: 'glasses' },
  a10: { bg: '#263159', body: '#ffd86b', acc: 'phones' },
  a11: { bg: '#2a1d5e', body: '#f4b8ff', acc: 'ears' },
  a12: { bg: '#173a5e', body: '#9ad7ff', acc: 'scarf' },
}

export const AVATAR_IDS = Object.keys(AVATARS)

export function Avatar({ id, size = 48, label }: { id: string; size?: number; label?: string }) {
  const a = AVATARS[id] ?? AVATARS.a1
  return (
    <svg className="ava" width={size} height={size} viewBox="0 0 64 64" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <circle cx="32" cy="32" r="32" fill={a.bg} />
      {a.acc === 'ears' && (
        <g fill={a.body}>
          <path d="M14 26 L18 8 L28 20Z" />
          <path d="M50 26 L46 8 L36 20Z" />
        </g>
      )}
      <path d="M10 64 C10 40 18 18 32 18 C46 18 54 40 54 64Z" fill={a.body} />
      <circle cx="25" cy="38" r="4.2" fill="#1b1140" />
      <circle cx="39" cy="38" r="4.2" fill="#1b1140" />
      <circle cx="26.4" cy="36.6" r="1.4" fill="#fff" />
      <circle cx="40.4" cy="36.6" r="1.4" fill="#fff" />
      <path d="M27 47 Q32 51 37 47" fill="none" stroke="#1b1140" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="19" cy="45" r="3" fill="#ff6fb5" opacity=".45" />
      <circle cx="45" cy="45" r="3" fill="#ff6fb5" opacity=".45" />
      {a.acc === 'glasses' && (
        <g fill="none" stroke="#1b1140" strokeWidth="2.2">
          <circle cx="25" cy="38" r="7" />
          <circle cx="39" cy="38" r="7" />
          <path d="M32 38h0.1" />
        </g>
      )}
      {a.acc === 'cap' && <path d="M14 27 C16 14 48 14 50 27 L58 29 L50 31 L14 31Z" fill="#ff6fb5" />}
      {a.acc === 'phones' && (
        <g>
          <path d="M14 36 C14 14 50 14 50 36" fill="none" stroke="#1b1140" strokeWidth="3.5" />
          <rect x="9" y="32" width="9" height="14" rx="4" fill="#ff6fb5" />
          <rect x="46" y="32" width="9" height="14" rx="4" fill="#ff6fb5" />
        </g>
      )}
      {a.acc === 'bow' && <path d="M32 20 L22 13 L22 27Z M32 20 L42 13 L42 27Z" fill="#ffc72c" />}
      {a.acc === 'crown' && <path d="M21 22 L21 10 L27 16 L32 8 L37 16 L43 10 L43 22Z" fill="#ffc72c" />}
      {a.acc === 'scarf' && <path d="M14 54 Q32 62 50 54 L50 60 Q32 66 14 60Z M40 58 L44 64 L36 64Z" fill="#ff6fb5" />}
    </svg>
  )
}
