import { useI18n } from '../i18n'
import { BADGES, badgeProgress, type Badge } from '../lib/achievements'
import type { Progress } from '../lib/types'

const ICONS: Record<Badge['group'], string> = {
  practice: 'M7 12 L10.5 15.5 L17 9',
  streak: 'M12 6 C14 9 16 10 16 13 A4 4 0 0 1 8 13 C8 11 9.5 10 10 8 C11 9.5 11.5 10 12 6Z',
  topics: 'M6 17 L10 10 L12.5 13.5 L14.5 11 L18 17Z',
  exam: 'M8 7 H16 V17 H8Z M10 10 H14 M10 13 H14',
  words: 'M7 8 C9 7 11 7 12 8.5 C13 7 15 7 17 8 V16 C15 15 13 15 12 16.5 C11 15 9 15 7 16Z',
  mistakes: 'M12 6 L17 8 V12 C17 15 15 17 12 18 C9 17 7 15 7 12 V8Z',
}

/** Медаль достижения: цвет — уровень (бронза, серебро, золото), значок — группа. */
export function Medal({ b, on, size = 56 }: { b: Badge; on: boolean; size?: number }) {
  return (
    <svg className={`medal t${b.tier} ${on ? 'on' : ''}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" className="ring" />
      <circle cx="12" cy="12" r="8" className="face" />
      <path d={ICONS[b.group]} className="glyph" />
    </svg>
  )
}

/** Все достижения: открытые — цветные, закрытые — серые с полоской прогресса. */
export function Badges({ progress }: { progress: Progress }) {
  const { lang, t } = useI18n()
  const fmt = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long' })
  const got = BADGES.filter(b => progress.badges[b.id]).length
  return (
    <section className="badges">
      <div className="row">
        <h3>{t('badgesTitle')}</h3>
        <span className="mut">{t('badgesOf', { a: got, b: BADGES.length })}</span>
      </div>
      <ul>
        {BADGES.map(b => {
          const on = !!progress.badges[b.id]
          const pr = badgeProgress(b, progress)
          return (
            <li key={b.id} className={on ? 'on' : ''}>
              <Medal b={b} on={on} />
              <div>
                <b>{t(`badge_${b.id}`)}</b>
                <span className="mut small">{t(`badgeD_${b.id}`, { n: pr.need })}</span>
                {on ? (
                  <span className="small got">{t('badgeGot', { d: fmt.format(new Date(`${progress.badges[b.id]}T12:00:00`)) })}</span>
                ) : (
                  <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={pr.need} aria-valuenow={pr.have}>
                    <i style={{ width: `${(pr.have / pr.need) * 100}%` }} />
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
