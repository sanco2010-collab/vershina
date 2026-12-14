import { useMemo, useState } from 'react'
import { UNITS, findQuestion } from '../content'
import { tutorFor } from '../content/tutor'
import { trackName, unitTitle, useI18n } from '../i18n'
import { weakestUnits } from '../lib/analytics'
import { reasonShares } from '../lib/mistakes'
import { ask } from '../lib/sessions'
import type { Progress } from '../lib/types'
import { TutorPanel } from './Tutor'

interface Props {
  progress: Progress
  onSimilar: (qid: string) => void
  onDrill: (track: 'm' | 'r' | 'v', unitIndex: number) => void
}

/** Страница репетитора: советы по истории ученика и разбор последних ошибок. */
export function TutorPage({ progress, onSimilar, onDrill }: Props) {
  const { lang, t } = useI18n()
  const L = lang === 'kk' ? 'kk' : 'ru'
  const recent = useMemo(() => {
    const seen = new Set<string>()
    const out: string[] = []
    for (let i = progress.log.length - 1; i >= 0 && out.length < 12; i--) {
      const e = progress.log[i]
      if (e.ok || seen.has(e.q) || !findQuestion(e.q)) continue
      seen.add(e.q)
      out.push(e.q)
    }
    return out
  }, [progress.log])
  const [open, setOpen] = useState<string | null>(null)
  const weak = weakestUnits(progress, 4, 3)
  const top = reasonShares(progress)[0]

  return (
    <main className="page tutorpage">
      <h1 className="ptitle">{t('tuName')}</h1>
      <p className="mut lead">{t('tuPageText')}</p>

      <section className="box">
        <h3>{t('tuAdvice')}</h3>
        {weak.length === 0 && !top ? (
          <p className="mut">{t('tuNoData')}</p>
        ) : (
          <ul className="advice">
            {weak.map(w => {
              const u = UNITS[w.track][w.unitIndex]
              const tp = tutorFor(u.id)
              return (
                <li key={u.id}>
                  <div>
                    <b>
                      {unitTitle(lang, u)} <span className="mut small">({trackName(t, w.track)}, {w.acc}%)</span>
                    </b>
                    {tp && <p>{tp.trap[L]}</p>}
                    {tp && <p className="mut">{tp.method[L]}</p>}
                  </div>
                  <button className="btn sm" onClick={() => onDrill(w.track, w.unitIndex)}>
                    {t('anDrill')}
                  </button>
                </li>
              )
            })}
            {top && (
              <li>
                <div>
                  <b>{t('tuTopReason', { r: t(`reason_${top.reason}`), p: top.share })}</b>
                  <p>{t(`tip_${top.reason}`)}</p>
                </div>
              </li>
            )}
          </ul>
        )}
      </section>

      <section className="box">
        <h3>{t('tuRecent')}</h3>
        {recent.length === 0 ? (
          <p className="mut">{t('tuNoMistakes')}</p>
        ) : (
          <ul className="qlist">
            {recent.map(id => {
              const b = findQuestion(id)!
              const isOpen = open === id
              const q = ask(b.q, b.track, b.unitIndex)
              const fixed = { ...q, order: q.choices.map((_, i) => i) }
              return (
                <li key={id} className="qitem">
                  <button className="qrow" onClick={() => setOpen(isOpen ? null : id)} aria-expanded={isOpen}>
                    <span className="mark no">✗</span>
                    <span className="qtext">{b.q.question}</span>
                    <span className="mut small">{unitTitle(lang, UNITS[b.track][b.unitIndex])}</span>
                  </button>
                  {isOpen && (
                    <div className="tutorq">
                      {b.q.passage && <div className="pz">{b.q.passage}</div>}
                      {b.q.lead && <p className="mut">{b.q.lead}</p>}
                      <p className="q">{b.q.question}</p>
                      <ol className="choices-ro">
                        {b.q.choices.map((c, i) => (
                          <li key={i} className={i === b.q.answer ? 'ok' : ''}>
                            <b>{'ABCD'[i]}</b> {c}
                          </li>
                        ))}
                      </ol>
                      <TutorPanel q={fixed} pick={null} reviewed progress={progress} onSimilar={onSimilar} />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </main>
  )
}
