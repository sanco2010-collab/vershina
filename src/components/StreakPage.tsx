/**
 * Ударный режим: страница серии (календарь, цель XP на день, заморозки, награды)
 * и праздник, когда цель дня выполнена. Идея и устройство — из версии сокомандника.
 */
import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n'
import { DAY_GOALS, FREEZE_PRICE, MAX_FREEZES, STREAK_REWARDS, activeToday, dayString, liveStreak, todayXp } from '../lib/progress'
import type { Progress, StreakCelebration } from '../lib/types'
import { Flame } from './Streak'

const locale = (lang: string) => (lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU')
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Понедельник..воскресенье коротко, на языке интерфейса. */
function weekdays(lang: string) {
  const f = new Intl.DateTimeFormat(locale(lang), { weekday: 'short' })
  return Array.from({ length: 7 }, (_, i) => cap(f.format(new Date(2024, 0, 1 + i)))) // 1 янв 2024 — понедельник
}

function addDays(day: string, n: number) {
  const [y, m, d] = day.split('-').map(Number)
  return dayString(new Date(y, m - 1, d + n))
}

export function StreakPage({ progress, onGoal, onBuyFreeze }: { progress: Progress; onGoal: (g: number) => void; onBuyFreeze: () => void }) {
  const { lang, t } = useI18n()
  const n = liveStreak(progress)
  const done = activeToday(progress)
  const xp = todayXp(progress)
  const goal = progress.dayGoal
  const today = dayString(new Date())
  const now = new Date()
  const [mo, setMo] = useState({ y: now.getFullYear(), m: now.getMonth() })
  const act = new Set(progress.activeDays)
  const froz = new Set(progress.frozenDays)
  const first = new Date(mo.y, mo.m, 1)
  const lead = (first.getDay() + 6) % 7
  const dim = new Date(mo.y, mo.m + 1, 0).getDate()
  const month = cap(new Intl.DateTimeFormat(locale(lang), { month: 'long', year: 'numeric' }).format(first))
  const shift = (k: number) =>
    setMo(o => {
      const d = new Date(o.y, o.m + k, 1)
      return { y: d.getFullYear(), m: d.getMonth() }
    })
  const canBuy = progress.freezes < MAX_FREEZES && progress.xp >= FREEZE_PRICE
  const got = progress.streakRewards ?? []

  return (
    <main className="page skpage">
      <h1 className="ptitle">{t('streakCard')}</h1>
      <section className="skhero">
        <Flame lit={done} size={120} />
        <div>
          <p className="sknum">
            <b>{n}</b> {t('skInRow', { n })}
          </p>
          <p className="mut">{t('bestStreak', { n: Math.max(progress.bestStreak, n) })}</p>
          <p className={`skstatus ${done ? 'ok' : ''}`}>{done ? '✓ ' + t('skGoalDone') : n ? t('skGoalLeft', { n: Math.max(0, goal - xp) }) : t('skStart')}</p>
          <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={Math.min(xp, goal)}>
            <i style={{ width: `${Math.min(100, (xp / goal) * 100)}%` }} />
          </div>
          <p className="skxp">{t('skToday', { x: xp, g: goal })}</p>
        </div>
      </section>

      <div className="skgrid">
        <section className="box skcal">
          <div className="skcalhead">
            <button type="button" className="x" onClick={() => shift(-1)} aria-label={t('skPrev')}>
              ‹
            </button>
            <h3>{month}</h3>
            <button type="button" className="x" onClick={() => shift(1)} aria-label={t('skNext')}>
              ›
            </button>
          </div>
          <div className="skweek">
            {weekdays(lang).map(w => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div className="skdays">
            {Array.from({ length: lead }, (_, k) => (
              <span key={'e' + k} className="skc empty" />
            ))}
            {Array.from({ length: dim }, (_, i) => {
              const key = dayString(new Date(mo.y, mo.m, i + 1))
              const d = act.has(key)
              const f = froz.has(key)
              return (
                <span key={key} className={`skc${d ? ' d' : ''}${f ? ' f' : ''}${key === today ? ' t' : ''}${key > today ? ' fut' : ''}`}>
                  <em>{i + 1}</em>
                  {d && <Flame lit size={18} />}
                  {f && <i className="skice">❄</i>}
                </span>
              )
            })}
          </div>
          <p className="sklegend mut">
            <Flame lit size={16} /> {t('skLegendDone')} <i className="skice">❄</i> {t('skLegendFrozen')}
          </p>
        </section>

        <div className="skside">
          <section className="box">
            <h3>{t('skGoal')}</h3>
            <div className="skgoals" role="radiogroup" aria-label={t('skGoal')}>
              {DAY_GOALS.map(g => (
                <button key={g} type="button" role="radio" aria-checked={goal === g} className="skgoal" onClick={() => onGoal(g)}>
                  <b>{g} XP</b>
                  <span>{t('skGoal' + g)}</span>
                </button>
              ))}
            </div>
          </section>
          <section className="box skfreeze">
            <h3>{t('skFreeze')}</h3>
            <p className="mut">{t('freezeHelp')}</p>
            <div className="skfz">
              {Array.from({ length: MAX_FREEZES }, (_, k) => (
                <span key={k} className={`skfzi${k < progress.freezes ? ' on' : ''}`}>
                  ❄
                </span>
              ))}
              <span className="mut">{t('freezesLabel', { n: progress.freezes, m: MAX_FREEZES })}</span>
            </div>
            <button type="button" className="btn sm" disabled={!canBuy} onClick={onBuyFreeze}>
              {t('freezeBuy', { p: FREEZE_PRICE })}
            </button>
          </section>
        </div>
      </div>

      <section className="box skmiles">
        <h3>{t('skRewards')}</h3>
        <div className="skmgrid">
          {STREAK_REWARDS.map(([m, b]) => {
            const ok = got.includes(m)
            return (
              <div key={m} className={`skm${ok ? ' got' : ''}`}>
                <div className="skmb">
                  <Flame lit={ok} size={36} />
                  <b>{m}</b>
                </div>
                <span>{t('streakDays', { n: m })}</span>
                <small>{ok ? `✓ +${b} XP` : `+${b} XP`}</small>
                {!ok && (
                  <i className="skmbar">
                    <i style={{ width: `${Math.min(100, (n / m) * 100)}%` }} />
                  </i>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}

/** Праздник: цель дня выполнена, серия +1. Цифра перелистывается, огонь/молния вспыхивает. */
export function StreakCelebrate({ data, progress, onClose }: { data: StreakCelebration; progress: Progress; onClose: () => void }) {
  const { lang, t } = useI18n()
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => ref.current?.focus(), [])
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  const today = dayString(new Date())
  const mon = addDays(today, -((new Date().getDay() + 6) % 7))
  const act = new Set(progress.activeDays)
  const froz = new Set(progress.frozenDays)
  return (
    <div className="skcele" role="dialog" aria-modal="true" aria-label={t('skCele', { n: data.n })}>
      <div className="skcele-in">
        <div className="skcele-bolt">
          <span className="strike">
            <Flame lit size={150} />
          </span>
          {Array.from({ length: 8 }, (_, k) => (
            <i key={k} className="skspark" style={{ '--a': `${k * 45}deg` } as React.CSSProperties} />
          ))}
        </div>
        <div className="skflip" aria-hidden="true">
          <span className="o">{data.from}</span>
          <span className="nw">{data.n}</span>
        </div>
        <h2>{t('skCele', { n: data.n })}</h2>
        <div className="skwk">
          {weekdays(lang).map((w, k) => {
            const d = addDays(mon, k)
            return (
              <span key={w} className={`skwd${act.has(d) ? ' d' : ''}${froz.has(d) ? ' f' : ''}${d === today ? ' t' : ''}`}>
                <small>{w}</small>
                {act.has(d) ? <Flame lit size={22} /> : froz.has(d) ? <i className="skice">❄</i> : <i className="skdot" />}
              </span>
            )
          })}
        </div>
        {data.mile && <p className="skbadge">🏅 {t('skNewReward', { n: data.mile, b: data.bonus })}</p>}
        <p className="mut">{t('skCeleSub')}</p>
        <button ref={ref} type="button" className="btn gold wide" onClick={onClose}>
          {t('skContinue')}
        </button>
      </div>
    </div>
  )
}
