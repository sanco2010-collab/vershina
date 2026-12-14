import { BANK, UNITS } from '../content'
import { rng } from '../content/gen/util'
import { questionB, satSection, thetaToScore } from './ability'
import { DOMAINS } from './analytics'
import { ask } from './sessions'
import type { AskedQuestion, MockKind, Route, SatTrack, SectionResult } from './types'
export type { MockKind, MockResult, Route, SectionResult } from './types'

/**
 * Пробник SAT в формате цифрового экзамена (Bluebook):
 * два раздела (сначала Reading & Writing, потом Math), в каждом два модуля.
 * Второй модуль зависит от первого: справился хорошо — модуль труднее (и выше потолок балла).
 * Во время модуля ответы не проверяются, можно возвращаться и отмечать вопросы.
 */


/** Настоящий цифровой SAT: R&W 27 вопросов / 32 мин, Math 22 вопроса / 35 мин на модуль. */
export const MODULE: Record<SatTrack, { n: number; minutes: number }> = {
  r: { n: 27, minutes: 32 },
  m: { n: 22, minutes: 35 },
}
export const BREAK_MINUTES = 10
/** Порог перехода на трудный второй модуль. */
export const HARD_CUTOFF = 0.6

export const mockSections = (k: MockKind): SatTrack[] => (k === 'm' ? ['m'] : k === 'r' ? ['r'] : ['r', 'm'])

/** Размер модуля для варианта пробника (короткий — половина вопросов и времени). */
export function moduleSize(k: MockKind, sec: SatTrack) {
  const m = MODULE[sec]
  return k === 'half' ? { n: Math.ceil(m.n / 2), minutes: Math.ceil(m.minutes / 2) } : m
}

/** Сколько минут длится весь пробник (без перерыва). */
export const mockMinutes = (k: MockKind) => mockSections(k).reduce((s, sec) => s + 2 * moduleSize(k, sec).minutes, 0)
export const mockQuestions = (k: MockKind) => mockSections(k).reduce((s, sec) => s + 2 * moduleSize(k, sec).n, 0)

/** Доли этапов тем (1 база, 2 уровень SAT, 3 продвинутый) в модуле. */
const MIX: Record<Route, [number, number, number]> = {
  mix: [0.35, 0.45, 0.2],
  hard: [0.1, 0.45, 0.45],
  easy: [0.6, 0.4, 0],
}

const DOMAIN_ORDER = new Map(DOMAINS.flatMap((d, i) => d.units.map(u => [u, i] as const)))

/**
 * Собрать модуль: нужное число вопросов раздела по долям сложности,
 * темы чередуются, чтобы были покрыты все домены. Вопросы из `used` не повторяются.
 */
export function buildModule(sec: SatTrack, n: number, route: Route, used: Set<string>, seed: number): AskedQuestion[] {
  const r = rng(seed)
  // карточки слов (перевод на русский) — не формат SAT, в пробник не берём
  const pool = BANK.filter(b => b.track !== 'v' && satSection(b.track) === sec && !used.has(b.q.id))
  const byStage = [1, 2, 3].map(st => pool.filter(b => b.level === st))
  const want = MIX[route].map(f => Math.round(f * n))
  // поправка округления и нехватки вопросов этапа
  while (want.reduce((a, b) => a + b, 0) < n) want[1]++
  while (want.reduce((a, b) => a + b, 0) > n) want[want.indexOf(Math.max(...want))]--
  const picked: typeof pool = []
  for (let i = 0; i < 3; i++) {
    // по темам: перемешанные очереди, берём по кругу
    const units = new Map<string, typeof pool>()
    for (const b of byStage[i]) {
      const id = UNITS[b.track][b.unitIndex].id
      units.set(id, [...(units.get(id) ?? []), b])
    }
    const queues = [...units.values()].map(q => q.map(x => ({ x, k: r.next() })).sort((a, b) => a.k - b.k).map(y => y.x))
    queues.sort(() => r.next() - 0.5)
    let got = 0
    let guard = 0
    while (got < want[i] && queues.some(q => q.length) && guard++ < 10000) {
      for (const q of queues) {
        if (got >= want[i]) break
        const b = q.shift()
        if (!b) continue
        picked.push(b)
        got++
      }
    }
    // не хватило вопросов этого этапа — добираем из соседнего
    if (got < want[i] && i < 2) want[i + 1] += want[i] - got
  }
  // добор, если всё равно мало (маленький банк)
  for (const b of pool) {
    if (picked.length >= n) break
    if (!picked.includes(b)) picked.push(b)
  }
  picked.forEach(b => used.add(b.q.id))
  // порядок как на экзамене: R&W по доменам, Math от лёгкого к трудному
  const key = (b: (typeof pool)[number]) =>
    sec === 'r' ? (DOMAIN_ORDER.get(UNITS[b.track][b.unitIndex].id) ?? 9) * 10 + b.level : questionB(UNITS[b.track][b.unitIndex], b.q.diff)
  return picked
    .slice(0, n)
    .sort((a, b) => key(a) - key(b))
    .map(b => ask(b.q, b.track, b.unitIndex))
}

/** Маршрут второго модуля по результату первого. */
export const routeAfter = (correct: number, n: number): Route => (n && correct / n >= HARD_CUTOFF ? 'hard' : 'easy')

export interface ItemResult {
  b: number
  ok: boolean
}

/**
 * Оценка уровня по всем ответам раздела (EAP: среднее апостериорное при нормальном априорном распределении).
 * Возвращает θ и его стандартную ошибку.
 */
export function estimateTheta(items: ItemResult[]): { theta: number; se: number } {
  let sw = 0,
    st = 0,
    st2 = 0
  for (let th = -5; th <= 5.0001; th += 0.05) {
    let lw = -(th * th) / (2 * 1.5 * 1.5)
    for (const it of items) {
      const p = 1 / (1 + Math.exp(it.b - th))
      lw += Math.log(it.ok ? p : 1 - p)
    }
    const w = Math.exp(lw)
    sw += w
    st += w * th
    st2 += w * th * th
  }
  const theta = st / sw
  return { theta, se: Math.sqrt(Math.max(st2 / sw - theta * theta, 0.0001)) }
}

/** Балл раздела 200–800. Безошибочный раздел с трудным вторым модулем — 800, как на настоящем экзамене. */
export function sectionResult(items: ItemResult[], mod: [number, number], route: Route): SectionResult {
  const ok = items.filter(i => i.ok).length
  const { theta, se } = estimateTheta(items)
  let score = thetaToScore(theta)
  if (ok === items.length && route === 'hard') score = 800
  // лёгкий второй модуль ограничивает потолок (как в адаптивном SAT)
  if (route === 'easy') score = Math.min(score, 650)
  return {
    score,
    lo: Math.max(200, Math.min(score, thetaToScore(theta - se))),
    hi: Math.min(route === 'easy' ? 650 : 800, Math.max(score, ok === items.length && route === 'hard' ? 800 : thetaToScore(theta + se))),
    ok,
    n: items.length,
    route,
    mod,
  }
}

