// Окно приложения «Вершина» для Windows и Mac (Electron).
//
// Обновления без переустановки: при запуске приложение смотрит на сайт (updateUrl в package.json),
// и если там новая версия, скачивает её файлы в папку пользователя. Ученику показывается кнопка
// «Обновить» — после неё работает новая версия. Без интернета работает последняя скачанная
// (или встроенная) версия. Прогресс не теряется: адрес приложения всегда один (app://vershina/).
const { app, BrowserWindow, shell, Menu, protocol, net } = require('electron')
const path = require('node:path')
const fs = require('node:fs')
const crypto = require('node:crypto')
const { pathToFileURL } = require('node:url')

const pkg = require('../package.json')
const UPDATE_URL = process.env.VERSHINA_UPDATE_URL || (pkg.vershina && pkg.vershina.updateUrl) || ''
const BUNDLED = path.join(__dirname, '..', 'dist')
const ORIGIN = 'app://vershina'

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true } },
])

const webRoot = () => path.join(app.getPath('userData'), 'web')
const pointerFile = () => path.join(webRoot(), 'current.json')

/** Сравнить версии вида 1.2.3: >0, если a новее b. */
function cmpVersion(a, b) {
  const x = String(a).split('.').map(Number)
  const y = String(b).split('.').map(Number)
  for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0)
  return 0
}

function readJson(p) {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'))
  } catch {
    return null
  }
}

const bundledVersion = () => (readJson(path.join(BUNDLED, 'version.json')) || { version: pkg.version }).version

/** Папка с файлами, которые сейчас показываются: скачанная версия, если она новее встроенной. */
function activeDir() {
  const cur = readJson(pointerFile())
  if (cur && cur.dir && cmpVersion(cur.version, bundledVersion()) > 0) {
    const dir = path.join(webRoot(), cur.dir)
    if (fs.existsSync(path.join(dir, 'index.html'))) return { dir, version: cur.version }
  }
  return { dir: BUNDLED, version: bundledVersion() }
}

function serveFiles() {
  protocol.handle('app', req => {
    const { pathname } = new URL(req.url)
    const rel = decodeURIComponent(pathname).replace(/^\/+/, '') || 'index.html'
    const { dir } = activeDir()
    const file = path.normalize(path.join(dir, rel))
    if (file !== dir && !file.startsWith(dir + path.sep)) return new Response('Not found', { status: 404 })
    if (!fs.existsSync(file)) {
      // Старые файлы могли остаться только во встроенной версии.
      const fallback = path.normalize(path.join(BUNDLED, rel))
      if (fallback.startsWith(BUNDLED + path.sep) && fs.existsSync(fallback)) return net.fetch(pathToFileURL(fallback).toString())
      return new Response('Not found', { status: 404 })
    }
    return net.fetch(pathToFileURL(file).toString())
  })
}

async function fetchBuf(url) {
  const res = await net.fetch(url, { cache: 'no-store' })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return Buffer.from(await res.arrayBuffer())
}

/** Проверить сайт и скачать новую версию. Возвращает номер версии, если она скачана. */
async function checkForUpdate() {
  if (!UPDATE_URL) return null
  const base = UPDATE_URL.endsWith('/') ? UPDATE_URL : `${UPDATE_URL}/`
  const manifest = JSON.parse((await fetchBuf(`${base}version.json?t=${Date.now()}`)).toString('utf8'))
  if (!manifest || !Array.isArray(manifest.files) || cmpVersion(manifest.version, activeDir().version) <= 0) return null
  if (!manifest.files.some(f => f.path === 'index.html')) return null
  const dirName = `v${manifest.version}-${Date.now()}`
  const tmp = path.join(webRoot(), `${dirName}.part`)
  fs.mkdirSync(tmp, { recursive: true })
  try {
    for (const f of manifest.files) {
      const rel = path.normalize(f.path)
      if (rel.startsWith('..') || path.isAbsolute(rel)) throw new Error(`bad path ${f.path}`)
      const buf = await fetchBuf(base + f.path.split('/').map(encodeURIComponent).join('/'))
      const sum = crypto.createHash('sha256').update(buf).digest('hex')
      if (sum !== f.sha256) throw new Error(`checksum ${f.path}`)
      const out = path.join(tmp, rel)
      fs.mkdirSync(path.dirname(out), { recursive: true })
      fs.writeFileSync(out, buf)
    }
    fs.writeFileSync(path.join(tmp, 'version.json'), JSON.stringify(manifest))
    fs.renameSync(tmp, path.join(webRoot(), dirName))
    const old = readJson(pointerFile())
    fs.writeFileSync(pointerFile(), JSON.stringify({ version: manifest.version, dir: dirName }))
    // Старую скачанную версию убираем, чтобы не копились файлы.
    if (old && old.dir && old.dir !== dirName) fs.rmSync(path.join(webRoot(), old.dir), { recursive: true, force: true })
    return manifest.version
  } catch (e) {
    fs.rmSync(tmp, { recursive: true, force: true })
    throw e
  }
}

/**
 * Один раз: перенести прогресс из версии 0.6 (она открывалась как файл, file://)
 * в новый адрес app://vershina/. Ключи, которые уже есть, не трогаем.
 */
async function migrateFromFileOrigin(win) {
  const flag = path.join(app.getPath('userData'), 'migrated-file-origin')
  if (fs.existsSync(flag)) return
  try {
    const hidden = new BrowserWindow({ show: false, webPreferences: { sandbox: true, contextIsolation: true } })
    await hidden.loadFile(path.join(BUNDLED, 'migrate.html'))
    const data = await hidden.webContents.executeJavaScript('JSON.stringify(Object.assign({}, localStorage))')
    hidden.destroy()
    await win.loadURL(`${ORIGIN}/migrate.html`)
    await win.webContents.executeJavaScript(
      `(() => { const d = ${JSON.stringify(data)}; const o = JSON.parse(d); for (const k of Object.keys(o)) if (localStorage.getItem(k) === null) localStorage.setItem(k, o[k]) })()`,
    )
  } catch (e) {
    console.error('migration failed', e)
  }
  fs.mkdirSync(path.dirname(flag), { recursive: true })
  fs.writeFileSync(flag, new Date().toISOString())
}

async function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 380,
    minHeight: 600,
    backgroundColor: '#150d2e',
    title: 'Вершина SAT',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  })
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//.test(url)) shell.openExternal(url)
    return { action: 'deny' }
  })
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith(`${ORIGIN}/`)) {
      e.preventDefault()
      if (/^https?:\/\//.test(url)) shell.openExternal(url)
    }
  })
  await migrateFromFileOrigin(win)
  await win.loadURL(`${ORIGIN}/index.html`)

  const check = () =>
    checkForUpdate()
      .then(v => {
        if (v && !win.isDestroyed()) win.webContents.executeJavaScript(`window.dispatchEvent(new CustomEvent('vershina-update', { detail: ${JSON.stringify(v)} }))`)
      })
      .catch(e => console.warn('update check:', e.message))
  setTimeout(check, 3000)
  setInterval(check, 6 * 60 * 60 * 1000)
}

if (!app.requestSingleInstanceLock()) app.quit()
else {
  app.on('second-instance', () => {
    const [w] = BrowserWindow.getAllWindows()
    if (w) {
      if (w.isMinimized()) w.restore()
      w.focus()
    }
  })
  app.whenReady().then(() => {
    if (process.platform !== 'darwin') Menu.setApplicationMenu(null)
    serveFiles()
    createWindow()
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
  })
  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })
}
