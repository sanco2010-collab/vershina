import { beforeEach, expect, it } from 'vitest'
import { LEGACY_PROGRESS_KEY, logIn, progressKey, signUp, type AccountStore } from './accounts'

const mem = new Map<string, string>()
beforeEach(() => {
  mem.clear()
  ;(globalThis as { localStorage?: unknown }).localStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, v),
    removeItem: (k: string) => void mem.delete(k),
  }
})
const empty: AccountStore = { accounts: [], currentId: null, lang: 'ru' }

it('регистрация проверяет имя, email и повторы', () => {
  expect(signUp(empty, '', 'a@b.kz', 9).error).toBe('errName')
  expect(signUp(empty, 'Ая', 'nope', 9).error).toBe('errEmail')
  const { store } = signUp(empty, 'Ая', ' A@B.kz ', 9)
  expect(store.accounts[0].email).toBe('a@b.kz')
  expect(store.currentId).toBe(store.accounts[0].id)
  expect(signUp(store, 'Другой', 'a@b.kz', 8).error).toBe('errExists')
})

it('вход по email, неизвестный email — ошибка', () => {
  const { store } = signUp(empty, 'Ая', 'a@b.kz', 9)
  const out = { ...store, currentId: null }
  expect(logIn(out, 'x@y.kz').error).toBe('errNotFound')
  expect(logIn(out, 'A@B.KZ').store.currentId).toBe(store.accounts[0].id)
})

it('первый аккаунт забирает старый прогресс', () => {
  mem.set(LEGACY_PROGRESS_KEY, '{"xp":50}')
  const { store } = signUp(empty, 'Ая', 'a@b.kz', 9)
  expect(mem.get(progressKey(store.accounts[0].id))).toBe('{"xp":50}')
})
