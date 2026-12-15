import { useEffect, useRef, useState } from 'react'
import { TRACKS, UNITS, readyUnits } from '../content'
import { trackName, unitTitle, useI18n } from '../i18n'
import { canSpeak, speakEn, stopSpeaking } from '../lib/speech'
import type { ScoreEstimate } from '../lib/ability'
import { passScore } from '../lib/progress'
import { nextQuestion, placementKnown, PLACEMENT_MAX, resultsFor, type Session } from '../lib/sessions'
import { REASONS } from '../lib/mistakes'
import { BridgeHelp } from './BridgeHelp'
import { TutorPanel } from './Tutor'
import type { AskedQuestion, MistakeReason, Progress, Track } from '../lib/types'

/** Что изменилось после теста: засчитанные юниты и новый примерный балл. */
export interface Outcome {
  credited: string[]
  score: ScoreEstimate
}

interface Props {
  session: Session
  onFinish: (answers: boolean[]) => Outcome
  /** Каждый проверенный ответ (для счётчиков, ошибок и XP). */
  onAnswer: (q: AskedQuestion, ok: boolean, sec: number) => void
  /** Ученик указал причину ошибки (key — исходный вопрос). */
  onReason: (key: string, reason: MistakeReason) => void
  saved: string[]
  onToggleSave: (id: string) => void
  onRetry: () => void
  onExit: (tab?: Track) => void
  /** для репетитора: история ученика */
  progress: Progress
  onSimilar: (qid: string) => void
}

const LETTERS = 'ABCD'

