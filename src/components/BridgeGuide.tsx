import { MATH_TERMS, STEMS, TRANSITIONS, type Transition } from '../content/bridge'
import { useI18n } from '../i18n'

const JOBS: Transition['job'][] = ['contrast', 'result', 'addition', 'example', 'similarity', 'sequence', 'emphasis', 'specify']

/** English Bridge: как читать задания SAT, математические слова, слова-связки — с переводом. */
export function BridgeGuide() {
  const { lang, t } = useI18n()
  const L = lang === 'kk' ? 'kk' : 'ru'
  return (
    <div className="bridgeguide">
      <section className="box">
        <h3>{t('bgStems')}</h3>
        <p className="mut">{t('bgStemsText')}</p>
        <ul className="stems">
          {STEMS.map(s => (
            <li key={s.en}>
              <p className="en">{s.en}</p>
              <p>{s.tr[L]}</p>
              <p className="mut small">{s.tip[L]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="box">
        <h3>{t('bgMath')}</h3>
        <p className="mut">{t('bgMathText')}</p>
        <dl className="glossary">
          {MATH_TERMS.map(x => (
            <div key={x.en}>
              <dt>{x.en}</dt>
              <dd>{x[L]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="box">
        <h3>{t('bgTrans')}</h3>
        <p className="mut">{t('bgTransText')}</p>
        <div className="jobs">
          {JOBS.map(j => (
            <div key={j} className="job">
              <h4>{t(`job_${j}`)}</h4>
              <ul>
                {TRANSITIONS.filter(x => x.job === j).map(x => (
                  <li key={x.en}>
                    <b>{x.en}</b> <span className="mut">{x[L]}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
