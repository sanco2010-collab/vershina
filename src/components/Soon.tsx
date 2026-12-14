import { useI18n } from '../i18n'

/** Страница раздела, которому нужен сервер (Battle, рейтинг): что там будет и почему пока нельзя. */
export function Soon({ kind }: { kind: 'battle' | 'leaders' }) {
  const { t } = useI18n()
  return (
    <main className="page">
      <h1 className="ptitle">{t(kind === 'battle' ? 'navBattle' : 'navLeaders')}</h1>
      <section className="box soonbox">
        <p className="lead">{t(`soon_${kind}`)}</p>
        <ul className="mock-rules">
          {[1, 2, 3].map(i => (
            <li key={i}>{t(`soon_${kind}_${i}`)}</li>
          ))}
        </ul>
        <p className="mut">{t('soonServer')}</p>
      </section>
    </main>
  )
}
