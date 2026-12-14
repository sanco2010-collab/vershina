import { useRef, useState } from 'react'
import { useI18n } from '../i18n'
import { BG_COLORS, BODY_COLORS, CHARS, encodeAvatar, FACES, HATS, isPhoto, MAX_PHOTO_CHARS, NECKS, parseAvatar, TEMPLATES, type AvatarCfg } from '../lib/avatar'
import { Avatar } from './Avatar'

type Tab = 'tpl' | 'make' | 'photo'

/** Читает картинку, режет по центру в квадрат 256×256, отдаёт JPEG data URL. */
function cropPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!/^image\//.test(file.type)) return reject(new Error('type'))
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      try {
        const S = 256
        const cv = document.createElement('canvas')
        cv.width = S
        cv.height = S
        const x = cv.getContext('2d')!
        const m = Math.min(img.naturalWidth, img.naturalHeight)
        x.imageSmoothingQuality = 'high'
        x.drawImage(img, (img.naturalWidth - m) / 2, (img.naturalHeight - m) / 2, m, m, 0, 0, S, S)
        let q = 0.85
        let out = cv.toDataURL('image/jpeg', q)
        while (out.length + 2 > MAX_PHOTO_CHARS && q > 0.4) out = cv.toDataURL('image/jpeg', (q -= 0.15))
        resolve(out)
      } catch (e) {
        reject(e)
      } finally {
        URL.revokeObjectURL(url)
      }
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('load'))
    }
    img.src = url
  })
}

function Swatches({ list, value, onPick, label, own }: { list: string[]; value: string; onPick: (c: string) => void; label: string; own: string }) {
  return (
    <div className="vaswatches" role="radiogroup" aria-label={label}>
      {list.map(c => (
        <button key={c} type="button" role="radio" aria-checked={value === c} className="vasw" style={{ background: '#' + c }} title={'#' + c} onClick={() => onPick(c)} />
      ))}
      <label className={'vasw vasw-own' + (list.includes(value) ? '' : ' on')} title={own}>
        <input type="color" value={'#' + value} aria-label={own} onChange={e => onPick(e.target.value.slice(1).toLowerCase())} />
        <span aria-hidden="true">+</span>
      </label>
    </div>
  )
}

const rnd = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)]

export function AvatarPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const { t } = useI18n()
  const photo = isPhoto(value)
  const [tab, setTab] = useState<Tab>(photo ? 'photo' : value.startsWith('c:') ? 'make' : 'tpl')
  const [last, setLast] = useState<AvatarCfg>(() => parseAvatar(photo ? 'a1' : value))
  const [err, setErr] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const cfg = photo ? last : parseAvatar(value)

  const set = (p: Partial<AvatarCfg>) => {
    const c = { ...cfg, ...p }
    setLast(c)
    onChange(encodeAvatar(c))
  }
  const opts = <K extends 'ch' | 'hat' | 'face' | 'neck'>(group: string, list: readonly AvatarCfg[K][], key: K, size: number, name: (x: AvatarCfg[K]) => string, base?: Partial<AvatarCfg>) => (
    <div className="vaopts" role="radiogroup" aria-label={group}>
      {list.map(x => (
        <button key={x} type="button" role="radio" aria-checked={!photo && cfg[key] === x} className="vaopt" onClick={() => set({ [key]: x } as Partial<AvatarCfg>)}>
          <Avatar id={encodeAvatar({ ...cfg, ...base, [key]: x })} size={size} />
          <span>{name(x)}</span>
        </button>
      ))}
    </div>
  )
  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    try {
      const d = await cropPhoto(f)
      setErr(false)
      onChange('p:' + d)
    } catch {
      setErr(true)
    }
  }
  const tabs: [Tab, string][] = [
    ['tpl', t('avaTpl')],
    ['make', t('avaMake')],
    ['photo', t('avaPhoto')],
  ]

  return (
    <section className="vapicker">
      <h3>{t('chooseAvatar')}</h3>
      <div className="vatabs" role="tablist">
        {tabs.map(([k, s]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} className="vatab" onClick={() => setTab(k)}>
            {s}
          </button>
        ))}
      </div>

      {tab === 'tpl' && (
        <div className="avagrid" role="radiogroup" aria-label={t('avaTpl')}>
          {TEMPLATES.map((id, i) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={value === id}
              className="avapick"
              onClick={() => {
                setLast(parseAvatar(id))
                onChange(id)
              }}
            >
              <Avatar id={id} size={72} label={t('avatarN', { n: i + 1 })} />
            </button>
          ))}
        </div>
      )}

      {tab === 'make' && (
        <div className="vamake">
          <div className="vaprev">
            <Avatar key={encodeAvatar(cfg)} id={encodeAvatar(cfg)} size={168} />
            {photo && <p className="mut">{t('avaUsePhoto')}</p>}
            <button
              type="button"
              className="btn alt"
              onClick={() => set({ ch: rnd(CHARS), bg: rnd(BG_COLORS), body: rnd(BODY_COLORS), hat: rnd(HATS), face: rnd(FACES), neck: rnd(NECKS) })}
            >
              {t('avaRandom')}
            </button>
          </div>
          <div className="vactl">
            <h4>{t('avaChar')}</h4>
            {opts(t('avaChar'), CHARS, 'ch', 56, x => t('ch_' + x), { hat: 'none', face: 'none', neck: 'none' })}
            <h4>{t('avaBg')}</h4>
            <Swatches list={BG_COLORS} value={cfg.bg} onPick={x => set({ bg: x })} label={t('avaBg')} own={t('avaOwn')} />
            <h4>{t('avaBody')}</h4>
            <Swatches list={BODY_COLORS} value={cfg.body} onPick={x => set({ body: x })} label={t('avaBody')} own={t('avaOwn')} />
            <h4>{t('avaHat')}</h4>
            {opts(t('avaHat'), HATS, 'hat', 48, x => t('acc_' + x))}
            <h4>{t('avaFace')}</h4>
            {opts(t('avaFace'), FACES, 'face', 48, x => t('acc_' + x))}
            <h4>{t('avaNeck')}</h4>
            {opts(t('avaNeck'), NECKS, 'neck', 48, x => t('acc_' + x))}
          </div>
        </div>
      )}

      {tab === 'photo' && (
        <div className="vaphoto">
          {photo && <Avatar id={value} size={168} />}
          <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden onChange={onFile} />
          <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
            {photo ? t('avaChange') : t('avaUpload')}
          </button>
          {err && (
            <p className="vaerr" role="alert">
              {t('avaPhotoErr')}
            </p>
          )}
          <p className="mut">{t('avaPhotoHint')}</p>
        </div>
      )}
    </section>
  )
}
