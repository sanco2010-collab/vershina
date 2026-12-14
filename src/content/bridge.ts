/**
 * English Bridge: мост от родного языка к английскому SAT.
 * Переводы формулировок заданий, словарь математических терминов и слова-связки — на русском и казахском.
 */

export type BridgeLang = 'ru' | 'kk'
type T = Record<BridgeLang, string>

export interface Stem {
  re: RegExp
  /** пример формулировки на английском (для страницы) */
  en: string
  tr: T
  /** что на самом деле проверяет задание */
  tip: T
}

export const STEMS: Stem[] = [
  {
    re: /conventions of Standard English/i,
    en: 'Which choice completes the text so that it conforms to the conventions of Standard English?',
    tr: {
      ru: 'Какой вариант дополняет текст так, чтобы он соответствовал правилам стандартного английского?',
      kk: 'Мәтін стандартты ағылшын тілінің ережелеріне сай болуы үшін қай нұсқа дұрыс?',
    },
    tip: { ru: 'Это грамматика и пунктуация: смысл у всех вариантов одинаковый.', kk: 'Бұл грамматика мен тыныс белгілері: барлық нұсқаның мағынасы бірдей.' },
  },
  {
    re: /most logical transition/i,
    en: 'Which choice completes the text with the most logical transition?',
    tr: { ru: 'Какое слово-связка логичнее всего соединяет предложения?', kk: 'Сөйлемдерді қай байланыстырушы сөз ең қисынды жалғайды?' },
    tip: { ru: 'Сравни смысл двух соседних предложений: противопоставление, причина, пример или добавление?', kk: 'Қатар тұрған екі сөйлемнің мағынасын салыстыр: қарсы қою, себеп, мысал әлде толықтыру ма?' },
  },
  {
    re: /most logical (and precise )?word/i,
    en: 'Which choice completes the text with the most logical and precise word or phrase?',
    tr: { ru: 'Какое слово (или фраза) логичнее и точнее всего подходит по смыслу?', kk: 'Мағынасы бойынша қай сөз (немесе тіркес) ең қисынды әрі дәл келеді?' },
    tip: { ru: 'Найди в тексте подсказку, которая объясняет пропуск, и подбери слово под неё.', kk: 'Мәтіннен бос орынды түсіндіретін белгіні тауып, соған сай сөзді таңда.' },
  },
  {
    re: /main idea/i,
    en: 'Which choice best states the main idea of the text?',
    tr: { ru: 'Какой вариант лучше всего выражает главную мысль текста?', kk: 'Мәтіннің негізгі ойын қай нұсқа ең жақсы береді?' },
    tip: { ru: 'Главная мысль охватывает весь текст, а не одну деталь.', kk: 'Негізгі ой бір бөлшекті емес, бүкіл мәтінді қамтиды.' },
  },
  {
    re: /most logically completes the text/i,
    en: 'Which choice most logically completes the text?',
    tr: { ru: 'Какой вариант логичнее всего завершает текст?', kk: 'Мәтінді қай нұсқа ең қисынды аяқтайды?' },
    tip: { ru: 'Ответ должен следовать из того, что уже сказано, без новых догадок.', kk: 'Жауап айтылғаннан туындауы керек, жаңа болжамсыз.' },
  },
  {
    re: /most directly support/i,
    en: 'Which finding, if true, would most directly support the claim?',
    tr: { ru: 'Какой факт (если он верен) сильнее всего подтвердил бы утверждение?', kk: 'Қай дерек (егер рас болса) тұжырымды ең тікелей қолдайды?' },
    tip: { ru: 'Сначала точно сформулируй утверждение, потом ищи факт ровно про него.', kk: 'Алдымен тұжырымды нақты айт, сосын дәл соған қатысты деректі ізде.' },
  },
  {
    re: /most directly weaken/i,
    en: 'Which finding, if true, would most directly weaken the hypothesis?',
    tr: { ru: 'Какой факт (если он верен) сильнее всего ослабил бы гипотезу?', kk: 'Қай дерек (егер рас болса) болжамды ең тікелей әлсіретеді?' },
    tip: { ru: 'Ищи результат, который противоречит гипотезе.', kk: 'Болжамға қайшы келетін нәтижені ізде.' },
  },
  {
    re: /quotation/i,
    en: 'Which quotation from the text most effectively illustrates the claim?',
    tr: { ru: 'Какая цитата из текста лучше всего иллюстрирует утверждение?', kk: 'Мәтіннен алынған қай дәйексөз тұжырымды ең жақсы көрсетеді?' },
    tip: { ru: 'Цитата должна показывать именно то, что сказано в утверждении.', kk: 'Дәйексөз тұжырымда айтылғанды дәл көрсетуі керек.' },
  },
  {
    re: /information from the notes/i,
    en: 'Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    tr: {
      ru: 'Какой вариант лучше всего использует сведения из заметок, чтобы достичь цели ученика?',
      kk: 'Оқушының мақсатына жету үшін жазбалардағы мәліметті қай нұсқа ең тиімді пайдаланады?',
    },
    tip: { ru: 'Читай цель (goal) в вопросе: правильный ответ выполняет именно её.', kk: 'Сұрақтағы мақсатты (goal) оқы: дұрыс жауап дәл соны орындайды.' },
  },
  {
    re: /overall structure/i,
    en: 'Which choice best describes the overall structure of the text?',
    tr: { ru: 'Как лучше всего описать построение текста в целом?', kk: 'Мәтіннің жалпы құрылымын қай нұсқа ең жақсы сипаттайды?' },
    tip: { ru: 'Опиши, что делает каждая часть: вводит, сравнивает, возражает, объясняет.', kk: 'Әр бөлік не істейтінін айт: таныстырады, салыстырады, қарсы шығады, түсіндіреді.' },
  },
  {
    re: /function of/i,
    en: 'Which choice best describes the function of the underlined sentence?',
    tr: { ru: 'Какую роль играет выделенная часть в тексте?', kk: 'Белгіленген бөлік мәтінде қандай рөл атқарады?' },
    tip: { ru: 'Спроси себя: зачем автор поставил эту фразу именно здесь?', kk: 'Өзіңнен сұра: автор бұл сөйлемді неге дәл осы жерге қойды?' },
  },
  {
    re: /Text 2.*respond/i,
    en: 'Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1?',
    tr: { ru: 'Как автор Текста 2, скорее всего, ответил бы на утверждение из Текста 1?', kk: '2-мәтіннің авторы 1-мәтіндегі тұжырымға қалай жауап берер еді?' },
    tip: { ru: 'Найди, в чём авторы согласны и в чём спорят.', kk: 'Авторлар неде келісетінін және неде дауласатынын тап.' },
  },
  {
    re: /data from the (table|graph)/i,
    en: 'Which choice most effectively uses data from the table to complete the statement?',
    tr: { ru: 'Какой вариант точнее всего использует данные из таблицы (графика), чтобы завершить текст?', kk: 'Мәтінді аяқтау үшін кесте (график) деректерін қай нұсқа ең дәл пайдаланады?' },
    tip: { ru: 'Ответ должен и совпадать с данными, и подходить к мысли текста.', kk: 'Жауап деректермен де, мәтіннің ойымен де сәйкес болуы керек.' },
  },
  {
    re: /tone/i,
    en: 'Which choice best describes the tone of the passage?',
    tr: { ru: 'Как лучше всего описать тон (настроение) текста?', kk: 'Мәтіннің үнін (көңіл-күйін) қай нұсқа ең жақсы сипаттайды?' },
    tip: { ru: 'Ищи оценочные слова: они выдают отношение автора.', kk: 'Бағалау сөздерін ізде: олар автордың көзқарасын көрсетеді.' },
  },
  {
    re: /^Based on the text/i,
    en: 'Based on the text, …',
    tr: { ru: 'Исходя из текста…', kk: 'Мәтінге сүйене отырып…' },
    tip: { ru: 'Ответ должен опираться только на то, что написано в тексте.', kk: 'Жауап тек мәтінде жазылғанға сүйенуі керек.' },
  },
]

