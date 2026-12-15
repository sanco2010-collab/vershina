# Вершина (SAT app)

SAT-prep web app for students from grade 5 up: placement test → trail map of units
(Math, Reading & Writing, plus «Слова» — SAT vocabulary) → each unit = lesson cards, then practice
questions (2/3 correct to pass) → anytime "Проверить уровень" check test.
Placement test: units before the first missed one are counted as known (`placedOut`), so strong students skip ahead.
Answer flow: tapping an option only selects it → «Проверить» checks → «Дальше» moves on (owner's explicit wish).
After every answer (right or wrong) the app shows the explanation and a step-by-step solution (`steps`).
v6 (Dec 2026): purple «night over the Alatau» theme (dark default, light toggle, `src/lib/theme.ts`), left menu `Shell.tsx`
(Главная / Учёба / Банк заданий / Профиль; bottom bar on phones). Home = constellation banner, profile card with avatar
(`Avatar.tsx`, original SVG), daily tasks (`dailyTasks` in progress.ts, XP when done), SAT date countdown.
Question bank (`Bank.tsx`, `BANK` in content/index.ts): filters, «Мои ошибки» (auto, cleared by a right answer), «Сохранённые»;
practice sessions (`practiceSession`) don't change map progress. Style inspired by Fun Code / OnePrep, never copied.
Desktop: Electron (`electron/main.cjs`), `npm run dist:win` / `dist:mac` (mac only on a Mac). All npm deps are devDependencies (Vite bundles them).
v7: streak mode («Ударный режим», `Streak.tsx`, `touchStreak`/`liveStreak`/`buyFreeze`: fire in top bar, week dots, freezes max 2 for 50 XP).
Desktop self-update (v0.7+): `electron/main.cjs` serves the app from app://vershina/ (bundled dist, or a newer copy downloaded
from `package.json → vershina.updateUrl` using dist/version.json with sha256; written by the vite plugin). To ship an update:
bump `version` in package.json and publish dist to the site (GitHub Pages workflow `.github/workflows/pages.yml`).
Reinstall is only needed when electron/main.cjs itself changes. NEVER rename package.json "name" (it is the userData folder = saved progress).
Header shows a rough SAT score estimate (`estimateScore` in progress.ts) — always labelled approximate. Original name and design
(mountain trail at dawn); do not copy Duolingo / Khan Academy branding or official SAT questions.

## Team
- Team of three: Altair (Windows, owner), Ibrahim, Sanzhar (one uses a Mac). Goal: a FREE app for kids who can't pay for courses.
- UI in three languages: Kazakh (kk), Russian (ru), English (en) — `src/i18n.tsx`. Every new UI string goes into all three dictionaries (a test checks parity). Lesson content is still Russian-only; translating it is the next step (see PLAN.md).
- Accounts: `src/lib/accounts.ts`, local-only (no password) until a backend is added. Progress is stored per account.

## Owner
- Beginner on Windows + PowerShell. Explain steps in Russian, with exact commands.
- UI text is Russian. SAT question text is English (as on the real SAT); explanations are Russian.

## Stack
React 19 + TypeScript + Vite, Vitest. No backend yet; progress in localStorage (`src/lib/storage.ts`).

## Commands
- `npm run dev` — dev server
- `npm test` — unit + content tests (run after any content change)
- `npm run build` — type-check and build

## Layout
- `src/content/*.ts` — units. `answer` is an index into `choices`; choices are shuffled at display.
  Every question needs exactly 4 distinct choices, an explanation and `steps` (2+ short lines, Russian).
  Questions must be original (SAT-like style and difficulty), never copied from the College Board, OnePrep, Khan Academy etc.
  `src/content/vocab.ts` holds word sets; questions are generated from the words. Units with `comingSoon: true` have no content yet.
