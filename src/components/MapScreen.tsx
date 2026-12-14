import { useState } from 'react'
import { ALL_TRACKS, UNITS, readyUnits } from '../content'
import { trackName, unitTitle, useI18n } from '../i18n'
import { currentUnit, isUnitDone, passScore } from '../lib/progress'
import type { Progress, SatTrack, Track } from '../lib/types'
import { TrailMap } from './TrailMap'

interface Props {
  progress: Progress
  onTab: (t: Track) => void
  onUnit: (i: number) => void
  onLocked: (stage: number) => void
  onCheck: (tracks: SatTrack[]) => void
  onReset: () => void
}

export function MapScreen({ progress, onTab, onUnit, onLocked, onCheck, onReset }: Props) {
  const [askReset, setAskReset] = useState(false)
  const { lang, t: tr } = useI18n()
  const t = progress.tab
  const units = UNITS[t]
  const ci = currentUnit(progress, units, t)
  const next = ci >= 0 ? units[ci] : null

  return (
    <main className="main">
      <section>
        <div className="tabs" role="tablist">
          {ALL_TRACKS.map(k => (
            <button key={k} className="tab" role="tab" aria-selected={k === t} onClick={() => onTab(k)}>
              {trackName(tr, k)}
            </button>
          ))}
        </div>
        <TrailMap key={t} track={t} units={units} progress={progress} onUnit={onUnit} onLocked={onLocked} />
      </section>
      <aside className="side">
        <div className="box">
          {next ? (
            <>
              <span className="tag">{tr('nextStep')} · {trackName(tr, t)}</span>
              <h2>{unitTitle(lang, next)}</h2>
              <p className="mut">
                {tr(t === 'v' ? 'nextWords' : 'nextCards', { n: next.cards.length })}
                {tr('nextRest', { q: next.practice.length, need: passScore(next.practice.length) })}
              </p>
              <button className="btn" onClick={() => onUnit(ci)}>
                {tr('continue')}
              </button>
            </>
          ) : (
            <>
              <h2>{tr('allDone')}</h2>
              <p className="mut">{tr('allDoneText')}</p>
            </>
          )}
        </div>
        <div className="box">
          <h3>{tr('yourProgress')}</h3>
          {ALL_TRACKS.map(k => {
            const ready = readyUnits(k)
            const done = ready.filter(u => isUnitDone(progress, u.id)).length
            return (
              <div key={k}>
                <div className="row">
                  <span>{trackName(tr, k)}</span>
                  <span>{tr('ofN', { a: done, b: ready.length })}</span>
                </div>
                <div className="meter">
                  <i style={{ width: `${(done / ready.length) * 100}%` }} />
                </div>
              </div>
            )
          })}
          <h3 style={{ marginTop: 16 }}>{tr('checkLevel')}</h3>
          <div className="acts">
            <button className="btn sm" onClick={() => onCheck(['m'])}>
              {tr('math')}
            </button>
            <button className="btn sm" onClick={() => onCheck(['r'])}>
              {tr('english')}
            </button>
            <button className="btn alt sm" onClick={() => onCheck(['m', 'r'])}>
              {tr('both')}
            </button>
          </div>
          <p className="note">{tr('checkNote')}</p>
        </div>
        <div className="box">
          <h3>{tr('history')}</h3>
          {progress.history.length ? (
            <ul className="hist">
              {progress.history
                .slice(-5)
                .reverse()
                .map((h, i) => (
                  <li key={i}>
                    <span>
                      {h.date}
                      {h.kind === 'placement' ? ` · ${tr('placementShort')}` : ''}
                    </span>
                    <span>
                      {[
                        h.m !== undefined ? `Math ${h.m}/${h.mOf ?? 4}` : '',
                        h.r !== undefined ? `English ${h.r}/${h.rOf ?? 4}` : '',
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  </li>
                ))}
            </ul>
          ) : (
            <p className="mut">{tr('historyEmpty')}</p>
          )}
        </div>
        <div>
          {askReset ? (
            <div className="conf">
              <span>{tr('resetAsk')}</span>
              <button className="btn sm" onClick={() => { setAskReset(false); onReset() }}>
                {tr('resetYes')}
              </button>
              <button className="btn alt sm" onClick={() => setAskReset(false)}>
                {tr('cancel')}
              </button>
            </div>
          ) : (
            <button className="link" onClick={() => setAskReset(true)}>
              {tr('resetLink')}
            </button>
          )}
          <p className="note">{tr('sampleNote')}</p>
        </div>
      </aside>
    </main>
  )
}
