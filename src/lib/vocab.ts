import { WORDS, type DeckWord } from '../content/vocab'
import { dayString } from './dates'
import type { Progress, WordState } from './types'

/**
 * Vocabulary 2.0: интервальное повторение слов (карточки «помню / трудно / не помню»).
 * Ступени 0..6, интервалы в днях; слово «выучено» со ступени 4 (повтор через 2+ недели).
 */

export const WORD_INTERVALS = [0, 1, 3, 7, 14, 30, 60]
export const KNOWN_BOX = 4
export const NEW_PER_DAY = 10

export type Grade = 'again' | 'hard' | 'good'

const addDays = (now: Date, n: number) => {
  const d = new Date(now)
  d.setDate(d.getDate() + n)
  return dayString(d)
}

export function gradeWord(prev: WordState | undefined, g: Grade, now = new Date()): WordState {
  const today = dayString(now)
  const base: WordState = prev ?? { box: 0, due: today, reps: 0, lapses: 0, first: today, last: today }
  let box = base.box
  let due: string
  if (g === 'again') {
    box = 0
    due = today
  } else if (g === 'hard') {
    box = Math.max(1, box)
    due = addDays(now, Math.max(1, Math.round(WORD_INTERVALS[box] / 2)))
  } else {
    box = Math.min(WORD_INTERVALS.length - 1, box + 1)
    due = addDays(now, WORD_INTERVALS[box])
  }
  return { box, due, reps: base.reps + 1, lapses: base.lapses + (g === 'again' && prev ? 1 : 0), first: base.first, last: today }
}

export const wordStatus = (s?: WordState): 'new' | 'learning' | 'known' => (!s ? 'new' : s.box >= KNOWN_BOX ? 'known' : 'learning')

/** Очередь на сегодня: слова, срок которых наступил, потом новые (не больше NEW_PER_DAY в день). */
export function wordQueue(p: Progress, now = new Date()): DeckWord[] {
  const today = dayString(now)
  const due = WORDS.filter(w => p.words[w.word] && p.words[w.word].due <= today).sort((a, b) => p.words[a.word].due.localeCompare(p.words[b.word].due))
  const newToday = Object.values(p.words).filter(s => s.first === today).length
  const fresh = WORDS.filter(w => !p.words[w.word]).slice(0, Math.max(0, NEW_PER_DAY - newToday))
  return [...due, ...fresh]
}

export function vocabStats(p: Progress, now = new Date()) {
  let learning = 0,
    known = 0
  for (const w of WORDS) {
    const st = wordStatus(p.words[w.word])
    if (st === 'learning') learning++
    if (st === 'known') known++
  }
  const today = dayString(now)
  const due = WORDS.filter(w => p.words[w.word] && p.words[w.word].due <= today).length
  return { total: WORDS.length, learning, known, fresh: WORDS.length - learning - known, due }
}

export function applyGrade(p: Progress, word: string, g: Grade, now = new Date()): Progress {
  const today = dayString(now)
  const d = p.daily.day === today ? p.daily : { day: today, answered: 0, correct: 0, lessons: 0, vocab: 0 }
  return {
    ...p,
    words: { ...p.words, [word]: gradeWord(p.words[word], g, now) },
    daily: { ...d, vocab: d.vocab + 1 },
    xp: p.xp + (g === 'again' ? 1 : 3),
  }
}
