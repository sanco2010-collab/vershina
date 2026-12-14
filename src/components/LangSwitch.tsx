import { LANGS, useI18n, type Lang } from '../i18n'

export function LangSwitch({ onLang }: { onLang: (l: Lang) => void }) {
  const { lang, t } = useI18n()
  return (
    <div className="langs" role="group" aria-label={t('language')}>
      {LANGS.map(l => (
        <button key={l.code} className="lang" aria-pressed={l.code === lang} onClick={() => onLang(l.code)}>
          {l.label}
        </button>
      ))}
    </div>
  )
}
