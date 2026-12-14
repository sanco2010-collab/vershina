import { ALL_TRACKS, UNITS, readyUnits } from '../content'
import { trackName, unitTitle, useI18n } from '../i18n'
import { currentUnit, dailyTasks, daysUntil, isUnitDone, weeklyPace } from '../lib/progress'
import type { Progress, Track } from '../lib/types'
import { dueMistakes } from '../lib/mistakes'
import { Avatar } from './Avatar'
import { StreakCard } from './Streak'
import { RoadCard } from './RoadCard'
import { NbDoodle } from './Scene'
import { useSkin } from '../lib/skin'
import type { MissionItem } from '../lib/plan'

interface Props {
  progress: Progress
  userName: string
  onContinue: (t: Track, i: number) => void
  onSatDate: (d: string) => void
  onPage: (p: 'map' | 'bank' | 'mistakes' | 'profile' | 'streak') => void
  onBuyFreeze: () => void
  onGoal: (g: { target: number; minutes: number }) => void
  onMission: (m: MissionItem) => void
}

/** Звёзды созвездия: складываются в силуэт вершины. Координаты в viewBox 600×260. */
const STARS: [number, number][] = [
  [40, 230], [110, 170], [160, 195], [235, 95], [275, 130], [330, 40], [385, 120], [430, 90], [500, 170], [560, 230],
]
const EXTRA: [number, number][] = [
  [70, 60], [190, 40], [420, 30], [520, 70], [580, 130], [140, 110], [470, 220], [300, 200], [250, 240], [360, 230],
]

/** Сегодняшняя дата над приветствием: «Понедельник, 14 декабря». */
function todayLine(lang: string) {
  try {
    const s = new Intl.DateTimeFormat(lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())
    return s.charAt(0).toUpperCase() + s.slice(1)
  } catch {
    return ''
  }
}

function Constellation() {
  const skin = useSkin()
  if (skin === 'nb') return <NbDoodle />
  const d = STARS.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ')
  return (
    <svg className="constel" viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {EXTRA.map(([x, y], i) => (
        <circle key={`e${i}`} className="tw" cx={x} cy={y} r="1.6" style={{ animationDelay: `${(i % 5) * 0.7}s` }} />
      ))}
      <path className="line" d={d} pathLength={1} />
      <path className="line l2" d="M235 95 L300 150 L385 120 M160 195 L300 150 L500 170" pathLength={1} />
      {STARS.map(([x, y], i) => (
        <circle key={i} className="st" cx={x} cy={y} r={i === 5 ? 6 : 3.6} style={{ animationDelay: `${0.15 * i}s` }} />
      ))}
      <circle className="sunstar" cx="330" cy="40" r="14" />
    </svg>
  )
}

export function Home({ progress, userName, onContinue, onSatDate, onPage, onBuyFreeze, onGoal, onMission }: Props) {
  const { lang, t } = useI18n()
  const tab = progress.tab
  const ci = currentUnit(progress, UNITS[tab], tab)
  const next = ci >= 0 ? UNITS[tab][ci] : null
  const tasks = dailyTasks(progress)
  const ready = ALL_TRACKS.flatMap(k => readyUnits(k))
  const done = ready.filter(u => isUnitDone(progress, u.id)).length
  const days = daysUntil(progress.satDate)
  const pace = weeklyPace(ready.length - done, days)
  const acc = progress.answered ? Math.round((progress.correctTotal / progress.answered) * 100) : 0

  return (
    <main className="home">
      <section className="banner">
        <Constellation />
        <div className="banner-in">
          <p className="nbdate">{todayLine(lang)}</p>
          <h1>{t('hello', { name: userName })}</h1>
          <p>{t('heroText')}</p>
          {next ? (
            <button className="btn gold" onClick={() => onContinue(tab, ci)}>
              {t('continue')}: {unitTitle(lang, next)}
            </button>
          ) : (
            <button className="btn gold" onClick={() => onPage('map')}>
              {t('navLearn')}
            </button>
          )}
        </div>
      </section>

      <aside className="home-side">
        <div className="profcard">
          <button className="profava" onClick={() => onPage('profile')} aria-label={t('chooseAvatar')}>
            <Avatar id={progress.avatar} size={84} />
          </button>
          <h2>{userName}</h2>
          <dl className="stats">
            <div>
              <dt>{t('statAnswered')}</dt>
              <dd>{progress.answered}</dd>
            </div>
            <div>
              <dt>{t('statTopics')}</dt>
              <dd>
                {done}/{ready.length}
              </dd>
            </div>
            <div>
              <dt>{t('statAccuracy')}</dt>
              <dd>{acc}%</dd>
            </div>
          </dl>
        </div>

        <StreakCard progress={progress} onBuyFreeze={onBuyFreeze} onOpen={() => onPage('streak')} />

        <div className="box tasks">
          <h3>{t('tasksTitle')}</h3>
          <ul>
            {tasks.map(k => {
              const ok = k.have >= k.need
              return (
                <li key={k.id} className={ok ? 'done' : ''}>
                  <div className="row">
                    <span>{t(`task_${k.id}`, { n: k.need })}</span>
                    <span className="xpchip">{ok ? t('taskDone') : `+${k.xp} XP`}</span>
                  </div>
                  <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={k.need} aria-valuenow={k.have}>
                    <i style={{ width: `${(k.have / k.need) * 100}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </aside>

      <section className="home-grid">
        <RoadCard progress={progress} onGoal={onGoal} onMission={onMission} />
        <div className="box">
          <h3>{t('yourProgress')}</h3>
          {ALL_TRACKS.map(k => {
            const r = readyUnits(k)
            const d = r.filter(u => isUnitDone(progress, u.id)).length
            return (
              <div key={k}>
                <div className="row">
                  <span>{trackName(t, k)}</span>
                  <span>{t('ofN', { a: d, b: r.length })}</span>
                </div>
                <div className="meter">
                  <i style={{ width: `${(d / r.length) * 100}%` }} />
                </div>
              </div>
            )
          })}
        </div>
        <div className="box satbox">
          <h3>{t('satDateTitle')}</h3>
          <input
            className="dateinput"
            type="date"
            value={progress.satDate}
            onChange={e => onSatDate(e.target.value)}
            aria-label={t('satDateTitle')}
          />
          {days === null ? (
            <p className="mut">{t('satNoDate')}</p>
          ) : days < 0 ? (
            <p className="mut">{t('satPassed')}</p>
          ) : (
            <>
              <p className="countdown">{t('satDaysLeft', { n: days })}</p>
              {pace !== null && <p className="mut">{t('satPace', { n: pace })}</p>}
            </>
          )}
        </div>
        <div className="box bankcta">
          <h3>{t('bankTitle')}</h3>
          <p className="mut">{t('bankText')}</p>
          <div className="acts">
            <button className="btn sm" onClick={() => onPage('bank')}>
              {t('navBank')}
            </button>
            {dueMistakes(progress).length > 0 && (
              <button className="btn sm gold" onClick={() => onPage('mistakes')}>
                {t('mistReview', { n: Math.min(dueMistakes(progress).length, 15) })}
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
