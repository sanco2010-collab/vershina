import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'

/** В приложении для компьютера: показывает кнопку «Обновить», когда новая версия уже скачана. */
export function UpdateBanner() {
  const { t } = useI18n()
  const [version, setVersion] = useState<string | null>(null)
  useEffect(() => {
    const on = (e: Event) => setVersion(String((e as CustomEvent).detail))
    window.addEventListener('vershina-update', on)
    return () => window.removeEventListener('vershina-update', on)
  }, [])
  if (!version) return null
  return (
    <div className="update" role="status">
      <span>{t('updateReady', { v: version })}</span>
      <button className="btn sm gold" onClick={() => location.reload()}>
        {t('updateBtn')}
      </button>
    </div>
  )
}
