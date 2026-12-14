/** Тема оформления: тёмная (по умолчанию, «ночь над Алатау») или светлая. */
export type Theme = 'dark' | 'light'
const KEY = 'sat-app-theme'

export function loadTheme(): Theme {
  try {
    return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function applyTheme(t: Theme) {
  document.documentElement.dataset.theme = t
  try {
    localStorage.setItem(KEY, t)
  } catch {
    /* хранилище недоступно */
  }
}
