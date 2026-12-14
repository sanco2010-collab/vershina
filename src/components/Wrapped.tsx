import { useEffect, useState } from 'react'
import { UNITS } from '../content'
import { trackName, unitTitle, useI18n } from '../i18n'
import { wrapped } from '../lib/wrapped'
import type { Progress } from '../lib/types'
import { Avatar } from './Avatar'

interface Props {
  progress: Progress
  userName: string
  onClose: () => void
}

/** SAT Wrapped: итоги учёбы слайдами, как «итоги года». */
export function Wrapped({ progress, userName, onClose }: Props) {
  const { lang, t } = useI18n()
  const [period, setPeriod] = useState<'all' | 'month'>('all')
  const [i, setI] = useState(0)
  const now = new Date()
  const since = period === 'month' ? new Date(now.getFullYear(), now.getMonth(), 1).getTime() : 0
  const w = wrapped(progress, since)
  const wd = new Intl.DateTimeFormat(lang, { weekday: 'long' })
  const weekday = (d: number) => wd.format(new Date(2026, 10, 1 + d)) // 1 ноября 2026 — воскресенье

  const slides: { big: string; title: string; text?: string }[] = [
    { big: String(w.answers), title: t('wrAnswers'), text: t('wrAnswersT', { c: w.correct, p: w.answers ? Math.round((w.correct / w.answers) * 100) : 0 }) },
    { big: t('wrMin', { m: w.minutes }), title: t('wrTime'), text: t('wrTimeT', { d: w.days, w: w.topWeekday === null ? '—' : weekday(w.topWeekday) }) },
    ...(w.scoreFrom !== null && w.scoreTo !== null
      ? [{ big: `${w.scoreFrom} → ${w.scoreTo}`, title: t('wrScore'), text: w.scoreTo > w.scoreFrom ? t('wrScoreUp', { d: w.scoreTo - w.scoreFrom }) : t('wrScoreSame') }]
      : []),
    ...(w.topTopic
      ? [{ big: unitTitle(lang, UNITS[w.topTopic.track][w.topTopic.unitIndex]), title: t('wrTop'), text: t('wrTopT', { n: w.topTopic.ok, s: trackName(t, w.topTopic.track) }) }]
      : []),
    ...(w.hardTopic ? [{ big: unitTitle(lang, UNITS[w.hardTopic.track][w.hardTopic.unitIndex]), title: t('wrHard'), text: t('wrHardT', { a: w.hardTopic.acc }) }] : []),
    { big: `${w.bestStreak}`, title: t('wrStreak'), text: t('wrStreakT', { w: w.words, m: w.defeated }) },
    ...(w.mocks ? [{ big: String(w.bestMock || '—'), title: t('wrMock'), text: t('wrMockT', { n: w.mocks }) }] : []),
    { big: t(`persona_${w.persona}`), title: t('wrPersona'), text: t(`personaT_${w.persona}`) },
  ]
  const last = slides.length - 1
  const s = slides[Math.min(i, last)]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') setI(x => Math.min(x + 1, last))
      if (e.key === 'ArrowLeft') setI(x => Math.max(x - 1, 0))
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [last, onClose])

  return (
    <div className="wrapped" role="dialog" aria-modal="true" aria-label="SAT Wrapped">
      <div className="wr-top">
        <div className="wr-bars">
          {slides.map((_, k) => (
            <i key={k} className={k <= i ? 'on' : ''} />
          ))}
        </div>
        <div className="row">
          <div className="seg" role="group">
            <button aria-pressed={period === 'all'} onClick={() => { setPeriod('all'); setI(0) }}>
              {t('wrAll')}
            </button>
            <button aria-pressed={period === 'month'} onClick={() => { setPeriod('month'); setI(0) }}>
              {t('wrMonth')}
            </button>
          </div>
          <button className="linkbtn" onClick={onClose}>
            {t('close')}
          </button>
        </div>
      </div>
      {w.answers === 0 ? (
        <div className="wr-slide">
          <p className="wr-title">{t('wrEmpty')}</p>
        </div>
      ) : (
        <button className="wr-slide" key={`${period}-${i}`} onClick={() => setI(x => Math.min(x + 1, last))} aria-label={t('next')}>
          {i === 0 && (
            <span className="wr-me">
              <Avatar id={progress.avatar} size={64} /> {userName}
            </span>
          )}
          <span className="wr-title">{s.title}</span>
          <span className="wr-big">{s.big}</span>
          {s.text && <span className="wr-text">{s.text}</span>}
        </button>
      )}
      <div className="wr-nav">
        <button className="btn alt" disabled={i === 0} onClick={() => setI(x => Math.max(x - 1, 0))}>
          {t('back')}
        </button>
        {i < last ? (
          <button className="btn" onClick={() => setI(x => x + 1)}>
            {t('next')}
          </button>
        ) : (
          <button className="btn gold" onClick={onClose}>
            {t('mockDone')}
          </button>
        )}
      </div>
    </div>
  )
}
