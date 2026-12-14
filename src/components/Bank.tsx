import { useMemo, useState } from 'react'
import { ALL_TRACKS, BANK, UNITS } from '../content'
import { trackName, unitTitle, useI18n } from '../i18n'
import { activeMistakes } from '../lib/mistakes'
import type { Progress, Track } from '../lib/types'

interface Props {
  progress: Progress
  onSolve: (ids: string[]) => void
  onToggleSave: (id: string) => void
}

type Scope = 'all' | 'mistakes' | 'saved'
const PAGE = 30

const shuffle = <T,>(a: T[]) => {
  const b = a.slice()
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[b[i], b[j]] = [b[j], b[i]]
  }
  return b
}

/** Банк заданий: фильтры по разделу, сложности, «мои ошибки» и «сохранённые». */
export function Bank({ progress, onSolve, onToggleSave }: Props) {
  const { lang, t } = useI18n()
  const [scope, setScope] = useState<Scope>('all')
  const [track, setTrack] = useState<Track | 'all'>('all')
  const [level, setLevel] = useState<number>(0)
  const [shown, setShown] = useState(PAGE)

  const mistakes = useMemo(() => activeMistakes(progress), [progress])
  const list = useMemo(
    () =>
      BANK.filter(
        b =>
          (track === 'all' || b.track === track) &&
          (!level || b.level === level) &&
          (scope === 'all' || (scope === 'mistakes' ? mistakes : progress.saved).includes(b.q.id)),
      ),
    [track, level, scope, mistakes, progress.saved],
  )
  const reset = () => setShown(PAGE)
  const empty = scope === 'mistakes' ? 'bankEmptyMistakes' : scope === 'saved' ? 'bankEmptySaved' : 'bankEmpty'
  const n = Math.min(10, list.length)

  return (
    <main className="page">
      <h1 className="ptitle">{t('bankTitle')}</h1>
      <p className="mut lead">{t('bankText')}</p>

      <div className="tabs" role="tablist">
        {(['all', 'mistakes', 'saved'] as Scope[]).map(s => (
          <button key={s} className="tab" role="tab" aria-selected={scope === s} onClick={() => { setScope(s); reset() }}>
            {t(s === 'all' ? 'bankAll' : s === 'mistakes' ? 'bankMistakes' : 'bankSaved')}
            {s !== 'all' && <span className="count">{(s === 'mistakes' ? mistakes : progress.saved).length}</span>}
          </button>
        ))}
      </div>

      <div className="filters">
        <label className="field">
          {t('filterSection')}
          <select value={track} onChange={e => { setTrack(e.target.value as Track | 'all'); reset() }}>
            <option value="all">{t('bankAll')}</option>
            {ALL_TRACKS.map(k => (
              <option key={k} value={k}>
                {trackName(t, k)}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          {t('filterLevel')}
          <select value={level} onChange={e => { setLevel(Number(e.target.value)); reset() }}>
            <option value={0}>{t('bankAll')}</option>
            {[1, 2, 3].map(l => (
              <option key={l} value={l}>
                {t(`level${l}`)}
              </option>
            ))}
          </select>
        </label>
        <div className="filters-go">
          <span className="mut">{t('bankCount', { n: list.length })}</span>
          <button className="btn" disabled={!list.length} onClick={() => onSolve(shuffle(list).slice(0, n).map(b => b.q.id))}>
            {t('solveN', { n: n || 10 })}
          </button>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="emptynote">{t(empty)}</p>
      ) : (
        <ul className="qlist">
          {list.slice(0, shown).map(b => {
            const u = UNITS[b.track][b.unitIndex]
            const isSaved = progress.saved.includes(b.q.id)
            return (
              <li key={b.q.id} className="qitem">
                <div className="qmeta">
                  <span className={`lvl l${b.level}`}>{t(`level${b.level}`)}</span>
                  <span className="mut">
                    {trackName(t, b.track)}: {unitTitle(lang, u)}
                  </span>
                </div>
                <p className="qtext">{b.q.question}</p>
                <div className="qacts">
                  <button className="savebtn" aria-pressed={isSaved} onClick={() => onToggleSave(b.q.id)}>
                    {t(isSaved ? 'savedQ' : 'saveQ')}
                  </button>
                  <button className="btn sm" onClick={() => onSolve([b.q.id])}>
                    {t('solve')}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
      {shown < list.length && (
        <div className="more">
          <button className="btn alt" onClick={() => setShown(s => s + PAGE)}>
            {t('showMore')}
          </button>
        </div>
      )}
    </main>
  )
}
