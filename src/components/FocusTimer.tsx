import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n'
import { FOCUS_MINUTES, doneToday, focus, focusActive, focusLeft, focusRunning, useFocus } from '../lib/focus'

const mmss = (ms: number) => {
  const s = Math.ceil(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

/** Кнопка таймера фокуса в верхней панели + маленькое окно с выбором времени. */
export function FocusTimer() {
  const { t } = useI18n()
  const s = useFocus()
  const [open, setOpen] = useState(false)
  const [, tick] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!focusRunning(s)) return
    const id = setInterval(() => tick(x => x + 1), 1000)
    return () => clearInterval(id)
  }, [s])
  useEffect(() => {
    if (!open) return
    const away = (e: MouseEvent) => box.current && !box.current.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [open])
  const left = focusLeft(s)
  const active = focusActive(s)
  const total = s.minutes * 60_000
  return (
    <div className="focus" ref={box}>
      <button type="button" className={`pill focuspill${active ? ' on' : ''}`} aria-expanded={open} title={t('focusTitle')} onClick={() => setOpen(o => !o)}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M12 9v4l2.5 2M9 2h6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        {active ? <b>{mmss(left)}</b> : <span className="sr-only">{t('focusTitle')}</span>}
      </button>
      {open && (
        <div className="focuspop" role="dialog" aria-label={t('focusTitle')}>
          <h4>{t('focusTitle')}</h4>
          {active ? (
            <>
              <div className="focusring" style={{ '--p': `${(1 - left / total) * 100}%` } as React.CSSProperties}>
                <b>{mmss(left)}</b>
              </div>
              <div className="acts">
                {focusRunning(s) ? (
                  <button type="button" className="btn sm alt" onClick={() => focus.pause()}>
                    {t('focusPause')}
                  </button>
                ) : (
                  <button type="button" className="btn sm" onClick={() => focus.resume()}>
                    {t('focusResume')}
                  </button>
                )}
                <button type="button" className="btn sm alt" onClick={() => focus.stop()}>
                  {t('focusStop')}
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="mut">{t('focusText')}</p>
              <div className="focusopts">
                {FOCUS_MINUTES.map(m => (
                  <button key={m} type="button" className="btn sm" onClick={() => focus.start(m)}>
                    {t('focusMin', { n: m })}
                  </button>
                ))}
              </div>
            </>
          )}
          <p className="mut small">{t('focusDone', { n: doneToday(s) })}</p>
        </div>
      )}
    </div>
  )
}
