import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))

/**
 * После сборки пишет dist/version.json: версия и список файлов с контрольными суммами.
 * Приложение для компьютера сравнивает версию с сайтом и скачивает новые файлы само.
 */
function versionManifest(): Plugin {
  let outDir = 'dist'
  return {
    name: 'version-manifest',
    apply: 'build',
    configResolved(c) {
      outDir = c.build.outDir
    },
    closeBundle() {
      const files: { path: string; sha256: string; size: number }[] = []
      const walk = (dir: string) => {
        for (const name of readdirSync(dir)) {
          const p = join(dir, name)
          if (statSync(p).isDirectory()) walk(p)
          else if (name !== 'version.json') {
            const buf = readFileSync(p)
            files.push({ path: relative(outDir, p).split('\\').join('/'), sha256: createHash('sha256').update(buf).digest('hex'), size: buf.length })
          }
        }
      }
      walk(outDir)
      writeFileSync(join(outDir, 'version.json'), JSON.stringify({ version: pkg.version, builtAt: new Date().toISOString(), files }, null, 1))
    },
  }
}

export default defineConfig({
  // './' — чтобы собранное приложение открывалось из файла, из приложения и с любого адреса.
  base: './',
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  plugins: [react(), versionManifest()],
})
