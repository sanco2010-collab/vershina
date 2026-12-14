import { useI18n } from '../i18n'
import { FREEZE_PRICE, MAX_FREEZES, activeToday, lastWeek, liveStreak, todayXp } from '../lib/progress'
import type { Progress } from '../lib/types'
import { useSkin } from '../lib/skin'

/** Огонёк серии: горит, если сегодня уже занимался. */
export function Flame({ lit, size = 22 }: { lit: boolean; size?: number }) {
  const skin = useSkin()
  if (skin === 'nb') return <Bolt on={lit} size={size} />
  return (
    <svg className={`flame ${lit ? 'lit' : ''}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path className="outer" d="M12 2c1 4 6 6.5 6 12a6 6 0 0 1-12 0c0-3 1.5-5 3-6.5 0 2 1 3.5 2.5 3.5C11 8 11 5 12 2Z" />
      <path className="inner" d="M12 12.5c.6 1.6 2.6 2.6 2.6 4.6a2.6 2.6 0 0 1-5.2 0c0-1.3.9-2.3 1.6-2.9.2.8.6 1.2 1 1.2 0-1-.3-1.8 0-2.9Z" />
    </svg>
  )
}

export function StreakCard({ progress, onBuyFreeze, onOpen }: { progress: Progress; onBuyFreeze: () => void; onOpen: () => void }) {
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
      <p className="mut small">{lit ? t('skGoalDone') : t('skGoalLeft', { n: Math.max(0, progress.dayGoal - todayXp(progress)) })}</p>
      <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={progress.dayGoal} aria-valuenow={Math.min(todayXp(progress), progress.dayGoal)}>
        <i style={{ width: `${Math.min(100, (todayXp(progress) / progress.dayGoal) * 100)}%` }} />
      </div>
      <button type="button" className="btn sm wide" onClick={onOpen}>
        {t('skOpen')}
      </button>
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

/** Молния, нарисованная ручкой (из версии сокомандника) — значок серии в стиле «Тетрадь». */
export function Bolt({ on = true, size = 24, cls = '' }: { on?: boolean; size?: number; cls?: string }) {
  return (
    <svg className={`skbolt ${on ? 'on' : 'off'} ${cls}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path className="b1" d="M13.6 1.8 L4.6 13.4 L10.9 13.1 L9.4 22.3 L19.6 9.6 L13 9.9 Z" />
      <path className="b2" d="M13.2 2.4 L5.2 13 L11.4 12.8 L10 21.5 L19 10 L12.6 10.3 Z" />
    </svg>
  )
}
