import { useState, type FormEvent } from 'react'
import { useI18n, type Lang } from '../i18n'
import { logIn, signUp, type AccountStore } from '../lib/accounts'
import { LangSwitch } from './LangSwitch'
import { Logo, Scene } from './Scene'

interface Props {
  store: AccountStore
  onStore: (s: AccountStore) => void
  onLang: (l: Lang) => void
}

const GRADES = [5, 6, 7, 8, 9, 10, 11, 12]

/** Первый экран: создать аккаунт или войти. */
export function AuthScreen({ store, onStore, onLang }: Props) {
  const { t } = useI18n()
  const [mode, setMode] = useState<'signup' | 'login'>(store.accounts.length ? 'login' : 'signup')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [grade, setGrade] = useState(9)
  const [error, setError] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const res = mode === 'signup' ? signUp(store, name, email, grade) : logIn(store, email)
    if (res.error) setError(t(res.error))
    else onStore(res.store)
  }

  const switchMode = (m: 'signup' | 'login') => {
    setMode(m)
    setError('')
  }

  return (
    <section className="hero auth">
      <Scene />
      <div className="authwrap">
        <div className="authtop">
          <div className="logo light">
            <Logo />
            {t('appName')}
          </div>
          <LangSwitch onLang={onLang} />
        </div>
        <div className="authgrid">
          <div className="authintro">
            <h1>{t('appName')}</h1>
            <p>{t('tagline')}</p>
          </div>
          <form className="authcard" onSubmit={submit} noValidate>
            <div className="seg" role="tablist">
              <button type="button" role="tab" aria-selected={mode === 'signup'} onClick={() => switchMode('signup')}>
                {t('signUp')}
              </button>
              <button type="button" role="tab" aria-selected={mode === 'login'} onClick={() => switchMode('login')}>
                {t('logIn')}
              </button>
            </div>
            {mode === 'signup' && (
              <label className="field">
                <span>{t('name')}</span>
                <input id="auth-name" value={name} onChange={e => setName(e.target.value)} autoComplete="given-name" />
              </label>
            )}
            <label className="field">
              <span>{t('email')}</span>
              <input id="auth-email" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" inputMode="email" />
            </label>
            {mode === 'signup' && (
              <label className="field">
                <span>{t('grade')}</span>
                <select id="auth-grade" value={grade} onChange={e => setGrade(+e.target.value)}>
                  {GRADES.map(g => (
                    <option key={g} value={g}>
                      {g === 12 ? t('gradeOther') : t('gradeOption', { n: g })}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {error && (
              <p className="err" role="alert">
                {error}
              </p>
            )}
            <button className="btn wide" type="submit">
              {mode === 'signup' ? t('createBtn') : t('loginBtn')}
            </button>
            {mode === 'login' && store.accounts.length > 0 && (
              <div className="acclist">
                <span className="mut">{t('accountsHere')}</span>
                {store.accounts.map(a => (
                  <button type="button" key={a.id} className="acc" onClick={() => onStore({ ...store, currentId: a.id })}>
                    <b>{a.name}</b>
                    <small>{a.email}</small>
                  </button>
                ))}
              </div>
            )}
            <p className="swap">
              {mode === 'signup' ? t('haveAccount') : t('noAccount')}{' '}
              <button type="button" className="link" onClick={() => switchMode(mode === 'signup' ? 'login' : 'signup')}>
                {mode === 'signup' ? t('logIn') : t('signUp')}
              </button>
            </p>
            <p className="note">{t('localNote')}</p>
          </form>
        </div>
      </div>
    </section>
  )
}
