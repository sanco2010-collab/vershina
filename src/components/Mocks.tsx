import { trackName, useI18n } from '../i18n'
import { mockMinutes, mockQuestions, type MockKind } from '../lib/mock'
import type { Progress } from '../lib/types'

interface Props {
  progress: Progress
  onStart: (k: MockKind) => void
}

const KINDS: MockKind[] = ['full', 'half', 'r', 'm']

/** Страница пробников: выбор варианта и история результатов. */
export function Mocks({ progress, onStart }: Props) {
  const { lang, t } = useI18n()
  const fmt = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long' })
  const hist = progress.mocks.slice().reverse()
  const best = progress.mocks.reduce((b, m) => Math.max(b, m.total ?? 0), 0)
  const hm = (min: number) => (min >= 60 ? t('mockHM', { h: Math.floor(min / 60), m: min % 60 }) : t('mockM', { m: min }))

  return (
    <main className="page">
      <h1 className="ptitle">{t('mocksTitle')}</h1>
      <p className="mut lead">{t('mocksText')}</p>

      <div className="mockkinds">
        {KINDS.map(k => (
          <section key={k} className={`box mockkind ${k === 'full' ? 'main' : ''}`}>
            <h3>{t(`mock_${k}`)}</h3>
            <p className="mut">{t(`mockDesc_${k}`)}</p>
            <p className="meta">{t('mockMeta', { n: mockQuestions(k), t: hm(mockMinutes(k)) })}</p>
            <button className="btn" onClick={() => onStart(k)}>
              {t('mockBegin')}
            </button>
          </section>
        ))}
      </div>

      <section className="box">
        <div className="row">
          <h3>{t('mockHistory')}</h3>
          {best > 0 && <span className="mut">{t('mockBest', { s: best })}</span>}
        </div>
        {hist.length ? (
          <table className="mocktable">
            <thead>
              <tr>
                <th>{t('mockDate')}</th>
                <th>{t('mockKind')}</th>
                <th>{trackName(t, 'r')}</th>
                <th>Math</th>
                <th>{t('mockTotalShort')}</th>
              </tr>
            </thead>
            <tbody>
              {hist.map((m, i) => (
                <tr key={i}>
                  <td>{fmt.format(new Date(`${m.date}T12:00:00`))}</td>
                  <td>{t(`mock_${m.kind}`)}</td>
                  <td>{m.r?.score ?? '—'}</td>
                  <td>{m.m?.score ?? '—'}</td>
                  <td>
                    <b>{m.total ?? '—'}</b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="mut">{t('mockNoHistory')}</p>
        )}
      </section>
    </main>
  )
}