export function SessionScreen({ session, onFinish, onAnswer, onReason, saved, onToggleSave, onRetry, onExit, progress, onSimilar }: Props) {
  const [phase, setPhase] = useState<'cards' | 'questions' | 'done'>(session.cards.length ? 'cards' : 'questions')
  const [ci, setCi] = useState(0)
  const [qi, setQi] = useState(0)
  useEffect(() => stopSpeaking, [qi])
  /** Выбранный, но ещё не проверенный вариант. */
  const [sel, setSel] = useState<number | null>(null)
  /** Проверенный ответ (после нажатия «Проверить»). */
  const [pick, setPick] = useState<number | null>(null)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [outcome, setOutcome] = useState<Outcome | null>(null)
  const [reason, setReason] = useState<MistakeReason | null>(null)
  /** Когда показан текущий вопрос (для времени на вопрос). */
  const shownAt = useRef(Date.now())
  useEffect(() => {
    shownAt.current = Date.now()
    setReason(null)
  }, [qi, phase])
  const { lang, t: tr } = useI18n()

  const total = session.cards.length + (session.kind === 'placement' ? Math.max(PLACEMENT_MAX, session.questions.length) : session.questions.length)
  const doneCount = phase === 'cards' ? ci : session.cards.length + qi + (pick !== null ? 1 : 0)
  const pct = phase === 'done' ? 100 : (doneCount / total) * 100
  const unit = session.track ? UNITS[session.track][session.unitIndex!] : null
  const title = unit ? `${trackName(tr, session.track!)} · ${unitTitle(lang, unit)}` : tr(session.kind === 'placement' ? 'placementTest' : session.kind === 'practice' ? 'practiceTitle' : session.kind === 'review' ? 'reviewTitle' : 'levelCheck')

  function choose(j: number) {
    if (phase !== 'questions' || pick !== null) return
    setSel(j)
  }

  function check() {
    if (phase !== 'questions' || pick !== null || sel === null) return
    const j = sel
    const q = session.questions[qi]
    const ok = q.order[j] === q.answer
    setPick(j)
    setAnswers(a => {
      const b = a.slice()
      b[qi] = ok
      return b
    })
    onAnswer(q, ok, (Date.now() - shownAt.current) / 1000)
  }

  function next() {
    if (phase === 'cards') {
      if (ci + 1 < session.cards.length) setCi(ci + 1)
      else setPhase('questions')
    } else if (phase === 'questions' && pick === null) {
      check()
      return
    } else if (phase === 'questions') {
      const nq = nextQuestion(session, answers, qi)
      if (nq >= 0) {
        setQi(nq)
        setPick(null)
        setSel(null)
      } else {
        setPhase('done')
        setOutcome(onFinish(answers))
      }
    }
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = '1234'.indexOf(e.key)
      if (n >= 0) choose(n)
      else if (e.key === 'Enter' && !(e.target as HTMLElement).closest('button')) next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="sess">
      <div className="bar">
        <button className="x" onClick={() => onExit()} aria-label={tr('exit')}>
          ×
        </button>
        <div className="prog">
          <i style={{ width: `${pct}%` }} />
        </div>
      </div>
      <p className="mut" style={{ margin: '0 0 10px', fontWeight: 700 }}>
        {title}
      </p>
      {lang !== 'ru' && phase !== 'done' && <p className="ruonly">{tr('ruOnly')}</p>}

      {phase === 'cards' && (
        <>
          <div className="card">
            <span className="tag">
              {tr('lessonCard', { a: ci + 1, b: session.cards.length })}
            </span>
            <h2>{session.cards[ci].title}</h2>
            <p>{session.cards[ci].text}</p>
            {session.cards[ci].example && <div className="ex">{session.cards[ci].example}</div>}
          </div>
          <div className="foot">
            <button className="btn" onClick={next}>
              {tr(ci + 1 < session.cards.length ? 'next' : 'toTasks')}
            </button>
          </div>
        </>
      )}

      {phase === 'questions' && (() => {
        const q = session.questions[qi]
        const ok = pick !== null && q.order[pick] === q.answer
        return (
          <>
            <div className="card" key={qi}>
              <div className="qhead">
                <span className="tag">
                  {session.kind === 'lesson'
                    ? tr('taskN', { a: qi + 1, b: session.questions.length })
                    : session.kind === 'placement'
                    ? tr('placementQ', { a: qi + 1, t: trackName(tr, q.track) })
                    : tr('questionN', { a: qi + 1, b: session.questions.length, t: trackName(tr, q.track) })}
                </span>
                {q.track !== 'm' && canSpeak() && (
                  <button className="savebtn listen" onClick={() => speakEn([q.passage, q.question].filter(Boolean).join('. '))} title={tr('listenTitle')}>
                    🔊 {tr('listen')}
                  </button>
                )}
                <button className="savebtn" aria-pressed={saved.includes(q.id)} onClick={() => onToggleSave(q.id)}>
                  {tr(saved.includes(q.id) ? 'savedQ' : 'saveQ')}
                </button>
              </div>
              {q.passage && <div className="pz">{q.passage}</div>}
              {q.lead && <p className="mut" style={{ fontSize: 16 }}>{q.lead}</p>}
              <p className="q">{q.question}</p>
              {session.kind !== 'placement' && session.kind !== 'check' && <BridgeHelp key={q.id} q={q} />}
              <div className="opts">
                {q.order.map((o, j) => {
                  const cls = pick === null ? (j === sel ? 'sel' : '') : o === q.answer ? 'ok' : j === pick ? 'no' : ''
                  return (
                    <button key={j} className={`opt ${cls}`} disabled={pick !== null} aria-pressed={pick === null ? j === sel : undefined} onClick={() => choose(j)}>
                      <span>{LETTERS[j]}</span>
                      {q.choices[o]}
                    </button>
                  )
                })}
              </div>
              {pick !== null && (
                <div className={`fb ${ok ? 'ok' : 'no'}`} role="status">
                  {ok && session.kind !== 'placement' && <span className="xpfly" aria-hidden="true">+10 XP</span>}
                  <b>{tr(ok ? (session.kind === 'placement' ? 'correct' : 'correctXp') : 'wrong')}</b>
                  {!ok && tr('rightAnswer', { a: q.choices[q.answer].replace(/\.$/, '') })}
                  {q.explanation}
                  {!ok && session.kind !== 'placement' && (
                    <div className="whyrow">
                      <p>{tr('whyWrong')}</p>
                      <div className="chips" role="group" aria-label={tr('whyWrong')}>
                        {REASONS.map(r => (
                          <button
                            key={r}
                            className="chip"
                            aria-pressed={reason === r}
                            onClick={() => {
                              setReason(r)
                              onReason(q.reviewOf ?? q.id, r)
                            }}
                          >
                            {tr(`reason_${r}`)}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <span className="h">{tr('stepsTitle')}</span>
                  <ol className="steps">
                    {q.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </div>
              )}
              {session.kind !== 'placement' && session.kind !== 'check' && (
                <TutorPanel key={`${q.id}-${pick === null ? 'q' : 'a'}`} q={q} pick={pick} progress={progress} onSimilar={session.kind === 'lesson' ? undefined : onSimilar} />
              )}
            </div>
            <div className="foot">
              {pick === null ? (
                <button className="btn" onClick={check} disabled={sel === null}>
                  {tr('check')}
                </button>
              ) : (
                <button className="btn" onClick={next}>
                  {tr(qi + 1 < session.questions.length || session.kind === 'placement' ? 'next' : 'finish')}
                </button>
              )}
            </div>
          </>
        )
      })()}

      {phase === 'done' && <Result session={session} answers={answers} outcome={outcome} onRetry={onRetry} onExit={onExit} />}
    </div>
  )
}

interface ResultProps {
  session: Session
  answers: boolean[]
  outcome: Outcome | null
  onRetry: () => void
  onExit: (tab?: Track) => void
}

function Result({ session, answers, outcome, onRetry, onExit }: ResultProps) {
  const correct = answers.filter(Boolean).length
  const { lang, t: tr } = useI18n()
  if (session.kind === 'practice' || session.kind === 'review') {
    const review = session.kind === 'review'
    return (
      <>
        <div className="card">
          <span className="tag">{tr(review ? 'reviewTitle' : 'practiceTitle')}</span>
          <div className="big">
            {correct} / {answers.length}
          </div>
          <p className="mut" style={{ marginTop: 12 }}>{tr(review ? 'reviewDone' : 'practiceDone')}</p>
        </div>
        <div className="foot" style={{ gap: 10, flexWrap: 'wrap' }}>
          <button className="btn alt" onClick={onRetry}>
            {tr('retry')}
          </button>
          <button className="btn" onClick={() => onExit()}>
            {tr(review ? 'toMistakes' : 'toBank')}
          </button>
        </div>
      </>
    )
  }
  if (session.kind === 'lesson') {
    const unit = UNITS[session.track!][session.unitIndex!]
    const need = passScore(answers.length)
    const pass = correct >= need
    return (
      <>
        <div className="card">
          <span className="tag">{tr(pass ? 'campTaken' : 'almost')}</span>
          <div className="big">
            {correct} / {answers.length}
          </div>
          <h2 style={{ marginTop: 12 }}>
            {pass ? tr('unitPassed', { t: unitTitle(lang, unit) }) : tr('needMore', { need, n: answers.length })}
          </h2>
          <p className="mut">{tr(pass ? 'passedText' : 'failText')}</p>
        </div>
        <div className="foot" style={{ gap: 10, flexWrap: 'wrap' }}>
          {!pass && (
            <button className="btn alt" onClick={onRetry}>
              {tr('retry')}
            </button>
          )}
          <button className="btn" onClick={() => onExit()}>
            {tr('toMap')}
          </button>
        </div>
      </>
    )
  }
  const placement = session.kind === 'placement'
  const tracks = session.tracks ?? TRACKS
  const est = outcome?.score
  const credited = outcome?.credited ?? []
  const creditedTitles = tracks.flatMap(t => readyUnits(t).filter(u => credited.includes(u.id)).map(u => `${trackName(tr, t)}: «${unitTitle(lang, u)}»`))
  const both = tracks.length === 2
  const main = est ? (both ? { s: est.total, lo: est.lo, hi: est.hi } : { s: est[tracks[0]].score, lo: est[tracks[0]].lo, hi: est[tracks[0]].hi }) : null
  return (
    <>
      <div className="card">
        <span className="tag">{tr(placement ? 'startLevel' : 'checkResult')}</span>
        <h2>{tr(placement ? 'pathBuilt' : 'whereNow')}</h2>
        {main && (
          <div className="scorebig">
            <span className="big">≈ {main.s}</span>
            <span className="mut">
              {both ? tr('testScore', { m: est!.m.score, r: est!.r.score }) : tr('sectionScore', { t: trackName(tr, tracks[0]) })}
              <br />
              {tr('scoreRange', { lo: main.lo, hi: main.hi })}
            </span>
          </div>
        )}
        <div className="res">
          {tracks.map(t => {
            const r = resultsFor(session, answers, t)
            const c = r.filter(Boolean).length
            const R = readyUnits(t)
            let tip: string
            if (placement) {
              const k = placementKnown(session, answers, t)
              tip = k >= R.length
                ? tr('allRightPlaced', { t: unitTitle(lang, R[R.length - 1]) })
                : k > 0
                  ? tr('someKnown', { n: k, m: k + 1, t: unitTitle(lang, R[k]) })
                  : tr('startFirst', { t: unitTitle(lang, R[0]) })
            } else {
              const missUnit = session.questions.find((q, i) => q.track === t && answers[i] === false)?.unitIndex ?? -1
              tip = missUnit < 0 ? tr('allGood') : tr('repeat', { t: unitTitle(lang, UNITS[t][missUnit]) })
            }
            return (
              <div className="box" key={t}>
                <h3>{trackName(tr, t)}</h3>
                <div className="big" style={{ fontSize: 44 }}>
                  {c} / {r.length}
                </div>
                <p className="mut" style={{ margin: '8px 0 0' }}>{tip}</p>
              </div>
            )
          })}
        </div>
        {!placement && (
          <div className="credit">
            {creditedTitles.length ? (
              <>
                <b>{tr('credited')}</b> {creditedTitles.join(', ')}. {tr('creditedTail')}
              </>
            ) : (
              <>{tr('noCredit')}</>
            )}
          </div>
        )}
        {outcome && (
          <p className="note">
            {tr('scoreNow')}
          </p>
        )}
      </div>
      <div className="foot" style={{ gap: 10, flexWrap: 'wrap' }}>
        {!placement && (
          <button className="btn alt" onClick={onRetry}>
            {tr('retryCheck')}
          </button>
        )}
        <button className="btn" onClick={() => onExit(tracks[0])}>
          {tr(placement ? 'openMap' : 'keepLearning')}
        </button>
      </div>
    </>
  )
}
