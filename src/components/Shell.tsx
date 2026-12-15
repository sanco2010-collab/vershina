import { useState, type ReactNode } from 'react'
import { useI18n, type Lang } from '../i18n'
import type { ScoreEstimate } from '../lib/ability'
import { MIN_ANSWERS } from '../lib/ability'
import type { Theme } from '../lib/theme'
import type { Progress } from '../lib/types'
import { Avatar } from './Avatar'
import { LangSwitch } from './LangSwitch'
import { Flame } from './Streak'
import { FocusTimer } from './FocusTimer'
import { activeToday, liveStreak } from '../lib/progress'
import { Logo } from './Scene'

export type Page = 'home' | 'map' | 'bank' | 'mocks' | 'mistakes' | 'vocab' | 'tutor' | 'battle' | 'analytics' | 'leaders' | 'profile' | 'streak'

interface Props {
  page: Page
  onPage: (p: Page) => void
  progress: Progress
  score: ScoreEstimate
  userName: string
  theme: Theme
  onTheme: (t: Theme) => void
  onCheck: () => void
  onLang: (l: Lang) => void
  onLogOut: () => void
  children: ReactNode
}

const NAV: { id: Page; key: string; icon: ReactNode }[] = [
  { id: 'home', key: 'navHome', icon: <path d="M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4Z" /> },
  { id: 'map', key: 'navLearn', icon: <path d="M3 20 L9 9 L12 14 L15 8 L21 20Z" /> },
  { id: 'bank', key: 'navBank', icon: <path d="M5 4 H15 L19 8 V20 H5Z M8 11 H16 M8 15 H16" /> },
  { id: 'mocks', key: 'navMocks', icon: <path d="M12 4 A8 8 0 1 0 12.01 4 M12 8 V12 L15 14 M9 2 H15" /> },
  { id: 'mistakes', key: 'navMistakes', icon: <path d="M12 3 C7 3 4 6.5 4 10.5 C4 13 5.2 14.8 7 16 V20 H17 V16 C18.8 14.8 20 13 20 10.5 C20 6.5 17 3 12 3Z M9 11 L15 11 M12 8 L12 14" /> },
  { id: 'vocab', key: 'navVocab', icon: <path d="M4 5 C7 4 10 4 12 6 C14 4 17 4 20 5 V19 C17 18 14 18 12 20 C10 18 7 18 4 19Z M12 6 V20" /> },
  { id: 'tutor', key: 'navTutor', icon: <path d="M12 3 L14 8 L19 9 L15 13 L16 18 L12 15.5 L8 18 L9 13 L5 9 L10 8Z" /> },
  { id: 'battle', key: 'navBattle', icon: <path d="M5 19 L15 9 M15 9 L13 5 L19 5 L19 11 L15 9 M19 19 L9 9 M5 5 L5 11 L9 9 L11 5Z" /> },
  { id: 'analytics', key: 'navAnalytics', icon: <path d="M4 20 H20 M7 16 V11 M12 16 V6 M17 16 V9" /> },
  { id: 'leaders', key: 'navLeaders', icon: <path d="M4 20 V13 H9 V20 M9 20 V8 H15 V20 M15 20 V11 H20 V20 M4 20 H20" /> },
  { id: 'profile', key: 'navProfile', icon: <path d="M12 12 A4 4 0 1 0 12 4 A4 4 0 1 0 12 12Z M4 21 C4 15 20 15 20 21" /> },
]

/** Группы бокового меню. */
const GROUPS: { key: string; ids: Page[] }[] = [
  { key: 'grpLearn', ids: ['home', 'map', 'bank', 'mocks'] },
  { key: 'grpReview', ids: ['mistakes', 'vocab', 'tutor'] },
  { key: 'grpTogether', ids: ['battle', 'leaders'] },
  { key: 'grpMe', ids: ['analytics', 'profile'] },
]
/** Нижняя панель на телефоне: 4 главных пункта + «Ещё». */
const PHONE: Page[] = ['home', 'map', 'mocks', 'mistakes']
const SOON: Page[] = ['battle', 'leaders']

