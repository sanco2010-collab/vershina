import { useState } from 'react'
import { UNITS } from '../content'
import { bridgeFor } from '../content/bridge'
import { tutorFor } from '../content/tutor'
import { unitTitle, useI18n } from '../i18n'
import { unitStats } from '../lib/analytics'
import type { AskedQuestion, Progress } from '../lib/types'

const LETTERS = 'ABCD'
const DESMOS = 'https://www.desmos.com/calculator'

type Ask = 'hint' | 'simple' | 'why' | 'method' | 'desmos' | 'kk'

interface Props {
  q: AskedQuestion
  /** выбранная позиция (после проверки) или null, если ещё не отвечал */
  pick: number | null
  progress: Progress
  onSimilar?: (qid: string) => void
  /** разбор уже решённого вопроса (ответ ученика неизвестен) */
  reviewed?: boolean
}

/**
 * Репетитор у вопроса. Пока работает на готовых объяснениях (шаги решения, ловушки и способы по теме,
 * история ученика); живой ИИ подключим позже, кнопки останутся теми же.
 */
export function TutorPanel({ q, pick, progress, onSimilar, reviewed }: Props) {
  const { lang, t } = useI18n()
  const [msgs, setMsgs] = useState<{ ask: Ask; key: number }[]>([])
  const [hints, setHints] = useState(0)
  const unit = UNITS[q.track][q.unitIndex]
  const topic = tutorFor(unit.id)
  const answered = pick !== null || !!reviewed
  const wrong = pick !== null && q.order[pick] !== q.answer
  const correctPos = q.order.indexOf(q.answer)
  const L = lang === 'kk' ? 'kk' : 'ru'

  const push = (ask: Ask) => {
    if (ask === 'hint') setHints(h => Math.min(h + 1, q.steps.length))
    // один ответ на каждую кнопку; подсказка растёт на месте
    setMsgs(m => (ask === 'hint' && m.some(x => x.ask === 'hint') ? m : [...m.filter(x => x.ask !== ask), { ask, key: Date.now() }]))
  }

  const stat = unitStats(progress).find(s => s.unitId === unit.id)
  const reasons = Object.entries(progress.mistakeBook)
    .filter(([id, e]) => e.reason && id.startsWith(`${unit.id}-`))
    .map(([, e]) => e.reason!)
  const topReason = reasons.length ? reasons.sort((a, b) => reasons.filter(x => x === b).length - reasons.filter(x => x === a).length)[0] : null

  const card = unit.cards.find(c => q.explanation.toLowerCase().includes(c.title.toLowerCase().split(' ')[0])) ?? unit.cards[0]

  const body = (ask: Ask) => {
    switch (ask) {
      case 'hint':
        return (
          <ol className="steps">
            {q.steps.slice(0, hints).map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        )
      case 'simple':
        return (
          <>
            {card && (
              <p>
                <b>{t('tuRule')}</b> {card.title}: {card.text}
              </p>
            )}
            <ol className="steps">
              {q.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </>
        )
      case 'why':
        return (
          <>
            <p>
              {t('tuYouChose', { a: LETTERS[pick!], b: q.choices[q.order[pick!]] })} {t('tuRightIs', { a: LETTERS[correctPos], b: q.choices[q.answer] })}
            </p>
            <p>{q.explanation}</p>
            {topic && (
              <p>
                <b>{t('tuTrap')}</b> {topic.trap[L]}
              </p>
            )}
            {stat && stat.n >= 3 && <p className="mut">{t('tuHistory', { u: unitTitle(lang, unit), ok: stat.ok, n: stat.n })}</p>}
            {topReason && <p className="mut">{t('tuReason', { r: t(`reason_${topReason}`) })}</p>}
          </>
        )
      case 'method':
        return <p>{topic?.method[L]}</p>
      case 'desmos':
        return (
          <>
            <p>{topic?.desmos?.[L]}</p>
            <a className="btn sm alt" href={DESMOS} target="_blank" rel="noreferrer">
              {t('tuOpenDesmos')}
            </a>
          </>
        )
      case 'kk': {
        const b = bridgeFor(q.lead, q.question, 'kk')
        return (
          <div lang="kk">
            {b && (
              <p>
                <b>Тапсырма:</b> {b.tr} {b.tip}
              </p>
            )}
            {topic && (
              <>
                <p>
                  <b>Жиі кездесетін қақпан:</b> {topic.trap.kk}
                </p>
                <p>
                  <b>Басқа тәсіл:</b> {topic.method.kk}
                </p>
              </>
            )}
            <p className="mut small">{t('tuKkNote')}</p>
          </div>
        )
      }
    }
  }

  const label: Record<Ask, string> = {
    hint: t(hints ? 'tuMoreHint' : 'tuHint'),
    simple: t('tuSimple'),
    why: t('tuWhy', { a: pick !== null ? LETTERS[pick] : '' }),
    method: t('tuMethod'),
    desmos: t('tuDesmos'),
    kk: t('tuKk'),
  }
  const asks: Ask[] = answered
    ? [...(wrong ? (['why'] as Ask[]) : []), 'simple', ...(topic ? (['method'] as Ask[]) : []), ...(topic?.desmos ? (['desmos'] as Ask[]) : []), ...(topic && lang !== 'kk' ? (['kk'] as Ask[]) : [])]
    : hints < q.steps.length - 1
    ? ['hint']
    : []

  return (
    <div className="tutor">
      <div className="tutor-head">
        <span className="tutor-ava" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 3 L14 8 L19 9 L15 13 L16 18 L12 15.5 L8 18 L9 13 L5 9 L10 8Z" />
          </svg>
        </span>
        <b>{t('tuName')}</b>
        <span className="mut small">{t('tuPrepared')}</span>
      </div>
      {msgs.map(m => (
        <div key={m.key} className="tmsg">
          <span className="tq">{m.ask === 'hint' ? t('tuHint') : label[m.ask]}</span>
          <div className="ta">{body(m.ask)}</div>
        </div>
      ))}
      <div className="tutor-asks">
        {asks.map(a => (
          <button key={a} className="chip" onClick={() => push(a)}>
            {label[a]}
          </button>
        ))}
        {answered && onSimilar && (
          <button className="chip" onClick={() => onSimilar(q.reviewOf ?? q.id)}>
            {t('tuSimilar')}
          </button>
        )}
      </div>
    </div>
  )
}
