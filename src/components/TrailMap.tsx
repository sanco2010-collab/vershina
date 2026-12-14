import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Progress, Track, Unit } from '../lib/types'
import { currentUnit, isStageOpen, isUnitDone, isUnitOpen, stagesOf } from '../lib/progress'
import { Lock } from './Scene'
import { gradeLabel, unitTitle, useI18n } from '../i18n'

const STEP = 112
const BOTTOM = 70
const TOP = 120

type Row = { kind: 'unit'; i: number } | { kind: 'gate'; stage: number }

/**
 * Карта-тропа: юнит 1 внизу, вершина наверху. Тропа поделена на этапы; перед каждым следующим
 * этапом стоит замок, который открывается, когда пройдены все темы предыдущего.
 * Чем выше этап, тем темнее небо.
 */
export function TrailMap(props: { track: Track; units: Unit[]; progress: Progress; onUnit: (i: number) => void; onLocked: (stage: number) => void }) {
  const { track, units, progress, onUnit, onLocked } = props
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(600)
  const { lang, t } = useI18n()
  const cur = currentUnit(progress, units, track)
  const stages = stagesOf(units)

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const observer = new ResizeObserver(() => setWidth(el.clientWidth))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Карта длинная, поэтому при открытии прокручиваем к текущей теме, а не к вершине.
  useEffect(() => {
    const node = box.current?.querySelector('.node.cur')
    node?.scrollIntoView({ block: 'center' })
  }, [track])

  const rows: Row[] = []
  for (const s of stages) {
    if (s !== stages[0]) rows.push({ kind: 'gate', stage: s })
    units.forEach((u, i) => u.stage === s && rows.push({ kind: 'unit', i }))
  }
  const height = rows.length * STEP + BOTTOM + TOP
  const yOf = (r: number) => height - BOTTOM - r * STEP
  const amp = Math.min(width * 0.2, 130)
  const xOf = (r: number, row: Row) => (row.kind === 'gate' ? width / 2 : width / 2 + Math.sin(r * 1.3 + 0.4) * amp)
  const pts = rows.map((row, r) => [xOf(r, row), yOf(r)])
  const all = [[pts[0][0], height], ...pts, [width / 2, 46]]
  let d = `M${all[0][0]} ${all[0][1]}`
  for (let k = 1; k < all.length; k++) {
    const [x0, y0] = all[k - 1], [x1, y1] = all[k], my = (y0 + y1) / 2
    d += ` C${x0} ${my} ${x1} ${my} ${x1} ${y1}`
  }

  // Полосы неба для каждого этапа: от его замка (или низа карты) до следующего замка (или верха).
  const bands = stages.map((s, k) => {
    const gateRow = rows.findIndex(r => r.kind === 'gate' && r.stage === s)
    const nextGate = rows.findIndex(r => r.kind === 'gate' && r.stage === stages[k + 1])
    const bottom = gateRow < 0 ? height : yOf(gateRow)
    const top = nextGate < 0 ? 0 : yOf(nextGate)
    return { s, top, h: bottom - top }
  })

  return (
    <div className="trail" ref={box} style={{ height }}>
      {bands.map(b => (
        <div key={b.s} className={`band-st st${Math.min(b.s, 3)}`} style={{ top: b.top, height: b.h }} />
      ))}
      <svg className="path" aria-hidden="true">
        <path d={d} fill="none" stroke="var(--trail-shadow)" strokeWidth={14} strokeLinecap="round" />
        <path d={d} fill="none" stroke="var(--trail)" strokeWidth={5} strokeLinecap="round" strokeDasharray="1 13" />
      </svg>
      {rows.map((row, r) => {
        const x = pts[r][0], y = pts[r][1]
        if (row.kind === 'gate') {
          const open = isStageOpen(progress, units, row.stage)
          const soon = !units.some(u => u.stage === row.stage && !u.comingSoon)
          const name = t(`stage${Math.min(row.stage, 3)}`)
          return (
            <button
              key={`g${row.stage}`}
              className={`gate ${open ? 'open' : 'shut'}`}
              style={{ top: y }}
              onClick={() => !open && !soon && onLocked(row.stage - 1)}
              aria-label={t('stageN', { n: row.stage, name })}
            >
              <Lock open={open} />
              <span>
                <b>{t('stageN', { n: row.stage, name })}</b>
                <small>{soon ? t('stageSoon') : open ? t('stageOpen') : t('stageLocked', { n: row.stage - 1 })}</small>
              </span>
            </button>
          )
        }
        const i = row.i
        const u = units[i]
        const stars = progress.stars[u.id]
        const placedOut = stars === undefined && progress.placedOut.includes(u.id)
        const done = isUnitDone(progress, u.id)
        const state = u.comingSoon ? 'soon' : done ? 'done' : isUnitOpen(progress, units, track, i) ? (i === cur ? 'cur' : 'open') : 'lock'
        const labelRight = x < width / 2
        return (
          <div key={u.id}>
            <button className={`node ${state}`} style={{ left: x, top: y }} onClick={() => onUnit(i)} aria-label={unitTitle(lang, u)}>
              {u.comingSoon ? '…' : placedOut ? '✓' : i + 1}
              {stars !== undefined && <span className="stars">{'★'.repeat(stars) + '☆'.repeat(3 - stars)}</span>}
            </button>
            <div className={`lab ${state}`} style={labelRight ? { top: y, left: x + 50 } : { top: y, right: width - x + 50 }}>
              {unitTitle(lang, u)}
              <small>{u.comingSoon ? t('soon') : placedOut ? t('placedOut') : gradeLabel(lang, u.grade)}</small>
            </div>
          </div>
        )
      })}
      <div className="summit">
        <span className="flag" aria-hidden="true" />
        {t('summit')}
      </div>
    </div>
  )
}
