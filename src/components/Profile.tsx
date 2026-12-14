import { useI18n } from '../i18n'
import { liveStreak } from '../lib/progress'
import type { Progress } from '../lib/types'
import { Avatar } from './Avatar'
import { AvatarPicker } from './AvatarPicker'
import { Badges } from './Badges'

interface Props {
  progress: Progress
  userName: string
  email: string
  onAvatar: (id: string) => void
  onWrapped: () => void
}

export function Profile({ progress, userName, email, onAvatar, onWrapped }: Props) {
  const { t } = useI18n()
  return (
    <main className="page">
      <h1 className="ptitle">{t('profileTitle')}</h1>
      <div className="profhead">
        <Avatar id={progress.avatar} size={112} />
        <div>
          <h2>{userName}</h2>
          <p className="mut">{email}</p>
          <p>
            {t('statAnswered')}: <b>{progress.answered}</b>, XP <b>{progress.xp}</b>, {t('streak')} <b>{liveStreak(progress)}</b>
          </p>
        </div>
      </div>
      <button className="wrapcta" onClick={onWrapped}>
        <b>SAT Wrapped</b>
        <span>{t('wrCta')}</span>
      </button>
      <Badges progress={progress} />
      <AvatarPicker value={progress.avatar} onChange={onAvatar} />
      <p className="note">{t('appVersion', { v: __APP_VERSION__ })}</p>
    </main>
  )
}
