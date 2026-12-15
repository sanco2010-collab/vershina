import { transition } from './lib/transition'
import { chime, focus } from './lib/focus'
import { StreakCelebrate, StreakPage } from './components/StreakPage'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthScreen } from './components/AuthScreen'
import { CheckPicker } from './components/CheckPicker'
import { Bank } from './components/Bank'
import { Analytics } from './components/Analytics'
import { Mistakes } from './components/Mistakes'
import { MockExam, type MockAnswer } from './components/MockExam'
import { Mocks } from './components/Mocks'
import { Vocab } from './components/Vocab'
import { TutorPage } from './components/TutorPage'
import { Soon } from './components/Soon'
import { Wrapped } from './components/Wrapped'
import { grantBadges } from './lib/achievements'
import { applyGrade } from './lib/vocab'
import type { MockKind, MockResult } from './lib/mock'
import { setReason } from './lib/mistakes'
import { UpdateBanner } from './components/UpdateBanner'
import { Home } from './components/Home'
import { Profile } from './components/Profile'
import { Shell, type Page } from './components/Shell'
import { MapScreen } from './components/MapScreen'
import { SessionScreen, type Outcome } from './components/SessionScreen'
import { Welcome } from './components/Welcome'
import { UNITS } from './content'
import { I18nContext, makeT, useI18n, type Lang } from './i18n'
import { loadAccounts, saveAccounts, type AccountStore } from './lib/accounts'
import {
  applyCheck, applyPlacement, buyFreeze, completeLesson, dailyTasks, dayString, estimateScore, freshProgress, isStageOpen, isUnitOpen,
  recordAnswer, recordLessonDone, recordMock, toggleSaved, applyDayGoal,
} from './lib/progress'
import { checkSession, lessonSession, placementKnown, placementSession, practiceSession, reviewSession, similarSession, topicDrill, vocabQuiz, resultsByUnit, resultsFor, trackTotal, type Session } from './lib/sessions'
import { loadProgress, saveProgress } from './lib/storage'
import { applyTheme, loadTheme, type Theme } from './lib/theme'
import type { AskedQuestion, CheckResult, Progress, SatTrack, Track } from './lib/types'

type View = 'welcome' | 'page' | 'session' | 'pick' | 'mock'
const SAT_UNITS = { m: UNITS.m, r: UNITS.r }

export default function App() {
  const [store, setStore] = useState<AccountStore>(loadAccounts)
  useEffect(() => saveAccounts(store), [store])
  const [theme, setTheme] = useState<Theme>(loadTheme)
  useEffect(() => applyTheme(theme), [theme])
  const i18n = useMemo(() => ({ lang: store.lang, t: makeT(store.lang) }), [store.lang])
  useEffect(() => {
    document.documentElement.lang = store.lang
    document.title = `${i18n.t('appName')} SAT`
  }, [store.lang, i18n])
  const setLang = (lang: Lang) => setStore(s => ({ ...s, lang }))
  const account = store.accounts.find(a => a.id === store.currentId) ?? null

  return (
    <I18nContext.Provider value={i18n}>
      {account ? (
        <Learner
          key={account.id}
          accountId={account.id}
          userName={account.name}
          email={account.email}
          theme={theme}
          onTheme={setTheme}
          onLang={setLang}
          onLogOut={() => setStore(s => ({ ...s, currentId: null }))}
        />
      ) : (
        <AuthScreen store={store} onStore={setStore} onLang={setLang} />
      )}
      <UpdateBanner />
    </I18nContext.Provider>
  )
}

interface LearnerProps {
  accountId: string
  userName: string
  email: string
  theme: Theme
  onTheme: (t: Theme) => void
  onLang: (l: Lang) => void
  onLogOut: () => void
}

