import { UNITS, findQuestion } from '../content'
import { trackName, unitTitle, useI18n } from '../i18n'
import { dayString } from '../lib/dates'
import { INTERVALS, activeMistakes, dueMistakes, reasonShares } from '../lib/mistakes'
import type { Progress } from '../lib/types'

interface Props {
  progress: Progress
  onReview: (keys?: string[]) => void
}

/** Smart Mistake Bank: повторы по расписанию, причины ошибок, список активных ошибок. */
export function Mistakes({ progress, onReview }: Props) {
  const { lang, t } = useI18n()
  const book = progress.mistakeBook
  const active = activeMistakes(progress).sort((a, b) => book[a].due.localeCompare(book[b].due))
  const due = dueMistakes(progress)
  const mastered = Object.values(book).filter(e => e.mastered).length
  const shares = reasonShares(progress)
  const today = dayString(new Date())
  const fmt = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long' })
  const dateOf = (d: string) => fmt.format(new Date(`${d}T12:00:00`))
  const next = active.find(k => book[k].due > today)

  return (
    <main className="page">
      <h1 className="ptitle">{t('mistakesTitle')}</h1>
      <p className="mut lead">{t('mistakesText')}</p>

      <div className="mstats">
        <div className="box">
          <span className="mut">{t('mistActive')}</span>
          <b>{active.length}</b>
        </div>
        <div className="box due">
          <span className="mut">{t('mistDue')}</span>
          <b>{due.length}</b>
        </div>
        <div className="box">
          <span className="mut">{t('mistMastered')}</span>
          <b>{mastered}</b>
        </div>
      </div>

      <div className="mrow">
        <section className="box">
          {due.length ? (
            <button className="btn wide" onClick={() => onReview()}>
              {t('mistReview', { n: Math.min(due.length, 15) })}
            </button>
          ) : (
            <p className="mut">{active.length ? t('mistNoneDue', { d: next ? dateOf(book[next].due) : '—' }) : t('mistEmpty')}</p>
          )}
        </section>
        <section className="box">
          <h3>{t('mistReasons')}</h3>
          {shares.length ? (
            <>
              <ul className="reasons">
                {shares.map(s => (
                  <li key={s.reason}>
                    <div className="row">
                      <span>{t(`reason_${s.reason}`)}</span>
                      <span>{s.share}%</span>
                    </div>
                    <div className="meter">
                      <i style={{ width: `${s.share}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="tip">{t(`tip_${shares[0].reason}`)}</p>
            </>
          ) : (
            <p className="mut">{t('mistReasonsEmpty')}</p>
          )}
        </section>
      </div>

      {active.length > 0 && (
        <ul className="qlist">
          {active.map(k => {
            const e = book[k]
            const b = findQuestion(k)!
            const u = UNITS[b.track][b.unitIndex]
            return (
              <li key={k} className={`qitem ${e.due <= today ? 'isdue' : ''}`}>
                <div className="qmeta">
                  <span className="mut">
                    {trackName(t, b.track)}: {unitTitle(lang, u)}
                  </span>
                  {e.reason && <span className="lvl l3">{t(`reason_${e.reason}`)}</span>}
                  <span className="mut">{t('mistWrongN', { n: e.wrong })}</span>
                </div>
                <p className="qtext">{b.q.question}</p>
                <div className="qacts">
                  <span className="boxes" title={t('mistStep', { a: e.box, b: INTERVALS.length })}>
                    {INTERVALS.map((_, i) => (
                      <i key={i} className={i < e.box ? 'on' : ''} />
                    ))}
                  </span>
                  <span className="mut small">{e.due <= today ? t('mistToday') : t('mistDueOn', { d: dateOf(e.due) })}</span>
                  <button className="btn sm" onClick={() => onReview([k])}>
                    {t('solveSimilar')}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </main>
  )
}
