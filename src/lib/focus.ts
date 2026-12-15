/**
 * Таймер фокуса: 15/25/45 минут занятий без отвлечений.
 * Считается по времени окончания, поэтому идёт и во время урока, и при смене страниц.
 */
import { useSyncExternalStore } from 'react'

export const FOCUS_MINUTES = [15, 25, 45] as const
const KEY = 'sat-app-focus'

export interface FocusState {
  /** Время окончания (мс) или 0, если таймер не идёт. */
  endsAt: number
  /** Осталось мс, если на паузе. */
  pausedLeft: number
  minutes: number
  /** Сколько фокус-сессий завершено сегодня. */
  doneDay: string
  doneCount: number
}

const idle: FocusState = { endsAt: 0, pausedLeft: 0, minutes: 25, doneDay: '', doneCount: 0 }
const subs = new Set<() => void>()

function load(): FocusState {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || '{}')
    return { ...idle, ...o }
  } catch {
    return idle
  }
}
let state: FocusState = typeof localStorage === 'undefined' ? idle : load()

function set(s: FocusState) {
  state = s
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    /* ignore */
  }
  subs.forEach(f => f())
}

const today = () => new Date().toDateString()

export const focusLeft = (s: FocusState, now = Date.now()) => (s.endsAt ? Math.max(0, s.endsAt - now) : s.pausedLeft)
export const focusRunning = (s: FocusState) => s.endsAt > 0
export const focusActive = (s: FocusState) => s.endsAt > 0 || s.pausedLeft > 0
export const doneToday = (s: FocusState) => (s.doneDay === today() ? s.doneCount : 0)

export const focus = {
  start(minutes: number, now = Date.now()) {
    set({ ...state, minutes, endsAt: now + minutes * 60_000, pausedLeft: 0 })
  },
  pause(now = Date.now()) {
    if (state.endsAt) set({ ...state, pausedLeft: Math.max(0, state.endsAt - now), endsAt: 0 })
  },
  resume(now = Date.now()) {
    if (!state.endsAt && state.pausedLeft) set({ ...state, endsAt: now + state.pausedLeft, pausedLeft: 0 })
  },
  stop() {
    set({ ...state, endsAt: 0, pausedLeft: 0 })
  },
  /** Вызывается тикером: если время вышло — засчитать и вернуть true. */
  check(now = Date.now()): boolean {
    if (!state.endsAt || state.endsAt > now) return false
    const d = today()
    set({ ...state, endsAt: 0, pausedLeft: 0, doneDay: d, doneCount: (state.doneDay === d ? state.doneCount : 0) + 1 })
    return true
  },
}

export function useFocus(): FocusState {
  return useSyncExternalStore(
    f => {
      subs.add(f)
      return () => subs.delete(f)
    },
    () => state,
    () => state,
  )
}

/** Короткий мягкий сигнал окончания (WebAudio, без файлов). */
export function chime() {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new AC()
    ;[660, 880, 1320].forEach((f, i) => {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.frequency.value = f
      o.type = 'sine'
      const t = ctx.currentTime + i * 0.18
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5)
      o.connect(g).connect(ctx.destination)
      o.start(t)
      o.stop(t + 0.55)
    })
    setTimeout(() => ctx.close(), 1500)
  } catch {
    /* звук недоступен */
  }
}
