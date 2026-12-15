import { describe, expect, it } from 'vitest'
import { freshProgress } from './progress'
import { makeBackup, readBackup } from './storage'
import { focus, focusLeft, useFocus } from './focus'

describe('progress backup file', () => {
  it('round-trips progress through a file', () => {
    const p = { ...freshProgress(), xp: 420, answered: 33, avatar: 'c:robot.123d34.b8c2cc.none.none.none' }
    const r = readBackup(JSON.stringify(makeBackup('Альтаир', p)))
    expect(r?.name).toBe('Альтаир')
    expect(r?.progress.xp).toBe(420)
    expect(r?.progress.avatar).toBe(p.avatar)
  })
  it('rejects other files and repairs bad fields', () => {
    expect(readBackup('hello')).toBeNull()
    expect(readBackup(JSON.stringify({ app: 'other', v: 1, progress: {} }))).toBeNull()
    const r = readBackup(JSON.stringify({ app: 'vershina', v: 1, name: 'x', progress: { xp: 5, avatar: 'p:javascript:1', freezes: 99 } }))
    expect(r?.progress.avatar).toBe('a1')
    expect(r?.progress.freezes).toBe(2)
  })
})

describe('focus timer', () => {
  it('counts down, pauses and finishes', () => {
    expect(typeof useFocus).toBe('function')
    focus.start(25, 0)
    expect(focus.check(10)).toBe(false)
    focus.pause(60_000)
    focus.resume(100_000)
    expect(focus.check(100_000 + 24 * 60_000 - 1)).toBe(false)
    expect(focus.check(100_000 + 24 * 60_000)).toBe(true)
    focus.stop()
    expect(focusLeft({ endsAt: 0, pausedLeft: 0, minutes: 25, doneDay: '', doneCount: 0 })).toBe(0)
  })
})
