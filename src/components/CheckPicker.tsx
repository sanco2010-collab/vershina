import { readyUnits } from '../content'
import { useI18n } from '../i18n'
import type { SatTrack } from '../lib/types'

interface Props {
  onPick: (tracks: SatTrack[]) => void
  onBack: () => void
}

const OPTIONS: { tracks: SatTrack[]; title: string; text: string }[] = [
  { tracks: ['m'], title: 'math', text: 'pickM' },
  { tracks: ['r'], title: 'english', text: 'pickR' },
  { tracks: ['m', 'r'], title: 'both', text: 'pickBoth' },
]

/** Выбор, что проверять: математику, английский или оба раздела. */
export function CheckPicker({ onPick, onBack }: Props) {
  const { t } = useI18n()
  return (
    <div className="sess">
      <div className="bar">
        <button className="x" onClick={onBack} aria-label={t('back')}>
          ×
        </button>
      </div>
      <div className="card">
        <h2>{t('pickTitle')}</h2>
        <p className="mut">{t('pickText')}</p>
        <div className="opts">
          {OPTIONS.map(o => {
            const n = o.tracks.reduce((sum, k) => sum + readyUnits(k).length, 0)
            return (
              <button key={o.title} className="opt pick" onClick={() => onPick(o.tracks)}>
                <span>{n}</span>
                <div>
                  <b>{t(o.title)}</b>
                  <br />
                  <small className="mut">
                    {t(o.text)} {t('questionsN', { n })}
                  </small>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
