import type { Question, SatTrack, Track, Unit } from '../lib/types'
import { mathUnits } from './math'
import { readingWritingUnits } from './readingWriting'
import { vocabUnits } from './vocab'
import { mathExtra } from './gen/math'
import { RW_EXTRA } from './gen/rw'
import { M13_CARDS, M14_CARDS, R13, R13_CARDS, R14, R14_CARDS, RW_HAND_EXTRA } from './rwMore'

/** Подмешать сгенерированные и дополнительные задания, заполнить темы, которые были «скоро». */
function enrich() {
  for (const u of mathUnits) {
    const extra = mathExtra(u.id)
    if (u.comingSoon && extra.length >= 6) {
      // По одному заданию из каждого шаблона в урок, остальное — в тест и банк.
      const byTpl = (k: number) => extra.filter(q => q.id.includes(`-g${k}-`))
      const practice = [1, 2, 3].map(k => byTpl(k)[0]).concat(byTpl(1)[1])
      const test = [byTpl(2)[1], byTpl(3)[1]]
      const used = new Set([...practice, ...test].map(q => q.id))
      Object.assign(u, { comingSoon: false, cards: u.id === 'm13' ? M13_CARDS : M14_CARDS, practice, test, extra: extra.filter(q => !used.has(q.id)) })
      delete u.comingSoon
    } else u.extra = extra
  }
  for (const u of readingWritingUnits) {
    if (u.id === 'r13' || u.id === 'r14') {
      const c = u.id === 'r13' ? R13 : R14
      Object.assign(u, { cards: u.id === 'r13' ? R13_CARDS : R14_CARDS, practice: c.practice, test: c.test })
      delete u.comingSoon
    }
    u.extra = [...(RW_EXTRA[u.id] ?? []), ...(RW_HAND_EXTRA[u.id] ?? [])]
  }
}
enrich()

export const UNITS: Record<Track, Unit[]> = { m: mathUnits, r: readingWritingUnits, v: vocabUnits }
export const TRACK_NAMES: Record<Track, string> = { m: 'Math', r: 'Reading & Writing', v: 'Слова' }
/** Разделы SAT: по ним тест уровня, проверка и примерный балл. */
export const TRACKS: SatTrack[] = ['m', 'r']
/** Все вкладки на карте. */
export const ALL_TRACKS: Track[] = ['m', 'r', 'v']

/** Юниты, у которых уже есть содержимое (без «скоро»). */
export const readyUnits = (t: Track) => UNITS[t].filter(u => !u.comingSoon)

/** Все задания темы: урок, тест и дополнительные. */
export const allQuestions = (u: Unit) => [...u.practice, ...u.test, ...(u.extra ?? [])]

/** Вопрос из банка заданий: где он лежит и насколько сложный (по этапу юнита). */
export interface BankItem {
  q: Question
  track: Track
  unitIndex: number
  /** 1 — база, 2 — уровень SAT, 3 — продвинутый. */
  level: number
}

/** Банк заданий: все вопросы всех готовых юнитов. */
export const BANK: BankItem[] = ALL_TRACKS.flatMap(track =>
  UNITS[track].flatMap((u, unitIndex) =>
    u.comingSoon ? [] : allQuestions(u).map(q => ({ q, track, unitIndex, level: u.stage })),
  ),
)

const BY_ID = new Map(BANK.map(b => [b.q.id, b]))
export const findQuestion = (id: string) => BY_ID.get(id)
