/**
 * Аватарки, нарисованные кодом (SVG): 6 персонажей, цвета и аксессуары,
 * плюс своё фото. Рисунки персонажей — из версии сокомандника.
 */
import { useId, type ReactNode } from 'react'
import { isPhoto, parseAvatar, TEMPLATES, type AvatarCfg } from '../lib/avatar'

export const AVATAR_IDS = TEMPLATES
const D = '#1b1140'
const BLOB = 'M10 64 C10 40 18 18 32 18 C46 18 54 40 54 64Z'

const Eyes = () => (
  <>
    <circle cx="25" cy="38" r="4.2" fill={D} />
    <circle cx="39" cy="38" r="4.2" fill={D} />
    <circle cx="26.4" cy="36.6" r="1.4" fill="#fff" />
    <circle cx="40.4" cy="36.6" r="1.4" fill="#fff" />
  </>
)

function Character({ c }: { c: AvatarCfg }): ReactNode {
  const b = '#' + c.body
  switch (c.ch) {
    case 'cat':
      return (
        <>
          <path d="M13 30 L16 9 L29 20Z M51 30 L48 9 L35 20Z" fill={b} />
          <path d="M17 24 L18 14 L25 20Z M47 24 L46 14 L39 20Z" fill="#ff6fb5" opacity=".7" />
          <path d={BLOB} fill={b} />
          <Eyes />
          <path d="M30 43 L34 43 L32 45.5Z" fill="#ff6fb5" />
          <path d="M28.5 47 Q30.5 49.5 32 47 Q33.5 49.5 35.5 47" fill="none" stroke={D} strokeWidth="2" strokeLinecap="round" />
          <path d="M8 42 L20 44 M8 48 L20 47 M56 42 L44 44 M56 48 L44 47" stroke={D} strokeWidth="1.4" strokeLinecap="round" opacity=".6" />
        </>
      )
    case 'robot':
      return (
        <>
          <path d="M32 19 V11" stroke={D} strokeWidth="2.4" />
          <circle className="ava-led" cx="32" cy="9" r="3.4" fill="#ff6fb5" />
          <rect x="8" y="52" width="48" height="16" rx="8" fill={b} />
          <rect x="26" y="48" width="12" height="6" fill={b} opacity=".75" />
          <rect x="13" y="19" width="38" height="31" rx="9" fill={b} />
          <rect x="9" y="30" width="5" height="11" rx="2" fill={D} opacity=".55" />
          <rect x="50" y="30" width="5" height="11" rx="2" fill={D} opacity=".55" />
          <rect x="17" y="28" width="30" height="18" rx="6" fill={D} />
          <rect x="21" y="33" width="8" height="7" rx="2.5" fill="#5ee0c1" />
          <rect x="35" y="33" width="8" height="7" rx="2.5" fill="#5ee0c1" />
          <path d="M27 43.5 H37" stroke="#5ee0c1" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )
    case 'fox':
      return (
        <>
          <path d="M11 34 L13 7 L29 20Z M53 34 L51 7 L35 20Z" fill={b} />
          <path d="M16 26 L17 14 L25 20Z M48 26 L47 14 L39 20Z" fill={D} opacity=".55" />
          <path d={BLOB} fill={b} />
          <path d="M13 64 C13 52 20 42 32 49 C44 42 51 52 51 64Z" fill="#fff6ec" />
          <Eyes />
          <ellipse cx="32" cy="48" rx="3" ry="2.2" fill={D} />
          <path d="M28.5 52 Q32 55 35.5 52" fill="none" stroke={D} strokeWidth="2" strokeLinecap="round" />
        </>
      )
    case 'bear':
      return (
        <>
          <circle cx="17" cy="22" r="8" fill={b} />
          <circle cx="47" cy="22" r="8" fill={b} />
          <circle cx="17" cy="22" r="4" fill={D} opacity=".3" />
          <circle cx="47" cy="22" r="4" fill={D} opacity=".3" />
          <path d={BLOB} fill={b} />
          <Eyes />
          <ellipse cx="32" cy="48" rx="9" ry="7" fill="#fff" opacity=".55" />
          <ellipse cx="32" cy="45.5" rx="3.2" ry="2.3" fill={D} />
          <path d="M29 50 Q32 52.5 35 50" fill="none" stroke={D} strokeWidth="2" strokeLinecap="round" />
        </>
      )
    case 'penguin':
      return (
        <>
          <path d={BLOB} fill={b} />
          <path d="M15 64 C15 46 20 30 27 30 Q32 33 37 30 C44 30 49 46 49 64Z" fill="#fff" />
          <Eyes />
          <path d="M27.5 44 L36.5 44 L32 50Z" fill="#ffa630" />
          <circle cx="21" cy="46" r="2.6" fill="#ff6fb5" opacity=".45" />
          <circle cx="43" cy="46" r="2.6" fill="#ff6fb5" opacity=".45" />
        </>
      )
    default:
      return (
        <>
          <path d={BLOB} fill={b} />
          <Eyes />
          <path d="M27 47 Q32 51 37 47" fill="none" stroke={D} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="19" cy="45" r="3" fill="#ff6fb5" opacity=".45" />
          <circle cx="45" cy="45" r="3" fill="#ff6fb5" opacity=".45" />
        </>
      )
  }
}

