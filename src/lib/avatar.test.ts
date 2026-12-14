import { describe, expect, it } from 'vitest'
import { CHARS, encodeAvatar, LEGACY_IDS, parseAvatar, TEMPLATES, validAvatar } from './avatar'

describe('avatar ids', () => {
  it('old ids still parse to the same look', () => {
    expect(parseAvatar('a2')).toMatchObject({ ch: 'blob', bg: '1f4d6b', body: '5ee0c1', face: 'glasses' })
    expect(parseAvatar('a5').hat).toBe('ears')
    expect(parseAvatar('a8').neck).toBe('scarf')
    for (const id of LEGACY_IDS) expect(validAvatar(id)).toBe(true)
  })
  it('encode/parse round-trips for every character', () => {
    for (const ch of CHARS) {
      const c = { ch, bg: 'ffc72c', body: '3a3f58', hat: 'party', face: 'sun', neck: 'medal' } as const
      expect(parseAvatar(encodeAvatar(c))).toEqual(c)
    }
  })
  it('bad parts fall back safely', () => {
    expect(parseAvatar('c:dragon.zzz.12.hat.x.y')).toEqual({ ch: 'blob', bg: '3b2a7a', body: 'a78bfa', hat: 'none', face: 'none', neck: 'none' })
    expect(validAvatar('c:dragon.zzz.12.hat.x.y')).toBe(false)
    expect(parseAvatar(undefined).ch).toBe('blob')
  })
  it('templates are all valid and unique, with a robot', () => {
    expect(new Set(TEMPLATES).size).toBe(TEMPLATES.length)
    for (const id of TEMPLATES) expect(validAvatar(id)).toBe(true)
    expect(TEMPLATES.some(id => id.startsWith('c:robot'))).toBe(true)
  })
  it('photos: only image data urls, size-limited', () => {
    expect(validAvatar('p:data:image/jpeg;base64,/9j/4AAQ')).toBe(true)
    expect(validAvatar('p:javascript:alert(1)')).toBe(false)
    expect(validAvatar('p:data:image/svg+xml;base64,PHN2Zz4=')).toBe(false)
    expect(validAvatar('p:data:image/jpeg;base64,' + 'A'.repeat(200_000))).toBe(false)
  })
})
