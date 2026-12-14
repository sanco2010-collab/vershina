import { describe, expect, it } from 'vitest'
import { WORDS } from '../content/vocab'
import { freshProgress } from './progress'
import { applyGrade, gradeWord, NEW_PER_DAY, vocabStats, wordQueue, wordStatus } from './vocab'

const at = (d: number) => new Date(2026, 11, 14 + d, 10)

describe('Vocabulary 2.0', () => {
  it('в словаре 96 разных слов', () => {
    expect(WORDS).toHaveLength(96)
    expect(new Set(WORDS.map(w => w.word)).size).toBe(96)
  })
  it('интервалы: помню двигает вперёд, не помню — с начала', () => {
    let s = gradeWord(undefined, 'good', at(0))
    expect(s).toMatchObject({ box: 1, due: '2026-12-15' })
    s = gradeWord(s, 'good', at(1))
    expect(s).toMatchObject({ box: 2, due: '2026-12-18' })
    s = gradeWord(s, 'hard', at(4))
    expect(s).toMatchObject({ box: 2, due: '2026-12-20' })
    s = gradeWord(s, 'again', at(6))
    expect(s).toMatchObject({ box: 0, due: '2026-12-20', lapses: 1 })
    expect(wordStatus({ ...s, box: 4 })).toBe('known')
  })
  it('очередь: новых не больше 10 в день, повторы — когда подошёл срок', () => {
    let p = freshProgress()
    const q = wordQueue(p, at(0))
    expect(q).toHaveLength(NEW_PER_DAY)
    for (const w of q.slice(0, 4)) p = applyGrade(p, w.word, 'good', at(0))
    expect(wordQueue(p, at(0))).toHaveLength(NEW_PER_DAY - 4)
    // на следующий день: 4 повтора + 10 новых
    expect(wordQueue(p, at(1))).toHaveLength(4 + NEW_PER_DAY)
    expect(vocabStats(p, at(1))).toMatchObject({ learning: 4, due: 4, known: 0 })
    expect(p.daily.vocab).toBe(4)
  })
})
