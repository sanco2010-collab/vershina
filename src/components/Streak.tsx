import { useI18n } from '../i18n'
import { FREEZE_PRICE, MAX_FREEZES, activeToday, lastWeek, liveStreak } from '../lib/progress'
import type { Progress } from '../lib/types'

/** Огонёк серии: горит, если сегодня уже занимался. */
export function Flame({ lit, size = 22 }: { lit: boolean; size?: number }) {
  return (
    <svg className={`flame ${lit ? 'lit' : ''}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path className="outer" d="M12 2c1 4 6 6.5 6 12a6 6 0 0 1-12 0c0-3 1.5-5 3-6.5 0 2 1 3.5 2.5 3.5C11 8 11 5 12 2Z" />
      <path className="inner" d="M12 12.5c.6 1.6 2.6 2.6 2.6 4.6a2.6 2.6 0 0 1-5.2 0c0-1.3.9-2.3 1.6-2.9.2.8.6 1.2 1 1.2 0-1-.3-1.8 0-2.9Z" />
    </svg>
  )
}

export function StreakCard({ progress, onBuyFreeze }: { progress: Progress; onBuyFreeze: () => void }) {
  const { lang, t } = useI18n()
  const n = liveStreak(progress)
  const lit = activeToday(progress)
  const wd = new Intl.DateTimeFormat(lang, { weekday: 'short' })
  const canBuy = progress.freezes < MAX_FREEZES && progress.xp >= FREEZE_PRICE
  return (
    <div className={`box streak ${lit ? 'on' : ''}`}>
      <h3>{t('streakCard')}</h3>
      <div className="streak-top">
        <Flame lit={lit} size={56} />
        <div>
          <b className="streak-n">{t('streakDays', { n })}</b>
          <small className="mut">{t('bestStreak', { n: Math.max(progress.bestStreak, n) })}</small>
        </div>
      </div>
      <ol className="week">
        {lastWeek(progress).map((d, i) => (
          <li key={d.day} className={`${d.active ? 'on' : ''} ${i === 6 ? 'today' : ''}`}>
            <span>{wd.format(new Date(`${d.day}T12:00:00`))}</span>
            <i aria-label={d.active ? '✓' : '—'} />
          </li>
        ))}
      </ol>
      <p className="mut small">{t(lit ? 'streakLit' : n ? 'streakTodo' : 'streakZero')}</p>
      <div className="freeze">
        <span className="ice" aria-hidden="true">
          {Array.from({ length: MAX_FREEZES }, (_, i) => (
            <i key={i} className={i < progress.freezes ? 'have' : ''} />
          ))}
        </span>
        <span>{t('freezesLabel', { n: progress.freezes, m: MAX_FREEZES })}</span>
      </div>
      <p className="mut small">{t('freezeHelp')}</p>
      <button className="btn alt sm wide" disabled={!canBuy} onClick={onBuyFreeze}>
        {t('freezeBuy', { p: FREEZE_PRICE })}
      </button>
    </div>
  )
}
