import { UNITS } from '../content'
import { trackName, unitTitle, useI18n } from '../i18n'
import { MILESTONES, MINUTE_OPTIONS, TARGETS, road, todayMission, type MissionItem } from '../lib/plan'
import type { Progress } from '../lib/types'

interface Props {
  progress: Progress
  onGoal: (g: { target: number; minutes: number }) => void
  onMission: (m: MissionItem) => void
}

const LO = 400
const HI = 1600
const pos = (v: number) => `${((Math.min(HI, Math.max(LO, v)) - LO) / (HI - LO)) * 100}%`

/** Road to 1600: цель, дорога к ней и миссия на сегодня. */
export function RoadCard({ progress, onGoal, onMission }: Props) {
  const { lang, t } = useI18n()
  const r = road(progress)
  const mission = todayMission(progress)
  const total = mission.reduce((s, m) => s + m.minutes, 0)
  const doneN = mission.filter(m => m.done).length
  const goal = progress.goal

  const label = (m: MissionItem) => {
    const u = m.track !== undefined && m.unitIndex !== undefined ? UNITS[m.track][m.unitIndex] : null
    switch (m.kind) {
      case 'review':
        return { title: t('misReview'), sub: t('misReviewSub', { n: m.n ?? 0 }) }
      case 'lesson':
        return { title: t('misLesson', { u: unitTitle(lang, u!) }), sub: trackName(t, m.track!) }
      case 'drill':
        return { title: t('misDrill', { u: unitTitle(lang, u!) }), sub: t('misDrillSub') }
      case 'vocab':
        return { title: t('misVocab'), sub: t('misVocabSub', { n: m.n ?? 0 }) }
      case 'mock':
        return { title: t('mock_half'), sub: t('misMockSub') }
    }
  }

  return (
    <section className="box road">
      <div className="road-head">
        <h3>{t('roadTitle')}</h3>
        <div className="road-controls">
          <label>
            <span className="mut small">{t('roadTarget')}</span>
            <select value={goal.target} onChange={e => onGoal({ ...goal, target: Number(e.target.value) })}>
              {TARGETS.map(v => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="mut small">{t('roadMinutes')}</span>
            <select value={goal.minutes} onChange={e => onGoal({ ...goal, minutes: Number(e.target.value) })}>
              {MINUTE_OPTIONS.map(v => (
                <option key={v} value={v}>
                  {t('mockM', { m: v })}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="roadline" role="img" aria-label={t('roadAria', { c: r.current ?? '—', t: r.target })}>
        <div className="rl-track">
          {r.current !== null && <i className="rl-fill" style={{ width: pos(r.current) }} />}
          {MILESTONES.map(m => (
            <span key={m} className={`rl-ms ${r.current !== null && r.current >= m ? 'on' : ''}`} style={{ left: pos(m) }}>
              <em>{m}</em>
            </span>
          ))}
          <span className="rl-flag" style={{ left: pos(r.target) }} title={t('roadTarget')}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 21 V3 M5 4 H18 L15 8 L18 12 H5" />
            </svg>
          </span>
          {r.current !== null && (
            <span className="rl-me" style={{ left: pos(r.current) }}>
              <b>{r.current}</b>
            </span>
          )}
        </div>
      </div>

      <p className="road-status">
        {r.current === null
          ? t('roadNoScore')
          : r.gap === 0
          ? t('roadReached', { t: r.target })
          : r.days === null
          ? t('roadNoDate', { g: r.gap, w: r.weeks ?? 0, p: r.gainPerWeek })
          : r.onTrack
          ? t('roadOnTrack', { g: r.gap, d: r.days, n: r.needPerWeek ?? 0, p: r.gainPerWeek })
          : t('roadBehind', { g: r.gap, d: r.days, n: r.needPerWeek ?? 0, p: r.gainPerWeek, m: r.minutesNeeded ?? 0 })}
      </p>

      <div className="mission">
        <div className="row">
          <h4>{t('misTitle', { m: total })}</h4>
          <span className="mut small">{t('misDone', { a: doneN, b: mission.length })}</span>
        </div>
        <ol>
          {mission.map((m, i) => {
            const l = label(m)
            return (
              <li key={i} className={m.done ? 'done' : ''}>
                <span className="mcheck" aria-hidden="true">
                  {m.done && (
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12 L10 17 L19 7" />
                    </svg>
                  )}
                </span>
                <div className="mtext">
                  <b>{l.title}</b>
                  <span className="mut small">
                    {l.sub}, {t('mockM', { m: m.minutes })}
                  </span>
                </div>
                {!m.done && (
                  <button className="btn sm" onClick={() => onMission(m)}>
                    {t('misGo')}
                  </button>
                )}
                {m.done && <span className="sr-only">{t('taskDone')}</span>}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