const MEAN_RE = /^What does "(.+)" mean\?$/

/** Перевод формулировки задания (по lead, а если его нет — по тексту вопроса). */
export function bridgeFor(lead: string | undefined, question: string, lang: BridgeLang): { tr: string; tip?: string } | null {
  const m = MEAN_RE.exec(question)
  if (m) return { tr: lang === 'ru' ? `Что значит слово «${m[1]}»?` : `«${m[1]}» сөзі нені білдіреді?` }
  for (const text of [lead, question]) {
    if (!text) continue
    const s = STEMS.find(x => x.re.test(text))
    if (s) return { tr: s.tr[lang], tip: s.tip[lang] }
  }
  return null
}

export interface Term {
  en: string
  /** регулярное выражение для поиска в задаче (если отличается от en) */
  re?: RegExp
  ru: string
  kk: string
}

export const MATH_TERMS: Term[] = [
  { en: 'integer', re: /\bintegers?\b/i, ru: 'целое число', kk: 'бүтін сан' },
  { en: 'positive / negative', re: /\b(positive|negative)\b/i, ru: 'положительный / отрицательный', kk: 'оң / теріс' },
  { en: 'even / odd', re: /\b(even|odd) (number|integer)s?\b/i, ru: 'чётный / нечётный', kk: 'жұп / тақ' },
  { en: 'sum', re: /\bsum\b/i, ru: 'сумма', kk: 'қосынды' },
  { en: 'difference', re: /\bdifference\b/i, ru: 'разность', kk: 'айырма' },
  { en: 'product', re: /\bproduct\b/i, ru: 'произведение', kk: 'көбейтінді' },
  { en: 'quotient', re: /\bquotient\b/i, ru: 'частное', kk: 'бөлінді' },
  { en: 'remainder', re: /\bremainder\b/i, ru: 'остаток', kk: 'қалдық' },
  { en: 'factor', re: /\bfactors?\b/i, ru: 'множитель, делитель', kk: 'көбейткіш, бөлгіш' },
  { en: 'multiple', re: /\bmultiples?\b/i, ru: 'кратное', kk: 'еселік' },
  { en: 'prime number', re: /\bprime\b/i, ru: 'простое число', kk: 'жай сан' },
  { en: 'reciprocal', re: /\breciprocal\b/i, ru: 'обратное число', kk: 'кері сан' },
  { en: 'ratio', re: /\bratios?\b/i, ru: 'отношение', kk: 'қатынас' },
  { en: 'proportional', re: /\bproportional\b/i, ru: 'пропорциональный', kk: 'пропорционал' },
  { en: 'percent increase / decrease', re: /\bpercent (increase|decrease)\b/i, ru: 'рост / снижение в процентах', kk: 'пайыздық өсу / кему' },
  { en: 'at least', re: /\bat least\b/i, ru: 'не меньше (≥)', kk: 'кемінде (≥)' },
  { en: 'at most / no more than', re: /\b(at most|no more than)\b/i, ru: 'не больше (≤)', kk: 'көп дегенде (≤)' },
  { en: 'exceeds / more than', re: /\b(exceeds?|more than)\b/i, ru: 'больше чем (>)', kk: 'артық (>)' },
  { en: 'fewer than / less than', re: /\b(fewer|less) than\b/i, ru: 'меньше чем (<)', kk: 'кем (<)' },
  { en: 'consecutive', re: /\bconsecutive\b/i, ru: 'идущие подряд', kk: 'қатар келген' },
  { en: 'mean / average', re: /\b(mean|average)\b/i, ru: 'среднее арифметическое', kk: 'орта мән' },
  { en: 'median', re: /\bmedian\b/i, ru: 'медиана (середина ряда)', kk: 'медиана (қатардың ортасы)' },
  { en: 'range', re: /\brange\b/i, ru: 'размах (наибольшее − наименьшее)', kk: 'құлаш (ең үлкені − ең кішісі)' },
  { en: 'slope', re: /\bslope\b/i, ru: 'угловой коэффициент (наклон)', kk: 'бұрыштық коэффициент (көлбеулік)' },
  { en: 'y-intercept', re: /\b[xy]-intercept\b/i, ru: 'точка пересечения с осью', kk: 'осьпен қиылысу нүктесі' },
  { en: 'linear', re: /\blinear(ly)?\b/i, ru: 'линейный', kk: 'сызықтық' },
  { en: 'exponential', re: /\bexponential(ly)?\b/i, ru: 'показательный (экспоненциальный)', kk: 'көрсеткіштік' },
  { en: 'quadratic', re: /\bquadratic\b/i, ru: 'квадратичный', kk: 'квадраттық' },
  { en: 'coefficient', re: /\bcoefficients?\b/i, ru: 'коэффициент', kk: 'коэффициент' },
  { en: 'constant', re: /\bconstants?\b/i, ru: 'постоянная (константа)', kk: 'тұрақты' },
  { en: 'expression', re: /\bexpressions?\b/i, ru: 'выражение', kk: 'өрнек' },
  { en: 'equation', re: /\bequations?\b/i, ru: 'уравнение', kk: 'теңдеу' },
  { en: 'inequality', re: /\binequalit(y|ies)\b/i, ru: 'неравенство', kk: 'теңсіздік' },
  { en: 'solution', re: /\bsolutions?\b/i, ru: 'решение (корень)', kk: 'шешім (түбір)' },
  { en: 'radius / diameter', re: /\b(radius|diameter)\b/i, ru: 'радиус / диаметр', kk: 'радиус / диаметр' },
  { en: 'circumference', re: /\bcircumference\b/i, ru: 'длина окружности', kk: 'шеңбер ұзындығы' },
  { en: 'area', re: /\barea\b/i, ru: 'площадь', kk: 'аудан' },
  { en: 'perimeter', re: /\bperimeter\b/i, ru: 'периметр', kk: 'периметр' },
  { en: 'volume', re: /\bvolume\b/i, ru: 'объём', kk: 'көлем' },
  { en: 'right triangle', re: /\bright triangle\b/i, ru: 'прямоугольный треугольник', kk: 'тікбұрышты үшбұрыш' },
  { en: 'hypotenuse', re: /\bhypotenuse\b/i, ru: 'гипотенуза', kk: 'гипотенуза' },
  { en: 'parallel / perpendicular', re: /\b(parallel|perpendicular)\b/i, ru: 'параллельный / перпендикулярный', kk: 'параллель / перпендикуляр' },
  { en: 'probability', re: /\bprobability\b/i, ru: 'вероятность', kk: 'ықтималдық' },
  { en: 'respectively', re: /\brespectively\b/i, ru: 'соответственно', kk: 'сәйкесінше' },
  { en: 'approximately', re: /\bapproximately\b/i, ru: 'приблизительно', kk: 'шамамен' },
  { en: 'in terms of', re: /\bin terms of\b/i, ru: 'выраженный через', kk: 'арқылы өрнектелген' },
  { en: 'rate', re: /\brate\b/i, ru: 'скорость, темп (на единицу)', kk: 'жылдамдық, қарқын (бірлікке)' },
]

