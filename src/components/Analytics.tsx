import { useEffect, useMemo, useRef, useState } from 'react'
import { UNITS } from '../content'
import { trackName, unitTitle, useI18n } from '../i18n'
import type { ScoreEstimate } from '../lib/ability'
import { activity, domainStats, scoreTrend, summary, timeStats, weakestUnits, type TrendPoint } from '../lib/analytics'
import { reasonShares } from '../lib/mistakes'
import type { Progress, Track } from '../lib/types'

interface Props {
  progress: Progress
  score: ScoreEstimate
  onDrill: (track: Track, unitIndex: number) => void
  onPage: (p: 'mistakes' | 'map') => void
}

/** Advanced Analytics: балл и его динамика, домены SAT, слабые темы, время, причины ошибок, активность. */
export function Analytics({ progress, score, onDrill, onPage }: Props) {
  const { lang, t } = useI18n()
  const data = useMemo(
    () => ({
      trend: scoreTrend(progress),
      domains: domainStats(progress),
      weak: weakestUnits(progress),
      time: timeStats(progress),
      act: activity(progress),
      sum: summary(progress),
      reasons: reasonShares(progress),
    }),
    [progress],
  )
  const { trend, domains, weak, time, act, sum, reasons } = data

  if (progress.log.length === 0) {
    return (
      <main className="page">
        <h1 className="ptitle">{t('anTitle')}</h1>
        <section className="box empty">
          <p>{t('anEmpty')}</p>
          <button className="btn" onClick={() => onPage('map')}>
            {t('anStart')}
          </button>
        </section>
      </main>
    )
  }

  const delta = sum.week.n && sum.prev.n ? sum.week.acc - sum.prev.acc : null

  return (
    <main className="page analytics">
      <h1 className="ptitle">{t('anTitle')}</h1>

      <div className="antiles">
        <div className="box antile main">
          <span className="mut">{t('anScoreNow')}</span>
          <b>{score.ready ? score.total : '—'}</b>
          <span className="mut small">{score.ready ? t('scoreRange', { lo: score.lo, hi: score.hi }) : t('anNeedMore')}</span>
        </div>
        <div className="box antile">
          <span className="mut">{t('anAnswers')}</span>
          <b>{sum.all.n}</b>
          <span className="mut small">{t('anAccAll', { a: sum.all.acc })}</span>
        </div>
        <div className="box antile">
          <span className="mut">{t('anWeek')}</span>
          <b>{sum.week.n ? `${sum.week.acc}%` : '—'}</b>
          <span className="mut small">
            {delta === null ? t('anWeekN', { n: sum.week.n }) : t(delta >= 0 ? 'anUp' : 'anDown', { d: Math.abs(delta) })}
          </span>
        </div>
      </div>

      <section className="box">
        <h3>{t('anTrend')}</h3>
        {trend.length >= 2 ? <TrendChart points={trend} lang={lang} /> : <p className="mut">{t('anTrendEmpty')}</p>}
      </section>

      <div className="mrow">
        <section className="box">
          <h3>{t('anDomains')}</h3>
          {(['m', 'r'] as const).map(sec => (
            <div key={sec} className="dgroup">
              <h4>{trackName(t, sec)}</h4>
              <ul className="bars">
                {domains
                  .filter(d => d.sec === sec)
                  .map(d => (
                    <li key={d.id} title={t('anOf', { ok: d.ok, n: d.n })}>
                      <span className="lbl">{t(`dom_${d.id}`)}</span>
                      <span className="track">{d.n > 0 && <i style={{ width: `${Math.max(d.acc, 2)}%` }} />}</span>
                      <span className="val">{d.n ? `${d.acc}%` : '—'}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="box">
          <h3>{t('anWeak')}</h3>
          {weak.length ? (
            <ul className="weak">
              {weak.map(w => (
                <li key={w.unitId}>
                  <div>
                    <b>{unitTitle(lang, UNITS[w.track][w.unitIndex])}</b>
                    <span className="mut small">
                      {trackName(t, w.track)}: {t('anOfPct', { ok: w.ok, n: w.n, a: w.acc })}
                    </span>
                  </div>
                  <button className="btn sm" onClick={() => onDrill(w.track, w.unitIndex)}>
                    {t('anDrill')}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mut">{t('anWeakEmpty')}</p>
          )}
        </section>
      </div>

      <div className="mrow">
        <section className="box">
          <h3>{t('anTime')}</h3>
          <ul className="bars time">
            {time.map(x => {
              const max = Math.max(x.pace * 2, x.avg)
              return (
                <li key={x.sec}>
                  <span className="lbl">{trackName(t, x.sec)}</span>
                  <span className="track">
                    {x.n > 0 && <i className={x.avg > x.pace ? 'slow' : ''} style={{ width: `${(x.avg / max) * 100}%` }} />}
                    <em className="pace" style={{ left: `${(x.pace / max) * 100}%` }} title={t('anPace', { s: x.pace })} />
                  </span>
                  <span className="val">{x.n ? t('anSec', { s: x.avg }) : '—'}</span>
                </li>
              )
            })}
          </ul>
          <p className="mut small">{t('anTimeNote', { m: time[0].pace, r: time[1].pace })}</p>
          {time.some(x => x.n >= 5 && x.avg > x.pace) && <p className="tip">{t('anTimeTip')}</p>}
        </section>

        <section className="box">
          <h3>{t('mistReasons')}</h3>
          {reasons.length ? (
            <ul className="bars">
              {reasons.map(r => (
                <li key={r.reason}>
                  <span className="lbl">{t(`reason_${r.reason}`)}</span>
                  <span className="track">
                    <i style={{ width: `${r.share}%` }} />
                  </span>
                  <span className="val">{r.share}%</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mut">{t('mistReasonsEmpty')}</p>
          )}
          <button className="btn sm alt" onClick={() => onPage('mistakes')}>
            {t('anToMistakes')}
          </button>
        </section>
      </div>

      <section className="box">
        <h3>{t('anActivity')}</h3>
        <Heatmap days={act} lang={lang} />
      </section>
    </main>
  )
}

/** Линия балла по дням: одна серия, тонкая линия, подсказка при наведении. */
function TrendChart({ points, lang }: { points: TrendPoint[]; lang: string }) {
  const { t } = useI18n()
  const [hover, setHover] = useState<number | null>(null)
  const box = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(640)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(Math.max(280, Math.round(el.clientWidth))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const H = W < 480 ? 180 : 220,
    L = 44,
    R = 12,
    T = 12,
    B = 26
  const lo = Math.max(400, Math.floor((Math.min(...points.map(p => p.total)) - 60) / 100) * 100)
  const hi = Math.min(1600, Math.ceil((Math.max(...points.map(p => p.total)) + 60) / 100) * 100)
  const x = (i: number) => L + (i / (points.length - 1)) * (W - L - R)
  const y = (v: number) => T + (1 - (v - lo) / (hi - lo)) * (H - T - B)
  const ticks: number[] = []
  const step = hi - lo > 600 ? 200 : 100
  for (let v = lo; v <= hi; v += step) ticks.push(v)
  const fmt = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short' })
  const dateOf = (d: string) => fmt.format(new Date(`${d}T12:00:00`))
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.total).toFixed(1)}`).join(' ')
  const h = hover !== null ? points[hover] : null

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * W
    const i = Math.round(((px - L) / (W - L - R)) * (points.length - 1))
    setHover(Math.max(0, Math.min(points.length - 1, i)))
  }

  return (
    <div className="chart" ref={box}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t('anTrend')} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        {ticks.map(v => (
          <g key={v}>
            <line className="grid" x1={L} x2={W - R} y1={y(v)} y2={y(v)} />
            <text className="axis" x={L - 8} y={y(v) + 4} textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        <text className="axis" x={L} y={H - 6}>
          {dateOf(points[0].day)}
        </text>
        <text className="axis" x={W - R} y={H - 6} textAnchor="end">
          {dateOf(points[points.length - 1].day)}
        </text>
        <path className="line" d={path} />
        {h && hover !== null && (
          <g>
            <line className="cross" x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} />
            <circle className="dot" cx={x(hover)} cy={y(h.total)} r={5} />
          </g>
        )}
        {!h && <circle className="dot" cx={x(points.length - 1)} cy={y(points[points.length - 1].total)} r={5} />}
      </svg>
      {h && hover !== null && (
        <div className="ctip" style={{ left: `${(x(hover) / W) * 100}%` }}>
          <b>{h.total}</b> <span className="mut">{dateOf(h.day)}</span>
          <div className="small mut">
            Math {h.m} / R&W {h.r}
          </div>
        </div>
      )}
      <table className="sr-only">
        <tbody>
          {points.map(p => (
            <tr key={p.day}>
              <td>{p.day}</td>
              <td>{p.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Активность за 8 недель: клетка — день, темнее — больше ответов (одна шкала одного цвета). */
function Heatmap({ days, lang }: { days: { day: string; n: number }[]; lang: string }) {
  const { t } = useI18n()
  const fmt = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long' })
  const level = (n: number) => (n === 0 ? 0 : n < 5 ? 1 : n < 15 ? 2 : n < 30 ? 3 : 4)
  return (
    <div className="heat-wrap">
      <div className="heat">
        {days.map(d => (
          <i key={d.day} className={`h${level(d.n)}`} title={`${fmt.format(new Date(`${d.day}T12:00:00`))}: ${t('anAnsN', { n: d.n })}`} />
        ))}
      </div>
      <div className="heat-legend mut small">
        {t('anLess')}
        {[0, 1, 2, 3, 4].map(l => (
          <i key={l} className={`h${l}`} />
        ))}
        {t('anMore')}
      </div>
    </div>
  )
}