/** Каркас приложения: боковое меню (на телефоне — снизу) и верхняя панель. */
export function Shell({ page, onPage, progress, score, userName, theme, onTheme, onCheck, onLang, onLogOut, children }: Props) {
  const { t } = useI18n()
  const [more, setMore] = useState(false)
  const go = (p: Page) => {
    setMore(false)
    onPage(p)
  }
  return (
    <div className="shell">
      <nav className="side-nav" aria-label={t('menu')}>
        <div className="logo">
          <Logo />
          {t('appName')}
        </div>
        {GROUPS.map(g => (
          <div key={g.key} className="navgroup">
            <span className="navlabel">{t(g.key)}</span>
            <ul>
              {g.ids.map(id => {
                const n = NAV.find(x => x.id === id)!
                return (
                  <li key={id} className={PHONE.includes(id) ? '' : 'desk-only'}>
                    <NavBtn n={n} page={page} onPage={onPage} />
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        <ul className="phone-only">
          {PHONE.map(id => (
            <li key={id}>
              <NavBtn n={NAV.find(x => x.id === id)!} page={page} onPage={onPage} />
            </li>
          ))}
          <li>
            <button className="navbtn" aria-expanded={more} aria-current={!PHONE.includes(page) ? 'page' : undefined} onClick={() => setMore(m => !m)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12 H5.01 M12 12 H12.01 M19 12 H19.01" />
              </svg>
              <span>{t('navMore')}</span>
            </button>
          </li>
        </ul>
        <div className="navfoot">
          <LangSwitch onLang={onLang} />
          <button className="navbtn small" onClick={onLogOut}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M10 4 H4 V20 H10 M14 8 L18 12 L14 16 M8 12 H18" />
            </svg>
            <span>{t('logOut')}</span>
          </button>
        </div>
      </nav>
      {more && (
        <div className="moresheet" role="dialog" aria-label={t('navMore')}>
          <div className="morebg" onClick={() => setMore(false)} />
          <div className="moregrid">
            {NAV.filter(n => !PHONE.includes(n.id)).map(n => (
              <NavBtn key={n.id} n={n} page={page} onPage={go} />
            ))}
            <div className="morefoot">
              <LangSwitch onLang={onLang} />
              <button className="navbtn small" onClick={onLogOut}>
                <span>{t('logOut')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="shell-main">
        <header className="topbar">
          <button className="btn sm" onClick={onCheck}>
            {t('checkLevel')}
          </button>
          <span className="spacer" />
          <button
            className="themetog"
            role="switch"
            aria-checked={theme === 'dark'}
            aria-label={t(theme === 'dark' ? 'themeLight' : 'themeDark')}
            title={t(theme === 'dark' ? 'themeLight' : 'themeDark')}
            onClick={() => onTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <i />
          </button>
          <FocusTimer />
          <button type="button" className="pill firepill" title={t('skOpen')} aria-label={`${t('skOpen')}: ${t('streakDays', { n: liveStreak(progress) })}`} onClick={() => go('streak')}>
            <Flame lit={activeToday(progress)} /> <b>{liveStreak(progress)}</b>
          </button>
          <span className="pill" title={t('xpTitle')}>
            XP <b>{progress.xp}</b>
          </span>
          <span
            className="score"
            title={
              score.ready
                ? t('scoreTitle', { m: score.m.score, r: score.r.score, lo: score.lo, hi: score.hi })
                : t('scoreNeedMore', { n: Math.max(MIN_ANSWERS - score.m.n, 0) + Math.max(MIN_ANSWERS - score.r.n, 0) })
            }
          >
            <small>{t('satApprox')}</small>
            <b>{score.ready ? score.total : '—'}</b>
          </span>
          <button className="me" onClick={() => onPage('profile')} title={userName}>
            <Avatar id={progress.avatar} size={40} />
          </button>
        </header>
        {children}
      </div>
    </div>
  )
}

function NavBtn({ n, page, onPage }: { n: (typeof NAV)[number]; page: Page; onPage: (p: Page) => void }) {
  const { t } = useI18n()
  return (
    <button className="navbtn" aria-current={page === n.id ? 'page' : undefined} onClick={() => onPage(n.id)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {n.icon}
      </svg>
      <span>{t(n.key)}</span>
      {SOON.includes(n.id) && <em className="soon">{t('soonBadge')}</em>}
    </button>
  )
}