export interface Transition {
  en: string
  ru: string
  kk: string
  /** зачем нужна: contrast, result, addition, example, similarity, sequence, emphasis, specify */
  job: 'contrast' | 'result' | 'addition' | 'example' | 'similarity' | 'sequence' | 'emphasis' | 'specify'
}

export const TRANSITIONS: Transition[] = [
  { en: 'however', ru: 'однако', kk: 'алайда', job: 'contrast' },
  { en: 'in contrast', ru: 'напротив', kk: 'керісінше', job: 'contrast' },
  { en: 'nevertheless', ru: 'тем не менее', kk: 'соған қарамастан', job: 'contrast' },
  { en: 'instead', ru: 'вместо этого', kk: 'оның орнына', job: 'contrast' },
  { en: 'therefore', ru: 'поэтому', kk: 'сондықтан', job: 'result' },
  { en: 'consequently', ru: 'следовательно', kk: 'нәтижесінде', job: 'result' },
  { en: 'thus', ru: 'таким образом', kk: 'осылайша', job: 'result' },
  { en: 'moreover', ru: 'более того', kk: 'оның үстіне', job: 'addition' },
  { en: 'furthermore', ru: 'кроме того', kk: 'сонымен қатар', job: 'addition' },
  { en: 'for example', ru: 'например', kk: 'мысалы', job: 'example' },
  { en: 'for instance', ru: 'к примеру', kk: 'мәселен', job: 'example' },
  { en: 'similarly', ru: 'аналогично', kk: 'сол сияқты', job: 'similarity' },
  { en: 'likewise', ru: 'точно так же', kk: 'дәл солай', job: 'similarity' },
  { en: 'subsequently', ru: 'впоследствии', kk: 'кейіннен', job: 'sequence' },
  { en: 'finally', ru: 'наконец', kk: 'ақырында', job: 'sequence' },
  { en: 'meanwhile', ru: 'тем временем', kk: 'осы кезде', job: 'sequence' },
  { en: 'indeed', ru: 'действительно', kk: 'шынымен де', job: 'emphasis' },
  { en: 'in fact', ru: 'на самом деле', kk: 'іс жүзінде', job: 'emphasis' },
  { en: 'specifically', ru: 'а именно', kk: 'нақтырақ айтқанда', job: 'specify' },
  { en: 'that is', ru: 'то есть', kk: 'яғни', job: 'specify' },
]

/** Термины, встречающиеся в тексте задачи. */
export const termsIn = (text: string) => MATH_TERMS.filter(t => (t.re ?? new RegExp(`\\b${t.en}\\b`, 'i')).test(text))
