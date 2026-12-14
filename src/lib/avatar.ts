/**
 * Модель аватарки. Идея и рисунки — из версии сокомандника (конструктор персонажей).
 * id бывает трёх видов:
 *  - 'a1'…'a12' — старые готовые аватарки;
 *  - 'c:<персонаж>.<фон>.<тело>.<голова>.<лицо>.<шея>' — собранная в конструкторе;
 *  - 'p:data:image/…' — своё фото (квадрат 256×256, хранится только на этом устройстве).
 */
export const CHARS = ['blob', 'cat', 'robot', 'fox', 'bear', 'penguin'] as const
export const HATS = ['none', 'cap', 'bow', 'crown', 'party', 'phones', 'flower', 'ears'] as const
export const FACES = ['none', 'glasses', 'sun', 'blush'] as const
export const NECKS = ['none', 'scarf', 'tie', 'medal'] as const
export type Char = (typeof CHARS)[number]
export type Hat = (typeof HATS)[number]
export type Face = (typeof FACES)[number]
export type Neck = (typeof NECKS)[number]

export interface AvatarCfg {
  ch: Char
  bg: string // 6 hex без #
  body: string
  hat: Hat
  face: Face
  neck: Neck
}

export const BG_COLORS = ['3b2a7a', '1f4d6b', '5a1f4d', '2d3a7a', '4a2a14', '20364a', '123d34', '4b1b2a', 'ffc72c', 'ff6fb5', '5ee0c1', '7db8ff', 'e8e3ff', '1b1140']
export const BODY_COLORS = ['a78bfa', '5ee0c1', 'ff8fc8', '7db8ff', 'ffc72c', 'e8e3ff', 'c38bff', '8ef0a6', 'ff9e7a', 'ffd86b', 'f4b8ff', '9ad7ff', 'ff8a3d', '9c6b4a', '3a3f58', 'b8c2cc']

/** Старые 12 аватарок: персонаж blob + один аксессуар. */
const LEGACY: Record<string, [string, string, string]> = {
  a1: ['3b2a7a', 'a78bfa', 'none'],
  a2: ['1f4d6b', '5ee0c1', 'glasses'],
  a3: ['5a1f4d', 'ff8fc8', 'bow'],
  a4: ['2d3a7a', '7db8ff', 'cap'],
  a5: ['4a2a14', 'ffc72c', 'ears'],
  a6: ['20364a', 'e8e3ff', 'phones'],
  a7: ['3f1a6b', 'c38bff', 'crown'],
  a8: ['123d34', '8ef0a6', 'scarf'],
  a9: ['4b1b2a', 'ff9e7a', 'glasses'],
  a10: ['263159', 'ffd86b', 'phones'],
  a11: ['2a1d5e', 'f4b8ff', 'ears'],
  a12: ['173a5e', '9ad7ff', 'scarf'],
}
export const LEGACY_IDS = Object.keys(LEGACY)

export const TEMPLATES = [
  ...LEGACY_IDS,
  'c:cat.20364a.ffd86b.none.none.scarf',
  'c:cat.5a1f4d.e8e3ff.bow.none.none',
  'c:robot.123d34.b8c2cc.none.none.none',
  'c:robot.2d3a7a.7db8ff.phones.none.none',
  'c:fox.4a2a14.ff8a3d.none.glasses.none',
  'c:fox.1f4d6b.ff8a3d.flower.none.none',
  'c:bear.3b2a7a.9c6b4a.cap.none.none',
  'c:bear.4b1b2a.ffd86b.crown.none.medal',
  'c:penguin.7db8ff.3a3f58.party.none.none',
  'c:penguin.20364a.3a3f58.none.sun.scarf',
  'c:blob.ffc72c.c38bff.crown.sun.none',
  'c:cat.ff6fb5.f4b8ff.flower.blush.none',
]

const hex = (x: unknown, d: string) => (typeof x === 'string' && /^[0-9a-f]{6}$/i.test(x) ? x.toLowerCase() : d)
function pick<T extends string>(x: unknown, list: readonly T[], d: T): T {
  return list.includes(x as T) ? (x as T) : d
}

export const isPhoto = (id: unknown): boolean => typeof id === 'string' && /^p:data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(id)

export function parseAvatar(id: unknown): AvatarCfg {
  if (typeof id === 'string' && id.startsWith('c:')) {
    const [ch, bg, body, hat, face, neck] = id.slice(2).split('.')
    return {
      ch: pick(ch, CHARS, 'blob'),
      bg: hex(bg, '3b2a7a'),
      body: hex(body, 'a78bfa'),
      hat: pick(hat, HATS, 'none'),
      face: pick(face, FACES, 'none'),
      neck: pick(neck, NECKS, 'none'),
    }
  }
  const [bg, body, acc] = LEGACY[typeof id === 'string' ? id : ''] ?? LEGACY.a1
  return {
    ch: 'blob',
    bg,
    body,
    hat: pick(acc, HATS, 'none'),
    face: pick(acc, FACES, 'none'),
    neck: pick(acc, NECKS, 'none'),
  }
}

export const encodeAvatar = (c: AvatarCfg) => `c:${c.ch}.${c.bg}.${c.body}.${c.hat}.${c.face}.${c.neck}`

/** Фото не больше ~120 КБ, чтобы не забить localStorage. */
export const MAX_PHOTO_CHARS = 160_000

/** Можно ли сохранить такой id (для проверки сохранённых данных). */
export function validAvatar(id: unknown): id is string {
  if (typeof id !== 'string') return false
  if (id in LEGACY) return true
  if (id.startsWith('c:')) return encodeAvatar(parseAvatar(id)) === id
  return isPhoto(id) && id.length <= MAX_PHOTO_CHARS
}
