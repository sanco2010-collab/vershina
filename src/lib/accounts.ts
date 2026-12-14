import type { Lang } from '../i18n'

/**
 * Локальные аккаунты: хранятся только в браузере этого устройства, без пароля.
 * Когда появится сервер (например, Supabase), этот модуль заменится настоящей регистрацией.
 */
export interface Account {
  id: string
  name: string
  email: string
  /** 5–11 или 12 («уже окончил школу»). */
  grade: number
  createdAt: string
}

export interface AccountStore {
  accounts: Account[]
  currentId: string | null
  lang: Lang
}

const KEY = 'sat-app-accounts-v1'
/** Прогресс до появления аккаунтов: переходит к первому созданному аккаунту. */
export const LEGACY_PROGRESS_KEY = 'sat-app-progress-v1'
export const progressKey = (accountId: string) => `sat-app-progress-v1:${accountId}`

export const normEmail = (e: string) => e.trim().toLowerCase()
export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim())

const guessLang = (): Lang => {
  const l = (typeof navigator !== 'undefined' ? navigator.language : 'ru').toLowerCase()
  return l.startsWith('kk') ? 'kk' : l.startsWith('en') ? 'en' : 'ru'
}

export function loadAccounts(): AccountStore {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (o && Array.isArray(o.accounts)) {
      return {
        accounts: o.accounts,
        currentId: o.accounts.some((a: Account) => a.id === o.currentId) ? o.currentId : null,
        lang: ['kk', 'ru', 'en'].includes(o.lang) ? o.lang : guessLang(),
      }
    }
  } catch {
    /* повреждённые данные — начинаем заново */
  }
  return { accounts: [], currentId: null, lang: guessLang() }
}

export function saveAccounts(s: AccountStore) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    /* хранилище недоступно */
  }
}

export type SignUpError = 'errName' | 'errEmail' | 'errExists'

export function signUp(s: AccountStore, name: string, email: string, grade: number): { store: AccountStore; error?: SignUpError } {
  if (!name.trim()) return { store: s, error: 'errName' }
  if (!validEmail(email)) return { store: s, error: 'errEmail' }
  if (s.accounts.some(a => a.email === normEmail(email))) return { store: s, error: 'errExists' }
  const id = `a${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
  const account: Account = { id, name: name.trim(), email: normEmail(email), grade, createdAt: new Date().toISOString() }
  // Самый первый аккаунт забирает прогресс, сохранённый до появления аккаунтов.
  if (s.accounts.length === 0) {
    try {
      const legacy = localStorage.getItem(LEGACY_PROGRESS_KEY)
      if (legacy) localStorage.setItem(progressKey(id), legacy)
    } catch {
      /* ничего страшного */
    }
  }
  return { store: { ...s, accounts: [...s.accounts, account], currentId: id } }
}

export function logIn(s: AccountStore, email: string): { store: AccountStore; error?: 'errEmail' | 'errNotFound' } {
  if (!validEmail(email)) return { store: s, error: 'errEmail' }
  const a = s.accounts.find(x => x.email === normEmail(email))
  if (!a) return { store: s, error: 'errNotFound' }
  return { store: { ...s, currentId: a.id } }
}