/** Всё приложение для вошедшего ученика: свой прогресс у каждого аккаунта. */
function Learner({ accountId, userName, email, theme, onTheme, onLang, onLogOut }: LearnerProps) {
  const [progress, setProgressRaw] = useState<Progress>(() => loadProgress(accountId))
  /** Любое изменение прогресса проходит через цель XP на день (ударный режим). */
  const setProgress = useCallback(
    (u: Progress | ((p: Progress) => Progress)) =>
      setProgressRaw(prev => {
        const next = typeof u === 'function' ? u(prev) : u
        return next === prev ? prev : applyDayGoal(prev, next)
      }),
    [],
  )
  const [view, setView] = useState<View>(() => (progress.placed ? 'page' : 'welcome'))
  const [page, setPage] = useState<Page>('home')
  const [session, setSession] = useState<Session | null>(null)
  const [mockKind, setMockKind] = useState<MockKind | null>(null)
  const [sessionKey, setSessionKey] = useState(0)
  const [toast, setToast] = useState<{ k: string; vars?: Record<string, number> } | null>(null)

  useEffect(() => saveProgress(accountId, progress), [accountId, progress])
  // новые достижения: записать, дать XP и показать тост
  useEffect(() => {
    const g = grantBadges(progress)
    if (!g.earned.length) return
    setProgress(p => grantBadges(p).progress)
    setToast({ k: 'badgeToast', vars: { n: g.earned.length } })
  }, [progress])
  const [wrappedOpen, setWrappedOpen] = useState(false)
  // таймер фокуса: проверяем раз в секунду на любом экране
  useEffect(() => {
    const id = setInterval(() => {
      if (focus.check()) {
        chime()
        setToast({ k: 'focusEnd' })
      }
    }, 1000)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(id)
  }, [toast])

  const start = (s: Session) =>
    transition(() => {
      setSession(s)
      setSessionKey(k => k + 1)
      setView('session')
      window.scrollTo(0, 0)
    })

  const goPage = (p: Page) => {
    if (view === 'page' && p === page) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    transition(() => {
      setPage(p)
      setView('page')
      window.scrollTo(0, 0)
    })
  }

  const openUnitOf = (t: Track, i: number) => {
    const u = UNITS[t][i]
    if (u.comingSoon) setToast({ k: 'soonToast' })
    else if (u.stage > UNITS[t][0].stage && !isStageOpen(progress, UNITS[t], u.stage)) setToast({ k: 'stageLockedToast', vars: { n: u.stage - 1 } })
    else if (!isUnitOpen(progress, UNITS[t], t, i)) setToast({ k: 'lockedToast' })
    else start(lessonSession(t, i))
  }

  /** Записать результат и выдать XP за ежедневные задания, которые только что выполнены. */
  const withTasks = (before: Progress, after: Progress): Progress => {
    const was = dailyTasks(before)
    const now = dailyTasks(after)
    const gained = now.filter((k, i) => k.have >= k.need && was[i].have < was[i].need && was[i].id === k.id)
    if (!gained.length) return after
    const xp = gained.reduce((s, k) => s + k.xp, 0)
    setToast({ k: 'taskToast', vars: { n: xp } })
    return { ...after, xp: after.xp + xp }
  }

  const onAnswer = (q: AskedQuestion, ok: boolean, sec: number) => {
    setProgress(p => {
      let n = recordAnswer(p, q.id, q.track, ok, new Date(), { sec, src: session?.kind, reviewOf: q.reviewOf })
      if (ok && session?.kind !== 'placement') n = { ...n, xp: n.xp + 10 }
      return withTasks(p, n)
    })
  }

  /** Запись результата теста в историю: ответы и примерный балл по каждому проверенному разделу. */
  const historyEntry = (s: Session, answers: boolean[]): CheckResult => {
    const est = estimateScore(progress)
    const e: CheckResult = { date: dayString(new Date()), kind: s.kind === 'placement' ? 'placement' : 'check' }
    for (const t of s.tracks ?? []) {
      const r = resultsFor(s, answers, t)
      const c = r.filter(Boolean).length
      const of = trackTotal(s, t)
      if (t === 'm') Object.assign(e, { m: c, mOf: of, mScore: est.m.score })
      else Object.assign(e, { r: c, rOf: of, rScore: est.r.score })
    }
    return e
  }

  const finish = (answers: boolean[]): Outcome => {
    const s = session!
    let n = progress
    let credited: string[] = []
    const correct = answers.filter(Boolean).length
    if (s.kind === 'lesson') {
      const before = n
      n = completeLesson(n, s.track!, s.unitIndex!, UNITS[s.track!][s.unitIndex!].id, correct, answers.length)
      if (n !== before) n = withTasks(before, recordLessonDone(n))
    }
    if (s.kind === 'placement') {
      n = applyPlacement(n, { m: placementKnown(s, answers, 'm'), r: placementKnown(s, answers, 'r') }, SAT_UNITS)
      n = { ...n, history: [...n.history, historyEntry(s, answers)].slice(-30) }
    }
    if (s.kind === 'check') {
      const byUnit: Partial<Record<SatTrack, boolean[][]>> = {}
      for (const t of s.tracks ?? []) byUnit[t] = resultsByUnit(s, answers, t)
      const res = applyCheck(n, byUnit, SAT_UNITS)
      credited = res.credited
      n = { ...res.progress, history: [...res.progress.history, historyEntry(s, answers)].slice(-30) }
    }
    setProgress(n)
    return { credited, score: estimateScore(n) }
  }

  const exit = (tab?: Track) => transition(() => {
    const kind = session?.kind
    setSession(null)
    if (tab) setProgress(p => ({ ...p, tab }))
    if (!progress.placed && kind !== 'placement') setView('welcome')
    else {
      setPage(kind === 'review' ? 'mistakes' : kind === 'placement' ? 'home' : page)
      setView('page')
    }
    window.scrollTo(0, 0)
  })

  const retry = () => {
    if (!session) return
    if (session.kind === 'lesson') start(lessonSession(session.track!, session.unitIndex!))
    else if (session.kind === 'check') start(checkSession(session.tracks))
    else if (session.kind === 'practice') start(practiceSession(session.questions.map(q => q.id)))
    else if (session.kind === 'review') start(reviewSession(progress, new Date(), session.questions.map(q => q.reviewOf ?? q.id)))
    else start(placementSession())
  }

  const score = estimateScore(progress)
  const startMock = (k: MockKind) =>
    transition(() => {
      setMockKind(k)
      setSessionKey(x => x + 1)
      setView('mock')
      window.scrollTo(0, 0)
    })
  const finishMock = (answers: MockAnswer[], result: MockResult) =>
    setProgress(p => {
      return withTasks(p, recordMock(p, answers, result))
    })
  const toggleSave = (id: string) => setProgress(p => toggleSaved(p, id))

  return (
    <>
      {view === 'welcome' && (
        <Welcome userName={userName} onPlacement={() => start(placementSession())} onStartZero={() => { setProgress(p => ({ ...p, placed: true })); goPage('home') }} />
      )}
      {view === 'page' && (
        <Shell
          page={page}
          onPage={goPage}
          progress={progress}
          score={score}
          userName={userName}
          theme={theme}
          onTheme={onTheme}
          onCheck={() => transition(() => setView('pick'))}
          onLang={onLang}
          onLogOut={onLogOut}
        >
          {page === 'home' && (
            <Home
              progress={progress}
              userName={userName}
              onContinue={openUnitOf}
              onSatDate={d => setProgress(p => ({ ...p, satDate: d }))}
              onPage={goPage}
              onBuyFreeze={() => { setProgress(p => buyFreeze(p)); setToast({ k: 'freezeBought' }) }}
              onGoal={g => setProgress(p => ({ ...p, goal: g }))}
              onMission={m => {
                if (m.kind === 'review') start(reviewSession(progress))
                else if (m.kind === 'drill') start(topicDrill(progress, m.track!, m.unitIndex!))
                else if (m.kind === 'mock') startMock('half')
                else if (m.kind === 'vocab') goPage('vocab')
                else openUnitOf(m.track!, m.unitIndex!)
              }}
            />
          )}
          {page === 'map' && (
            <MapScreen
              progress={progress}
              onTab={t => setProgress(p => ({ ...p, tab: t }))}
              onUnit={i => openUnitOf(progress.tab, i)}
              onLocked={n => setToast({ k: 'stageLockedToast', vars: { n } })}
              onCheck={tracks => start(checkSession(tracks))}
              onReset={() => { setProgress(p => ({ ...freshProgress(), avatar: p.avatar, satDate: p.satDate })); setView('welcome') }}
            />
          )}
          {page === 'bank' && <Bank progress={progress} onSolve={ids => start(practiceSession(ids))} onToggleSave={toggleSave} />}
          {page === 'mocks' && <Mocks progress={progress} onStart={startMock} />}
          {page === 'vocab' && (
            <Vocab
              progress={progress}
              onGrade={(w, g) =>
                setProgress(p => withTasks(p, applyGrade(p, w, g)))
              }
              onQuiz={() => start(vocabQuiz(progress))}
            />
          )}
          {page === 'mistakes' && <Mistakes progress={progress} onReview={keys => start(reviewSession(progress, new Date(), keys))} />}
          {page === 'tutor' && (
            <TutorPage progress={progress} onSimilar={qid => start(similarSession(qid))} onDrill={(tr, ui) => start(topicDrill(progress, tr, ui))} />
          )}
          {(page === 'battle' || page === 'leaders') && <Soon kind={page} />}
          {page === 'analytics' && (
            <Analytics progress={progress} score={score} onDrill={(tr, ui) => start(topicDrill(progress, tr, ui))} onPage={goPage} />
          )}
          {page === 'streak' && (
            <StreakPage
              progress={progress}
              onGoal={g => setProgress(p => ({ ...p, dayGoal: g }))}
              onBuyFreeze={() => { setProgress(p => buyFreeze(p)); setToast({ k: 'freezeBought' }) }}
            />
          )}
          {page === 'profile' && <Profile progress={progress} userName={userName} email={email} onRestore={p => { setProgressRaw(p); setToast({ k: 'backupRestored' }) }} onAvatar={a => setProgress(p => ({ ...p, avatar: a }))} onWrapped={() => setWrappedOpen(true)} />}
        </Shell>
      )}
      {view === 'pick' && <CheckPicker onPick={tracks => start(checkSession(tracks))} onBack={() => transition(() => setView('page'))} />}
      {view === 'session' && session && (
        <SessionScreen
          key={sessionKey}
          session={session}
          onFinish={finish}
          onAnswer={onAnswer}
          onReason={(key, r) => setProgress(p => setReason(p, key, r))}
          saved={progress.saved}
          onToggleSave={toggleSave}
          onRetry={retry}
          onExit={exit}
          progress={progress}
          onSimilar={qid => start(similarSession(qid))}
        />
      )}
      {view === 'mock' && mockKind && <MockExam key={sessionKey} kind={mockKind} onFinish={finishMock} onExit={() => goPage('mocks')} />}
      {wrappedOpen && <Wrapped progress={progress} userName={userName} onClose={() => setWrappedOpen(false)} />}
      {view === 'page' && progress.celebrate && (
        <StreakCelebrate data={progress.celebrate} progress={progress} onClose={() => setProgress(p => ({ ...p, celebrate: null }))} />
      )}
      {toast && <Toast k={toast.k} vars={toast.vars} />}
    </>
  )
}

function Toast({ k, vars }: { k: string; vars?: Record<string, number> }) {
  const { t } = useI18n()
  return (
    <div className="toast" role="status">
      {t(k, vars)}
    </div>
  )
}