const petals = [0, 72, 144, 216, 288].map(a => [44 + 5 * Math.cos((a * Math.PI) / 180), 17 + 5 * Math.sin((a * Math.PI) / 180)])

function Extras({ c }: { c: AvatarCfg }) {
  return (
    <>
      {c.face === 'blush' && (
        <g fill="#ff6fb5" opacity=".75">
          <ellipse cx="19" cy="45" rx="4" ry="2.6" />
          <ellipse cx="45" cy="45" rx="4" ry="2.6" />
        </g>
      )}
      {c.face === 'glasses' && (
        <g fill="none" stroke={D} strokeWidth="2.2">
          <circle cx="25" cy="38" r="7" />
          <circle cx="39" cy="38" r="7" />
          <path d="M32 38h0.1" />
        </g>
      )}
      {c.face === 'sun' && (
        <g>
          <path d="M16 33 H48 V36 C48 43 41 45 37 42 L32 37 L27 42 C23 45 16 43 16 36Z" fill={D} />
          <path d="M20 35.5 L24 35.5" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
        </g>
      )}
      {c.neck === 'scarf' && <path d="M14 54 Q32 62 50 54 L50 60 Q32 66 14 60Z M40 58 L44 64 L36 64Z" fill="#ff6fb5" />}
      {c.neck === 'tie' && <path d="M28 55 L36 55 L34 58 L37 64 L27 64 L30 58Z" fill="#ff6fb5" />}
      {c.neck === 'medal' && (
        <g>
          <path d="M24 52 L32 58 L40 52" fill="none" stroke="#5ee0c1" strokeWidth="2.4" />
          <circle cx="32" cy="59.5" r="4" fill="#ffc72c" stroke={D} strokeWidth="1" />
        </g>
      )}
      {c.hat === 'cap' && <path d="M14 27 C16 14 48 14 50 27 L58 29 L50 31 L14 31Z" fill="#ff6fb5" />}
      {c.hat === 'phones' && (
        <g>
          <path d="M14 36 C14 14 50 14 50 36" fill="none" stroke={D} strokeWidth="3.5" />
          <rect x="9" y="32" width="9" height="14" rx="4" fill="#ff6fb5" />
          <rect x="46" y="32" width="9" height="14" rx="4" fill="#ff6fb5" />
        </g>
      )}
      {c.hat === 'bow' && <path d="M32 20 L22 13 L22 27Z M32 20 L42 13 L42 27Z" fill="#ffc72c" />}
      {c.hat === 'crown' && <path d="M21 22 L21 10 L27 16 L32 8 L37 16 L43 10 L43 22Z" fill="#ffc72c" />}
      {c.hat === 'party' && (
        <g>
          <path d="M24 22 L32 3 L40 22Z" fill="#5ee0c1" />
          <path d="M27 15 L37 15 M25.5 19 L38.5 19" stroke="#ff6fb5" strokeWidth="2" />
          <circle cx="32" cy="4" r="3" fill="#ffc72c" />
        </g>
      )}
      {c.hat === 'flower' && (
        <g>
          {petals.map(([x, y], i) => (
            <circle key={i} cx={x.toFixed(2)} cy={y.toFixed(2)} r="3.6" fill="#ff6fb5" />
          ))}
          <circle cx="44" cy="17" r="3" fill="#ffc72c" />
        </g>
      )}
    </>
  )
}

export function Avatar({ id, size = 48, label }: { id: string; size?: number; label?: string }) {
  const clip = useId()
  if (isPhoto(id)) {
    return <img className="ava ava-photo" src={id.slice(2)} width={size} height={size} alt={label ?? ''} aria-hidden={label ? undefined : true} draggable={false} />
  }
  const c = parseAvatar(id)
  return (
    <svg className="ava" width={size} height={size} viewBox="0 0 64 64" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <clipPath id={clip}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <circle cx="32" cy="32" r="32" fill={'#' + c.bg} />
        {c.hat === 'ears' && (
          <g fill={'#' + c.body}>
            <path d="M14 26 L18 8 L28 20Z" />
            <path d="M50 26 L46 8 L36 20Z" />
          </g>
        )}
        <Character c={c} />
        <Extras c={c} />
      </g>
    </svg>
  )
}