- `src/lib/progress.ts` — pure progress rules (unlocking, stars, streak, placement). Keep it pure and tested.
- `src/lib/sessions.ts` — builds lesson / placement / check / practice / review sessions, `topicDrill` for weak topics.
- `src/lib/ability.ts` — Rasch/Elo score model (the only source of the SAT score). `src/lib/mistakes.ts` — Smart Mistake Bank (1/3/7/14/30 days, reasons).
- `src/lib/analytics.ts` — stats from `progress.log` (SAT domains map: `DOMAINS`, every unit must be in one; a test checks).
- `src/lib/mock.ts` — mock exams (digital SAT format: 2 modules/section, adaptive module 2, EAP scoring, easy route caps at 650). Vocab cards never go into mocks.
- `src/lib/plan.ts` — Road to 1600 + Today's Mission. `src/lib/vocab.ts` + `src/content/vocab.ts` WORDS — Vocabulary 2.0 SRS (96 words).
- `src/content/bridge.ts` — English Bridge (stem translations ru/kk, math glossary, transitions). `src/content/tutor.ts` — prepared tutor text per unit (trap/method/desmos, ru+kk; a test checks every unit). Live AI tutor needs a server (API key must never ship in the app).
- `src/lib/achievements.ts` (18 badges, granted in App effect, stored in progress.badges), `src/lib/wrapped.ts` + `Wrapped.tsx` (SAT Wrapped slides). Menu: 11 items in 4 groups (`Shell.tsx` GROUPS); phone = 4 items + «Ещё» sheet. Battle/Leaderboard are «скоро» pages until a server exists.
- Avatars: `src/lib/avatar.ts` ids `a1…a12` (old), `c:<char>.<bg>.<body>.<hat>.<face>.<neck>` (builder: blob/cat/robot/fox/bear/penguin), `p:data:image/…` (own photo, 256px JPEG, local only). Picker `AvatarPicker.tsx` (tabs Шаблоны/Конструктор/Своё фото). Idea and drawings from teammate's v0.8 patch.
- Screen change animation: `src/lib/transition.ts` `transition(cb)` (two layers slide up, swap screen, slide down; reduced-motion = instant). Used in App start/goPage/exit/startMock.
- Skins: `src/lib/skin.ts` ('night' default, 'nb' = «Тетрадь в клетку» from teammate, `src/skin-notebook.css` scoped by `:root[data-skin=nb]`; Caveat + JetBrains Mono fonts). Profile → «Оформление». Scene/Logo/Home doodle switch by skin.
- Streak = daily XP goal (`dayGoal` 10/20/30/50, `applyDayGoal` runs on EVERY setProgress in App via wrapper): goal met → touchStreak, rewards 3/7/14/30/50/100 days (bonus XP), `celebrate` overlay. Page `streak` (`StreakPage.tsx`: calendar, goal, freezes, rewards), opened from the top-bar fire. Use functional setProgress updates (StrictMode).
- 0.14: focus timer (`src/lib/focus.ts`, `FocusTimer.tsx` in top bar, chime + toast via App ticker), «Слушать» English TTS on R&W questions (`src/lib/speech.ts`), progress backup file (`makeBackup`/`readBackup` in storage.ts, Profile → «Перенос прогресса»; restore bypasses the day-goal wrapper).
- Desktop downloads: `.github/workflows/desktop.yml` builds Mac .dmg + Windows .exe and publishes GitHub Release v<version> when a new version lands on main.
- Release: bump version → push to main of github.com/sanco2010-collab/vershina → Pages deploys → desktop apps self-update.
- `src/components/` — screens. `src/styles.css` — all styles (CSS variables, light/dark via light-dark()).

## Roadmap
1. More units (systems of equations, percent & probability, grammar agreement, text structure) and more questions per unit.
2. Full-length practice test with a rough score estimate (clearly labelled as an estimate).
3. Accounts and cloud-saved progress (e.g. Supabase), then deploy (e.g. Vercel) so it works on phones.
