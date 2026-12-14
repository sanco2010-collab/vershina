/** m — Math, r — Reading & Writing, v — английские слова */
export type Track = 'm' | 'r' | 'v'
/** Разделы, из которых состоит SAT (по ним тест уровня и балл). */
export type SatTrack = 'm' | 'r'

export interface Card {
  title: string
  text: string
  example?: string
}

export interface Question {
  id: string
  passage?: string
  lead?: string
  question: string
  choices: string[]
  answer: number
  explanation: string
  /** Пошаговое решение. */
  steps: string[]
  /** Сложность внутри темы: 1 — лёгкий, 2 — средний (по умолчанию), 3 — трудный. */
  diff?: 1 | 2 | 3
}

export interface Unit {
  id: string
  title: string
  grade: string
  /** Этап тропы: 1 «База», 2 «Уровень SAT», 3 «Продвинутый». Между этапами — замок. */
  stage: number
  comingSoon?: boolean
  cards: Card[]
  practice: Question[]
  test: Question[]
  /** Дополнительные задания (банк, тест уровня, проверки, пробники), в урок не входят. */
  extra?: Question[]
}

/** Результат проверки уровня. Поля раздела есть, только если он проверялся. */
export interface CheckResult {
  date: string
  m?: number
  r?: number
  /** Сколько было вопросов по разделу (в старых записях не было — тогда 4). */
  mOf?: number
  rOf?: number
  /** Примерный балл раздела (200–800) по этой проверке. */
  mScore?: number
  rScore?: number
  /** Тест уровня в начале или проверка. */
  kind?: 'placement' | 'check'
}

export interface Progress {
  version: 1
  placed: boolean
  /** Сколько юнитов открыто в каждом разделе (минимум 1). */
  unlocked: Record<Track, number>
  /** Юниты, засчитанные по тесту уровня (ученик уже знает тему). */
  placedOut: string[]
  /** Звёзды (0–3) за пройденные юниты, по id юнита. */
  stars: Record<string, number>
  xp: number
  streak: number
  lastActiveDay: string
  history: CheckResult[]
  tab: Track
  /** Аватарка (id из AVATARS). */
  avatar: string
  /** Сколько всего ответов дано и сколько верных (для профиля). */
  answered: number
  correctTotal: number
  /** Книга ошибок (Smart Mistake Bank): id вопроса → состояние повторения. */
  mistakeBook: Record<string, MistakeEntry>
  /** id вопросов, сохранённых учеником. */
  saved: string[]
  /** Счётчики за сегодняшний день (для ежедневных заданий). */
  daily: DailyStats
  /** Дата экзамена SAT (YYYY-MM-DD), если выбрана. */
  satDate: string
  /** Заморозки серии: каждая спасает один пропущенный день (не больше MAX_FREEZES). */
  freezes: number
  /** Дни, когда ученик занимался (YYYY-MM-DD), последние 60. */
  activeDays: string[]
  /** Лучшая серия за всё время. */
  bestStreak: number
  /** Оценка уровня по каждому разделу SAT (по всем ответам, с учётом сложности). */
  ability: Record<SatTrack, Rating>
  /** Журнал ответов (последние 3000) — для аналитики и повторения ошибок. */
  log: AnswerLog[]
  /** Результаты пробников SAT (последние 50). */
  mocks: MockResult[]
  /** Цель Road to 1600: желаемый балл и минут занятий в день. */
  goal: { target: number; minutes: number }
  /** Словарь (Vocabulary 2.0): слово → состояние повторения. */
  words: Record<string, WordState>
  /** Открытые достижения: id → дата. */
  badges: Record<string, string>
  /** Ударный режим: цель XP на день (10/20/30/50) — серия растёт, когда цель выполнена. */
  dayGoal: number
  /** XP, набранные за день. */
  dayXp: { day: string; xp: number }
  /** Дни, которые спасла заморозка. */
  frozenDays: string[]
  /** Полученные награды серии (3, 7, 14… дней). */
  streakRewards: number[]
  /** Праздник серии, который надо показать (после выполнения цели дня). */
  celebrate: StreakCelebration | null
}

export interface StreakCelebration {
  from: number
  n: number
  /** Новая награда (дней), если есть. */
  mile: number | null
  bonus: number
}

/** Причина ошибки, которую выбирает ученик. */
export type MistakeReason = 'rule' | 'careless' | 'english' | 'time' | 'calc' | 'guess'

export interface MistakeEntry {
  /** ступень повторения 0..5 (интервалы 1, 3, 7, 14, 30 дней) */
  box: number
  /** когда повторить (YYYY-MM-DD) */
  due: string
  /** сколько раз ошибался */
  wrong: number
  first: string
  last: string
  reason?: MistakeReason
  /** пять верных повторов подряд — ошибка побеждена */
  mastered: boolean
}

/** Уровень ученика в разделе: theta — сила (логиты), info — накопленная точность оценки, n — ответов. */
export interface Rating {
  theta: number
  info: number
  n: number
}

export interface AnswerLog {
  /** id вопроса */
  q: string
  ok: boolean
  /** когда (мс с 1970) */
  at: number
  /** секунд на вопрос (если известно) */
  sec?: number
  /** где ответил: урок, тест уровня, проверка, тренировка, пробник */
  src?: string
}

export interface DailyStats {
  day: string
  answered: number
  correct: number
  lessons: number
  vocab: number
}

/** Вопрос, подготовленный к показу: варианты перемешаны, известен раздел и юнит. */
export interface AskedQuestion extends Question {
  order: number[]
  /** вопрос — повтор ошибки в этом исходном вопросе */
  reviewOf?: string
  track: Track
  unitIndex: number
}

/** Пробник: полный, короткий (половина), только R&W, только Math. */
export type MockKind = 'full' | 'half' | 'r' | 'm'
/** Второй модуль: смешанный (первый), трудный, лёгкий. */
export type Route = 'mix' | 'hard' | 'easy'

export interface SectionResult {
  score: number
  lo: number
  hi: number
  ok: number
  n: number
  route: Route
  /** верно в каждом модуле */
  mod: [number, number]
}

export interface MockResult {
  date: string
  kind: MockKind
  r?: SectionResult
  m?: SectionResult
  /** сумма баллов разделов (если пробник полный или короткий) */
  total?: number
  /** сколько минут ушло на всё */
  minutes: number
}

export interface WordState {
  /** ступень 0..6 */
  box: number
  /** когда повторить (YYYY-MM-DD) */
  due: string
  reps: number
  lapses: number
  /** когда впервые увидел */
  first: string
  last: string
}
