/**
 * Стиль оформления: «Ночь над Алатау» (по умолчанию) или «Тетрадь в клетку»
 * (стиль из версии сокомандника: клетка, рукописные заголовки, обложка-меню).
 */
import { useSyncExternalStore } from 'react'

export type Skin = 'night' | 'nb'
const KEY = 'sat-app-skin'
const subs = new Set<() => void>()

export function loadSkin(): Skin {
  try {
    return localStorage.getItem(KEY) === 'nb' ? 'nb' : 'night'
  } catch {
    return 'night'
  }
}

let current: Skin = typeof localStorage === 'undefined' ? 'night' : loadSkin()

export function applySkin(s: Skin) {
  current = s
  if (typeof document !== 'undefined') {
    if (s === 'nb') document.documentElement.dataset.skin = 'nb'
    else delete document.documentElement.dataset.skin
  }
  try {
    localStorage.setItem(KEY, s)
  } catch {
    /* хранилище недоступно */
  }
  subs.forEach(f => f())
}

export function useSkin(): Skin {
  return useSyncExternalStore(
    f => {
      subs.add(f)
      return () => subs.delete(f)
    },
    () => current,
    () => current,
  )
}
