import { useState } from 'react'
import { TRANSITIONS, bridgeFor, termsIn } from '../content/bridge'
import { WORDS } from '../content/vocab'
import { useI18n } from '../i18n'
import type { AskedQuestion } from '../lib/types'

/**
 * English Bridge в задании: перевод формулировки, подсказка, что проверяет вопрос,
 * и перевод трудных слов из задачи. Только для русского и казахского интерфейса.
 */
export function BridgeHelp({ q }: { q: AskedQuestion }) {
  const { lang, t } = useI18n()
  const [open, setOpen] = useState(false)
  if (lang === 'en') return null
  const L = lang === 'kk' ? 'kk' : 'ru'
  const stem = bridgeFor(q.lead, q.question, L)
  const text = [q.passage, q.lead, q.question, ...q.choices].filter(Boolean).join(' ')
  const words: { en: string; tr: string }[] = []
  if (q.track === 'm') for (const x of termsIn(text)) words.push({ en: x.en, tr: x[L] })
  else {
    const has = (w: string) => new RegExp(`\\b${w}\\b`, 'i').test(text)
    // слова из «Слова» — только если вопрос не про само это слово
    if (q.track !== 'v') for (const w of WORDS) if (has(w.word)) words.push({ en: w.word, tr: w.ru })
    for (const x of TRANSITIONS) if (has(x.en)) words.push({ en: x.en, tr: x[L] })
  }
  if (!stem && !words.length) return null
  return (
    <div className="bridge">
      <button className="bridgebtn" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3 A9 9 0 1 0 12.01 3 M3 12 H21 M12 3 C9 6 9 18 12 21 C15 18 15 6 12 3" />
        </svg>
        {t('bridgeHelp')}
      </button>
      {open && (
        <div className="bridgepanel">
          {stem && (
            <p>
              <b>{t('bridgeTask')}</b> {stem.tr}
              {stem.tip && <span className="mut small"> {stem.tip}</span>}
            </p>
          )}
          {words.length > 0 && (
            <dl>
              {words.slice(0, 8).map(w => (
                <div key={w.en}>
                  <dt>{w.en}</dt>
                  <dd>{w.tr}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      )}
    </div>
  )
}
