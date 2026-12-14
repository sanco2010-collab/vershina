import { describe, expect, it } from 'vitest'
import { UNITS } from '.'
import { tutorFor } from './tutor'
import { BANK } from '.'
import { STEMS, bridgeFor, termsIn } from './bridge'

describe('English Bridge', () => {
  it('каждая формулировка узнаётся по своему примеру', () => {
    for (const s of STEMS) expect(bridgeFor(s.en, '', 'ru')?.tr).toBe(s.tr.ru)
  })
  it('у большинства заданий R&W и слов есть перевод формулировки', () => {
    const rw = BANK.filter(b => b.track !== 'm')
    const covered = rw.filter(b => bridgeFor(b.q.lead, b.q.question, 'kk'))
    expect(covered.length / rw.length).toBeGreaterThan(0.8)
  })
  it('находит термины в задаче', () => {
    expect(termsIn('What is the sum of three consecutive integers if the mean is at least 10?').map(t => t.en)).toEqual(
      expect.arrayContaining(['integer', 'sum', 'consecutive', 'mean / average', 'at least']),
    )
  })
})

describe('репетитор', () => {
  it('у каждой темы есть ловушка и другой способ на русском и казахском', () => {
    for (const t of ['m', 'r', 'v'] as const)
      for (const u of UNITS[t]) {
        const x = tutorFor(u.id)
        expect(x, u.id).toBeTruthy()
        for (const s of [x!.trap.ru, x!.trap.kk, x!.method.ru, x!.method.kk]) expect(s.length).toBeGreaterThan(20)
      }
  })
})
