/**
 * Переход между экранами «шторкой»: два слоя поднимаются снизу и закрывают экран,
 * под ними меняется экран, потом слои уезжают вниз и открывают новый.
 * Идея и тайминги — из версии сокомандника. Уважает «уменьшить движение» в системе.
 */
const EASE = 'cubic-bezier(.76,0,.24,1)'
const DUR = 420
const GAP = 130
const SIGNS = ['x²', 'a²+b²=c²', 'y=mx+b', '√49=7', 'π', 'Δ', '∑', 'f(x)', '3/4', '∠A', '%', 'sin', '∞', 'n!', 'log', '2⁵']

type Phase = 'idle' | 'cover' | 'hold' | 'pop'
let phase: Phase = 'idle'
let inCallback = false
let queued: (() => void) | null = null

const reduced = () => {
  try {
    return matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}
const canAnimate = () => typeof document !== 'undefined' && typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function'
const frames = () => new Promise<void>(r => requestAnimationFrame(() => requestAnimationFrame(() => r())))
const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms))

function build() {
  const el = document.createElement('div')
  el.className = 'shtr'
  el.setAttribute('aria-hidden', 'true')
  const dark = document.createElement('div')
  dark.className = 'shtr-l shtr-dark'
  const light = document.createElement('div')
  light.className = 'shtr-l shtr-light'
  for (let i = 0; i < 9; i++) {
    const s = document.createElement('span')
    s.textContent = SIGNS[Math.floor(Math.random() * SIGNS.length)]
    s.style.left = `${6 + ((i * 37 + Math.random() * 14) % 86)}%`
    s.style.top = `${8 + ((i * 53 + Math.random() * 10) % 80)}%`
    s.style.transform = `rotate(${Math.round(Math.random() * 30 - 15)}deg)`
    light.append(s)
  }
  el.append(dark, light)
  document.body.appendChild(el)
  return { el, dark, light }
}

function slide(first: HTMLElement, second: HTMLElement, from: string, to: string) {
  const r = reduced()
  const o: KeyframeAnimationOptions = { duration: r ? 1 : DUR, easing: EASE, fill: 'forwards' }
  const kf = [{ transform: `translateY(${from})` }, { transform: `translateY(${to})` }]
  return Promise.all([first.animate(kf, o).finished, second.animate(kf, { ...o, delay: r ? 0 : GAP }).finished]).catch(() => undefined)
}

function runSafe(cb: () => void) {
  inCallback = true
  try {
    cb()
  } catch (e) {
    console.error(e)
  } finally {
    inCallback = false
  }
}

async function run(cb: () => void) {
  phase = 'cover'
  const t = build()
  try {
    await slide(t.dark, t.light, '100%', '0')
    runSafe(cb)
    phase = 'hold'
    await frames()
    await Promise.race([Promise.all([document.fonts?.ready, wait(140)]), wait(1200)])
    while (queued) {
      const q = queued
      queued = null
      runSafe(q)
      await frames()
    }
    phase = 'pop'
    await slide(t.light, t.dark, '0', '100%')
  } finally {
    t.el.remove()
    if (phase === 'pop' || phase === 'hold' || phase === 'cover') phase = 'idle'
  }
}

/** Сменить экран со шторкой. Вложенные вызовы выполняются сразу, вызовы во время анимации — в конце. */
export function transition(cb: () => void) {
  if (inCallback || !canAnimate()) return cb()
  if (phase === 'cover' || phase === 'hold') {
    queued = cb
    return
  }
  void run(cb)
}

/** Идёт ли сейчас анимация (для тестов и отладки). */
export const transitionPhase = () => phase
