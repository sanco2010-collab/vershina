import { useEffect, useMemo, useRef, useState } from 'react'
import { UNITS } from '../content'
import { trackName, useI18n } from '../i18n'
import { questionB } from '../lib/ability'
import { DOMAINS } from '../lib/analytics'
import { dayString } from '../lib/dates'
import { BREAK_MINUTES, buildModule, mockSections, moduleSize, routeAfter, sectionResult, type MockKind, type MockResult, type Route } from '../lib/mock'
import type { AskedQuestion, SatTrack } from '../lib/types'

export interface MockAnswer {
  q: AskedQuestion
  ok: boolean
  sec: number
}

interface Props {
  kind: MockKind
  onFinish: (answers: MockAnswer[], result: MockResult) => void
  onExit: () => void
}

const LETTERS = 'ABCD'
const DESMOS = 'https://www.desmos.com/calculator'

type Phase = 'intro' | 'module' | 'review' | 'between' | 'break' | 'results'

interface Mod {
  sec: SatTrack
  idx: 0 | 1
  route: Route
  qs: AskedQuestion[]
}

/** Пробник SAT: модули с таймером, без подсказок во время ответа, адаптивный второй модуль, перерыв, итог. */
export function MockExam({ kind, onFinish, onExit }: Props) {
  const { t } = useI18n()
  const sections = mockSections(kind)
  const used = useRef(new Set<string>())
  const seed = useRef(Date.now())
  const startedAt = useRef(Date.now())
  const [mods, setMods] = useState<Mod[]>([])
  const [phase, setPhase] = useState<Phase>('intro')
  const [qi, setQi] = useState(0)
  /** выбранный вариант (позиция на экране) по id вопроса */
  const [picks, setPicks] = useState<Record<string, number>>({})
  const [marked, setMarked] = useState<Record<string, boolean>>({})
  const spent = useRef<Record<string, number>>({})
  const enteredAt = useRef(Date.now())
  const [deadline, setDeadline] = useState(0)
  const [now, setNow] = useState(Date.now())
  const [hideTimer, setHideTimer] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [refOpen, setRefOpen] = useState(false)
  const [confirmExit, setConfirmExit] = useState(false)
  const [result, setResult] = useState<MockResult | null>(null)

  const mod = mods[mods.length - 1]
  const q = mod?.qs[qi]

  const startModule = (sec: SatTrack, idx: 0 | 1, route: Route) => {
    const size = moduleSize(kind, sec)
    const qs = buildModule(sec, size.n, route, used.current, seed.current + mods.length * 101)
    setMods(m => [...m, { sec, idx, route, qs }])
    setQi(0)
    enteredAt.current = Date.now()
    setDeadline(Date.now() + size.minutes * 60_000)
    setPhase('module')
    window.scrollTo(0, 0)
  }

  // учёт времени на вопрос
  const flushTime = () => {
    if (!q) return
    spent.current[q.id] = (spent.current[q.id] ?? 0) + (Date.now() - enteredAt.current) / 1000
    enteredAt.current = Date.now()
  }
  const go = (i: number) => {
    flushTime()
    setQi(i)
    setNavOpen(false)
    setPhase('module')
  }

  // таймер
  useEffect(() => {
    if (phase !== 'module' && phase !== 'review' && phase !== 'break') return
    const id = setInterval(() => setNow(Date.now()), 500)
    return () => clearInterval(id)
  }, [phase])
  const left = Math.max(0, Math.ceil((deadline - now) / 1000))

  const correctIn = (m: Mod) => m.qs.filter(x => picks[x.id] !== undefined && x.order[picks[x.id]] === x.answer).length

  /** Сдать модуль: дальше второй модуль, перерыв, следующий раздел или итог. */
  const submitModule = () => {
    flushTime()
    setNavOpen(false)
    if (mod.idx === 0) {
      setPhase('between')
      return
    }
    const si = sections.indexOf(mod.sec)
    if (si + 1 < sections.length) {
      setDeadline(Date.now() + BREAK_MINUTES * 60_000)
      setPhase('break')
    } else finishExam()
  }

  useEffect(() => {
    if ((phase === 'module' || phase === 'review') && deadline && left === 0) submitModule()
    if (phase === 'break' && left === 0) startModule(sections[sections.indexOf(mod.sec) + 1], 0, 'mix')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, phase])

  const finishExam = () => {
    const answers: MockAnswer[] = []
    const res: MockResult = { date: dayString(new Date()), kind, minutes: Math.round((Date.now() - startedAt.current) / 60000) }
    for (const sec of sections) {
      const ms = mods.filter(m => m.sec === sec)
      const items = ms.flatMap(m =>
        m.qs.map(x => {
          const ok = picks[x.id] !== undefined && x.order[picks[x.id]] === x.answer
          if (picks[x.id] !== undefined) answers.push({ q: x, ok, sec: spent.current[x.id] ?? 0 })
          return { b: questionB(UNITS[x.track][x.unitIndex], x.diff), ok }
        }),
      )
      res[sec] = sectionResult(items, [correctIn(ms[0]), correctIn(ms[1])], ms[1].route)
    }
    if (res.r && res.m) res.total = res.r.score + res.m.score
    setResult(res)
    onFinish(answers, res)
    setPhase('results')
    window.scrollTo(0, 0)
  }

  // клавиатура: A–D выбрать, стрелки — листать
  useEffect(() => {
    if (phase !== 'module' || !q) return
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      const k = e.key.toUpperCase()
      const i = LETTERS.indexOf(k)
      if (i >= 0 && i < q.order.length) setPicks(p => ({ ...p, [q.id]: i }))
      if (e.key === 'ArrowRight' && qi + 1 < mod.qs.length) go(qi + 1)
      if (e.key === 'ArrowLeft' && qi > 0) go(qi - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
  const modTitle = mod ? t('mockModule', { s: trackName(t, mod.sec), n: mod.idx + 1 }) : ''

  if (phase === 'intro') {
    const parts = sections.map(s => ({ s, ...moduleSize(kind, s) }))
    return (
      <main className="mock-screen narrow">
        <div className="box">
          <h1 className="ptitle">{t(`mock_${kind}`)}</h1>
          <ul className="mock-plan">
            {parts.map(p => (
              <li key={p.s}>
                <b>{trackName(t, p.s)}</b>
                <span>{t('mockPartLine', { n: p.n, m: p.minutes })}</span>
              </li>
            ))}
            {sections.length > 1 && (
              <li>
                <b>{t('mockBreak')}</b>
                <span>{t('mockBreakLine', { m: BREAK_MINUTES })}</span>
              </li>
            )}
          </ul>
          <ul className="mock-rules">
            <li>{t('mockRule1')}</li>
            <li>{t('mockRule2')}</li>
            <li>{t('mockRule3')}</li>
            {sections.includes('m') && <li>{t('mockRule4')}</li>}
          </ul>
          <div className="foot">
            <button className="btn alt" onClick={onExit}>
              {t('back')}
            </button>
            <button className="btn" onClick={() => startModule(sections[0], 0, 'mix')}>
              {t('mockStart')}
            </button>
          </div>
        </div>
      </main>
    )
  }

  if (phase === 'between') {
    return (
      <main className="mock-screen narrow">
        <div className="box center">
          <h2>{t('mockMod1Done', { s: trackName(t, mod.sec) })}</h2>
          <p className="mut">{t('mockMod2Next', { n: moduleSize(kind, mod.sec).n, m: moduleSize(kind, mod.sec).minutes })}</p>
          <button className="btn" onClick={() => startModule(mod.sec, 1, routeAfter(correctIn(mod), mod.qs.length))}>
            {t('mockStartMod2')}
          </button>
        </div>
      </main>
    )
  }

  if (phase === 'break') {
    return (
      <main className="mock-screen narrow">
        <div className="box center">
          <h2>{t('mockBreak')}</h2>
          <div className="bigtimer">{mmss(left)}</div>
          <p className="mut">{t('mockBreakText')}</p>
          <button className="btn" onClick={() => startModule(sections[sections.indexOf(mod.sec) + 1], 0, 'mix')}>
            {t('mockSkipBreak')}
          </button>
        </div>
      </main>
    )
  }

  if (phase === 'results' && result) return <MockResults result={result} mods={mods} picks={picks} onExit={onExit} />

  // модуль или обзор модуля
  const answered = mod.qs.filter(x => picks[x.id] !== undefined).length
  const low = left <= 300

  return (
    <div className="mock-screen exam">
      <header className="exambar">
        <div className="eb-left">
          <b>{modTitle}</b>
          <button className="linkbtn" onClick={() => setConfirmExit(true)}>
            {t('mockExit')}
          </button>
        </div>
        <div className={`eb-timer ${low ? 'low' : ''}`} aria-live={low ? 'polite' : 'off'}>
          {hideTimer ? <span className="mut">{t('mockTimerHidden')}</span> : mmss(left)}
          <button className="linkbtn" onClick={() => setHideTimer(h => !h)}>
            {t(hideTimer ? 'mockShow' : 'mockHide')}
          </button>
        </div>
        <div className="eb-right">
          {mod.sec === 'm' && (
            <>
              <a className="btn sm alt" href={DESMOS} target="_blank" rel="noreferrer">
                {t('mockDesmos')}
              </a>
              <button className="btn sm alt" onClick={() => setRefOpen(o => !o)} aria-expanded={refOpen}>
                {t('mockRef')}
              </button>
            </>
          )}
        </div>
      </header>

      {refOpen && <ReferenceSheet onClose={() => setRefOpen(false)} />}

      {confirmExit && (
        <div className="exitconfirm box" role="alertdialog" aria-label={t('mockExitQ')}>
          <p>{t('mockExitQ')}</p>
          <div className="foot">
            <button className="btn alt" onClick={() => setConfirmExit(false)}>
              {t('mockContinue')}
            </button>
            <button className="btn" onClick={onExit}>
              {t('mockExitYes')}
            </button>
          </div>
        </div>
      )}

      {phase === 'review' ? (
        <main className="exam-body review">
          <h2>{t('mockCheckWork')}</h2>
          <p className="mut">{t('mockReviewText', { a: answered, n: mod.qs.length })}</p>
          <QGrid mod={mod} picks={picks} marked={marked} current={-1} onGo={go} />
          <div className="legend mut small">
            <span>
              <i className="sq ans" /> {t('mockAnswered')}
            </span>
            <span>
              <i className="sq" /> {t('mockUnanswered')}
            </span>
            <span>
              <i className="sq mk" /> {t('mockMarked')}
            </span>
          </div>
        </main>
      ) : (
        <main className={`exam-body ${q.passage ? 'split' : ''}`} key={q.id}>
          {q.passage && <div className="pz">{q.passage}</div>}
          <div className="exam-q">
            <div className="qhead">
              <span className="qnum">{qi + 1}</span>
              <button className="markbtn" aria-pressed={!!marked[q.id]} onClick={() => setMarked(m => ({ ...m, [q.id]: !m[q.id] }))}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 3 H18 V21 L12 16 L6 21Z" />
                </svg>
                {t('mockMark')}
              </button>
            </div>
            {q.lead && <p className="mut">{q.lead}</p>}
            <p className="q">{q.question}</p>
            <div className="opts">
              {q.order.map((o, j) => (
                <button key={j} className={`opt ${picks[q.id] === j ? 'sel' : ''}`} aria-pressed={picks[q.id] === j} onClick={() => setPicks(p => ({ ...p, [q.id]: j }))}>
                  <span>{LETTERS[j]}</span>
                  {q.choices[o]}
                </button>
              ))}
            </div>
          </div>
        </main>
      )}

      {navOpen && phase === 'module' && (
        <div className="navpop box">
          <QGrid mod={mod} picks={picks} marked={marked} current={qi} onGo={go} />
          <button className="btn sm alt" onClick={() => { flushTime(); setNavOpen(false); setPhase('review') }}>
            {t('mockGoReview')}
          </button>
        </div>
      )}

      <footer className="exambot">
        <button className="btn sm alt" onClick={() => (phase === 'review' ? go(mod.qs.length - 1) : go(qi - 1))} disabled={phase === 'module' && qi === 0}>
          {t('back')}
        </button>
        {phase === 'module' ? (
          <button className="qcounter" onClick={() => setNavOpen(o => !o)} aria-expanded={navOpen}>
            {t('mockQOf', { a: qi + 1, b: mod.qs.length })}
          </button>
        ) : (
          <span />
        )}
        {phase === 'review' ? (
          <button className="btn sm" onClick={submitModule}>
            {t(mod.idx === 0 ? 'mockSubmitMod' : sections.indexOf(mod.sec) + 1 < sections.length ? 'mockSubmitSec' : 'mockSubmitExam')}
          </button>
        ) : (
          <button className="btn sm" onClick={() => (qi + 1 < mod.qs.length ? go(qi + 1) : (flushTime(), setPhase('review')))}>
            {t('next')}
          </button>
        )}
      </footer>
    </div>
  )
}

function QGrid({ mod, picks, marked, current, onGo }: { mod: Mod; picks: Record<string, number>; marked: Record<string, boolean>; current: number; onGo: (i: number) => void }) {
  return (
    <div className="qgrid">
      {mod.qs.map((x, i) => (
        <button
          key={x.id}
          className={`sq ${picks[x.id] !== undefined ? 'ans' : ''} ${marked[x.id] ? 'mk' : ''} ${i === current ? 'cur' : ''}`}
          onClick={() => onGo(i)}
          aria-current={i === current ? 'true' : undefined}
        >
          {i + 1}
        </button>
      ))}
    </div>
  )
}

/** Справочник формул (как на экзамене; текст свой). */
function ReferenceSheet({ onClose }: { onClose: () => void }) {
  const { t } = useI18n()
  const rows: [string, string][] = [
    ['Circle', 'A = πr²,  C = 2πr'],
    ['Rectangle', 'A = lw'],
    ['Triangle', 'A = ½bh'],
    ['Right triangle', 'a² + b² = c²'],
    ['30°-60°-90°', 'x,  x√3,  2x'],
    ['45°-45°-90°', 's,  s,  s√2'],
    ['Box', 'V = lwh'],
    ['Cylinder', 'V = πr²h'],
    ['Sphere', 'V = 4/3 πr³'],
    ['Cone', 'V = 1/3 πr²h'],
    ['Pyramid', 'V = 1/3 lwh'],
    ['Circle', '360° = 2π radians'],
    ['Triangle', 'angles sum to 180°'],
  ]
  return (
    <aside className="refsheet box">
      <div className="row">
        <h3>{t('mockRef')}</h3>
        <button className="linkbtn" onClick={onClose}>
          {t('close')}
        </button>
      </div>
      <dl>
        {rows.map(([k, v], i) => (
          <div key={i}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}

function MockResults({ result, mods, picks, onExit }: { result: MockResult; mods: Mod[]; picks: Record<string, number>; onExit: () => void }) {
  const { t } = useI18n()
  const [only, setOnly] = useState<'all' | 'wrong'>('wrong')
  const [open, setOpen] = useState<string | null>(null)
  const all = mods.flatMap(m => m.qs.map(q => ({ q, m, pick: picks[q.id], ok: picks[q.id] !== undefined && q.order[picks[q.id]] === q.answer })))
  const shown = only === 'all' ? all : all.filter(x => !x.ok)
  const byDomain = useMemo(() => {
    const out = DOMAINS.map(d => ({ id: d.id, sec: d.sec, n: 0, ok: 0 }))
    for (const x of all) {
      const id = UNITS[x.q.track][x.q.unitIndex].id
      const d = out.find(o => DOMAINS.find(dd => dd.id === o.id)!.units.includes(id))
      if (d) {
        d.n++
        if (x.ok) d.ok++
      }
    }
    return out.filter(d => d.n > 0)
  }, [all])

  return (
    <main className="mock-screen results">
      <section className="box mock-total">
        <span className="mut">{t(result.total ? 'mockTotal' : 'mockSection')}</span>
        <b>{result.total ?? (result.r ?? result.m)!.score}</b>
        <span className="mut small">
          {result.total
            ? t('scoreRange', { lo: result.r!.lo + result.m!.lo, hi: result.r!.hi + result.m!.hi })
            : t('scoreRange', { lo: (result.r ?? result.m)!.lo, hi: (result.r ?? result.m)!.hi })}
        </span>
        <span className="mut small">{t('mockMinutes', { m: result.minutes })}</span>
      </section>

      <div className="mrow">
        {(['r', 'm'] as const).map(sec => {
          const s = result[sec]
          if (!s) return null
          return (
            <section key={sec} className="box mock-sec">
              <h3>{trackName(t, sec)}</h3>
              <b className="secscore">{s.score}</b>
              <p className="mut small">{t('scoreRange', { lo: s.lo, hi: s.hi })}</p>
              <p>{t('mockCorrect', { ok: s.ok, n: s.n })}</p>
              <p className="mut small">{t('mockMods', { a: s.mod[0], b: s.mod[1] })}</p>
              <p className="tip">{t(s.route === 'hard' ? 'mockRouteHard' : 'mockRouteEasy')}</p>
            </section>
          )
        })}
      </div>

      <section className="box">
        <h3>{t('anDomains')}</h3>
        <ul className="bars">
          {byDomain.map(d => (
            <li key={d.id}>
              <span className="lbl">{t(`dom_${d.id}`)}</span>
              <span className="track">
                <i style={{ width: `${Math.max(2, (d.ok / d.n) * 100)}%` }} />
              </span>
              <span className="val">
                {d.ok}/{d.n}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="box">
        <div className="row">
          <h3>{t('mockAnswers')}</h3>
          <div className="seg" role="group">
            <button aria-pressed={only === 'wrong'} onClick={() => setOnly('wrong')}>
              {t('mockOnlyWrong', { n: all.filter(x => !x.ok).length })}
            </button>
            <button aria-pressed={only === 'all'} onClick={() => setOnly('all')}>
              {t('mockAll', { n: all.length })}
            </button>
          </div>
        </div>
        <ul className="qlist">
          {shown.map(x => (
            <li key={x.q.id} className={`qitem ${x.ok ? '' : 'isdue'}`}>
              <button className="qrow" onClick={() => setOpen(o => (o === x.q.id ? null : x.q.id))} aria-expanded={open === x.q.id}>
                <span className={`mark ${x.ok ? 'ok' : 'no'}`}>{x.ok ? '✓' : '✗'}</span>
                <span className="qtext">{x.q.question}</span>
                <span className="mut small">
                  {t('mockModule', { s: trackName(t, x.m.sec), n: x.m.idx + 1 })}
                </span>
              </button>
              {open === x.q.id && (
                <div className="fb">
                  {x.q.passage && <div className="pz">{x.q.passage}</div>}
                  <p>
                    {x.pick === undefined ? t('mockNoAnswer') : t('mockYour', { a: x.q.choices[x.q.order[x.pick]] })}
                    <br />
                    <b>{t('rightAnswer', { a: x.q.choices[x.q.answer].replace(/\.$/, '') })}</b>
                  </p>
                  <p>{x.q.explanation}</p>
                  <ol className="steps">
                    {x.q.steps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </div>
              )}
            </li>
          ))}
        </ul>
        <p className="mut small">{t('mockToMistakes')}</p>
      </section>

      <div className="foot">
        <button className="btn" onClick={onExit}>
          {t('mockDone')}
        </button>
      </div>
    </main>
  )
}
