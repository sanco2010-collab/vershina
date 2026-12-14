import { useI18n } from '../i18n'
import { Scene } from './Scene'

interface Props {
  userName: string
  onPlacement: () => void
  onStartZero: () => void
}

export function Welcome({ userName, onPlacement, onStartZero }: Props) {
  const { t } = useI18n()
  return (
    <section className="hero">
      <Scene />
      <div className="in">
        <h1>{t('hello', { name: userName })}</h1>
        <p>{t('welcomeText')}</p>
        <p className="small">{t('placementNote')}</p>
        <div className="acts">
          <button className="btn" onClick={onPlacement}>
            {t('takePlacement')}
          </button>
          <button className="btn alt" onClick={onStartZero}>
            {t('startZero')}
          </button>
        </div>
      </div>
    </section>
  )
}
