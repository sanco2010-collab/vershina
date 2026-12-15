import { useI18n } from '../i18n'
import { liveStreak } from '../lib/progress'
import type { Progress } from '../lib/types'
import { Avatar } from './Avatar'
import { AvatarPicker } from './AvatarPicker'
import { applySkin, useSkin, type Skin } from '../lib/skin'
import { transition } from '../lib/transition'
import { useRef, useState } from 'react'
import { makeBackup, readBackup } from '../lib/storage'
import { Badges } from './Badges'

interface Props {
  progress: Progress
  userName: string
  email: string
  onAvatar: (id: string) => void
  onWrapped: () => void
  onRestore: (p: Progress) => void
}

export function Profile({ progress, userName, email, onAvatar, onWrapped, onRestore }: Props) {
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
      <SkinPicker />
      <BackupBox progress={progress} userName={userName} onRestore={onRestore} />
      <p className="note">{t('appVersion', { v: __APP_VERSION__ })}</p>
    </main>
  )
}

function SkinPicker() {
  const { t } = useI18n()
  const skin = useSkin()
  const opts: [Skin, string][] = [
    ['night', t('skinNight')],
    ['nb', t('skinNb')],
  ]
  return (
    <section className="skinpick">
      <h3>{t('skinTitle')}</h3>
      <div className="vatabs" role="radiogroup" aria-label={t('skinTitle')}>
        {opts.map(([k, s]) => (
          <button key={k} type="button" role="radio" aria-checked={skin === k} aria-selected={skin === k} className="vatab" onClick={() => skin !== k && transition(() => applySkin(k))}>
            {s}
          </button>
        ))}
      </div>
      <p className="mut">{t('skinHint')}</p>
    </section>
  )
}

/** Перенос прогресса: сохранить в файл и загрузить на другом компьютере (Windows ↔ Mac). */
function BackupBox({ progress, userName, onRestore }: { progress: Progress; userName: string; onRestore: (p: Progress) => void }) {
  const { lang, t } = useI18n()
  const file = useRef<HTMLInputElement>(null)
  const [found, setFound] = useState<ReturnType<typeof readBackup>>(null)
  const [err, setErr] = useState(false)
  const save = () => {
    const b = makeBackup(userName, progress)
    const blob = new Blob([JSON.stringify(b)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `vershina-${userName.replace(/[^\p{L}\p{N}]+/gu, '-') || 'progress'}-${b.exportedAt.slice(0, 10)}.json`
    document.body.append(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
  }
  const pick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    const b = f.size < 8_000_000 ? readBackup(await f.text()) : null
    setErr(!b)
    setFound(b)
  }
  const date = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(lang === 'kk' ? 'kk-KZ' : lang === 'en' ? 'en-US' : 'ru-RU', { dateStyle: 'long' }).format(new Date(iso))
    } catch {
      return iso.slice(0, 10)
    }
  }
  return (
    <section className="backup">
      <h3>{t('backupTitle')}</h3>
      <p className="mut">{t('backupText')}</p>
      <div className="acts">
        <button type="button" className="btn sm" onClick={save}>
          {t('backupSave')}
        </button>
        <button type="button" className="btn sm alt" onClick={() => file.current?.click()}>
          {t('backupLoad')}
        </button>
        <input ref={file} type="file" accept=".json,application/json" hidden onChange={pick} />
      </div>
      {err && (
        <p className="vaerr" role="alert">
          {t('backupBad')}
        </p>
      )}
      {found && (
        <div className="box backupfound" role="alert">
          <p>{t('backupFound', { name: found.name || '—', date: date(found.exportedAt), n: found.progress.answered, xp: found.progress.xp })}</p>
          <p className="mut small">{t('backupWarn')}</p>
          <div className="acts">
            <button
              type="button"
              className="btn sm gold"
              onClick={() => {
                onRestore(found.progress)
                setFound(null)
              }}
            >
              {t('backupApply')}
            </button>
            <button type="button" className="btn sm alt" onClick={() => setFound(null)}>
              {t('cancel')}
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
