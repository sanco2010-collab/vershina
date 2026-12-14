import { UNITS, TRACKS, allQuestions, findQuestion, readyUnits } from '../content'
import { dueMistakes, similarQuestion } from './mistakes'
import { rng } from '../content/gen/util'
import type { AskedQuestion, Card, Progress, Question, SatTrack, Track } from './types'

export type SessionKind = 'lesson' | 'placement' | 'check' | 'practice' | 'review'

export interface Session {
  kind: SessionKind
  track?: Track
  unitIndex?: number
  /** Какие разделы проверяются (для теста уровня и проверки). */
  tracks?: SatTrack[]
  cards: Card[]
  questions: AskedQuestion[]
}

const shuffle = <T,>(a: T[]): T[] => {
  const b = a.slice()
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

export const ask = (q: Question, track: Track, unitIndex: number): AskedQuestion => ({
  ...q,
  track,
  unitIndex,
  order: shuffle(q.choices.map((_, i) => i)),
})

export function lessonSession(track: Track, unitIndex: number): Session {
  const u = UNITS[track][unitIndex]
  return { kind: 'lesson', track, unitIndex, cards: u.cards, questions: u.practice.map(q => ask(q, track, unitIndex)) }
}

/**
 * Тест уровня (адаптивный). По каждому разделу ищем границу «знаю / не знаю» двоичным поиском по темам:
 * берём тему посередине и задаём 2 вопроса. Оба верно — тема и всё, что проще, известны, идём к трудным;
 * иначе — к лёгким. Около 6–8 вопросов на раздел вместо вопроса по каждой теме.
 * Вопросы добавляются по ходу теста (см. nextQuestion).
 */
export const PROBE_SIZE = 2
export const PLACEMENT_MAX = 16

export function placementSession(): Session {
  const s: Session = { kind: 'placement', tracks: TRACKS, cards: [], questions: [] }
  const first = placementProbe(s, [])
  if (first) s.questions.push(...first)
  return s
}

interface Search {
  lo: number
  hi: number
}

/** Состояние поиска по разделу по уже данным ответам. */
export function placementSearch(s: Session, answers: boolean[], t: SatTrack): Search {
  const n = readyUnits(t).length
  let lo = 0
  let hi = n
  const qs = s.questions.map((q, i) => ({ q, ok: answers[i] })).filter(x => x.q.track === t)
  for (let i = 0; i + PROBE_SIZE <= qs.length; i += PROBE_SIZE) {
    const group = qs.slice(i, i + PROBE_SIZE)
    if (group.some(x => x.ok === undefined)) break
    const unit = readyUnits(t).indexOf(UNITS[t][group[0].q.unitIndex])
    if (group.every(x => x.ok)) lo = Math.max(lo, unit + 1)
    else hi = Math.min(hi, unit)
  }
  return { lo, hi }
}

/** Сколько тем раздела ученик уже знает по тесту уровня. */
export const placementKnown = (s: Session, answers: boolean[], t: SatTrack) => placementSearch(s, answers, t).lo

/** Следующая пара вопросов теста уровня или null, если раздел (и весь тест) пройден. */
function placementProbe(s: Session, answers: boolean[]): AskedQuestion[] | null {
  for (const t of TRACKS) {
    const { lo, hi } = placementSearch(s, answers, t)
    if (lo >= hi) continue
    const mid = Math.floor((lo + hi) / 2)
    const u = readyUnits(t)[mid]
    const unitIndex = UNITS[t].indexOf(u)
    const used = new Set(s.questions.map(q => q.id))
    const pool = shuffle(allQuestions(u).filter(q => !used.has(q.id)))
    const pick = [...pool.filter(q => (q.diff ?? 2) === 2), ...pool.filter(q => (q.diff ?? 2) !== 2)].slice(0, PROBE_SIZE)
    return pick.map(q => ask(q, t, unitIndex))
  }
  return null
}

/** Проверка уровня по выбранным разделам: по 1 случайному вопросу из каждого готового юнита. */
export function checkSession(tracks: SatTrack[] = TRACKS): Session {
  const perUnit = 1
  const questions = tracks.flatMap(t =>
    readyUnits(t).flatMap((u, i) => shuffle(allQuestions(u)).slice(0, perUnit).map(q => ask(q, t, i))),
  )
  return { kind: 'check', tracks, cards: [], questions }
}

/** Тренировка из банка заданий: выбранные вопросы по id (неизвестные id пропускаются). */
export function practiceSession(ids: string[]): Session {
  const questions = ids.flatMap(id => {
    const b = findQuestion(id)
    return b ? [ask(b.q, b.track, b.unitIndex)] : []
  })
  return { kind: 'practice', cards: [], questions }
}

/**
 * Повтор ошибок (Smart Mistake Bank): по каждой ошибке, срок которой наступил, — похожее задание
 * (другой вариант того же шаблона). До 15 заданий за раз.
 */
export function reviewSession(p: Progress, now = new Date(), keys?: string[]): Session {
  const due = (keys ?? dueMistakes(p, now)).slice(0, 15)
  const seed = now.getDate() + now.getMonth() * 31
  const questions = shuffle(due).flatMap((key, i) => {
    const b = findQuestion(similarQuestion(key, seed + i))
    return b ? [{ ...ask(b.q, b.track, b.unitIndex), reviewOf: key }] : []
  })
  return { kind: 'review', cards: [], questions }
}

/** Ответы по разделу; пропущенные вопросы (в тесте уровня после ошибки) не входят. */
export const resultsFor = (s: Session, answers: boolean[], t: SatTrack) =>
  s.questions.flatMap((q, i) => (q.track === t && answers[i] !== undefined ? [answers[i]] : []))

/** Сколько всего вопросов раздела в тесте (вместе с пропущенными). */
export const trackTotal = (s: Session, t: SatTrack) => s.questions.filter(q => q.track === t).length

/**
 * Следующий вопрос. В тесте уровня после первой ошибки остальные вопросы этого раздела
 * пропускаются: старт всё равно с первой ошибки, а тест становится короче.
 */
export function nextQuestion(s: Session, answers: boolean[], from: number): number {
  if (from + 1 < s.questions.length) return from + 1
  if (s.kind !== 'placement') return -1
  // Адаптивный тест: следующая пара вопросов появляется, когда ответы на предыдущую уже есть.
  const more = placementProbe(s, answers)
  if (!more || !more.length) return -1
  s.questions.push(...more)
  return from + 1
}

/** Ответы, сгруппированные по юнитам раздела. */
export const resultsByUnit = (s: Session, answers: boolean[], t: SatTrack) => {
  const out: boolean[][] = readyUnits(t).map(() => [])
  s.questions.forEach((q, i) => {
    if (q.track === t && answers[i] !== undefined) out[q.unitIndex].push(answers[i])
  })
  return out
}

/** Тренировка слабой темы: до 10 заданий темы, сначала те, что ученик ещё не решал или решал неверно. */
export function topicDrill(p: Progress, track: Track, unitIndex: number, size = 10, seed = Date.now()): Session {
  const u = UNITS[track][unitIndex]
  const lastOk = new Map<string, boolean>()
  for (const e of p.log) lastOk.set(e.q, e.ok)
  const rand = rng(seed)
  const pool = allQuestions(u)
    .map(q => ({ q, w: (lastOk.get(q.id) === true ? 2 : lastOk.has(q.id) ? 0 : 1) + rand.next() }))
    .sort((a, b) => a.w - b.w)
    .slice(0, size)
  return { kind: 'practice', cards: [], questions: pool.map(x => ask(x.q, track, unitIndex)) }
}

/** «Слова в контексте»: 10 заданий из наборов слов, которые ученик уже начал учить (или из первого набора). */
export function vocabQuiz(p: Progress, size = 10): Session {
  const started = new Set(Object.keys(p.words))
  let units = UNITS.v.map((u, i) => ({ u, i })).filter(({ u }) => u.cards.some(c => started.has(c.title)))
  if (!units.length) units = [{ u: UNITS.v[0], i: 0 }]
  const pool = units.flatMap(({ u, i }) => allQuestions(u).map(q => ({ q, i })))
  const picked = shuffle(pool).slice(0, size)
  return { kind: 'practice', cards: [], questions: picked.map(x => ask(x.q, 'v', x.i)) }
}

/** «Похожие задания» от репетитора: до 3 вариантов того же шаблона (или той же темы). */
export function similarSession(qid: string, size = 3, seed = Date.now()): Session {
  const ids = new Set<string>()
  for (let k = 0; k < size * 4 && ids.size < size; k++) {
    const id = similarQuestion(qid, seed + k * 7919)
    if (id !== qid) ids.add(id)
  }
  return practiceSession([...ids])
}
