import type { Card, Question } from '../lib/types'

/*
 * Дополнительные задания на чтение (оригинальные тексты) и содержимое тем r13, r14, m13, m14.
 * Стиль и сложность как на SAT, тексты написаны с нуля.
 */

const W = 'Which choice completes the text with the most logical and precise word or phrase?'
const MAIN = 'Which choice best states the main idea of the text?'
const PURPOSE = 'Which choice best describes the overall structure of the text?'

type Q = Omit<Question, 'id'>
const ids = (unit: string, qs: Q[]): Question[] => qs.map((q, i) => ({ ...q, id: `${unit}-h${i + 1}` }))

const r1: Q[] = [
  {
    lead: W,
    question: 'The new bridge was designed to be ______: engineers expect it to stand for at least two hundred years with only minor repairs.',
    choices: ['durable', 'fragile', 'temporary', 'decorative'],
    answer: 0,
    explanation: 'Двести лет почти без ремонта — значит прочный, долговечный: durable.',
    steps: ['Подсказка после двоеточия: 200 лет, мало ремонта', 'Своё слово: «прочный»', 'durable = долговечный'],
    diff: 1,
  },
  {
    lead: W,
    question: 'Although the speaker’s argument seemed convincing at first, a closer look at her data revealed several ______ that weakened her conclusion.',
    choices: ['flaws', 'strengths', 'sources', 'examples'],
    answer: 0,
    explanation: 'Although — поворот: сначала убедительно, но потом нашли то, что ослабило вывод: flaws (недостатки).',
    steps: ['Although сигналит о контрасте', '«weakened her conclusion» — нужно что-то плохое', 'flaws = недостатки'],
    diff: 2,
  },
  {
    lead: W,
    question: 'Rather than ______ the results of the failed experiment, the team published them in full so that other researchers could learn from their mistakes.',
    choices: ['concealing', 'sharing', 'repeating', 'celebrating'],
    answer: 0,
    explanation: 'Rather than — «вместо того чтобы». Вместо того чтобы скрыть, они опубликовали: concealing (скрывать).',
    steps: ['Rather than X, they published → X противоположно публикации', 'Противоположность «опубликовать» — «скрыть»', 'concealing'],
    diff: 2,
  },
  {
    lead: W,
    question: 'The poet’s style is notably ______; she uses few words, and each line seems carefully chosen to carry as much meaning as possible.',
    choices: ['economical', 'elaborate', 'careless', 'repetitive'],
    answer: 0,
    explanation: 'Мало слов, каждая строка несёт максимум смысла — экономный, сжатый стиль: economical.',
    steps: ['Подсказка после точки с запятой: «few words», «carefully chosen»', 'Своё слово: «сжатый, экономный»', 'economical'],
    diff: 3,
  },
]

const r2: Q[] = [
  {
    lead: MAIN,
    passage: 'For years, city planners assumed that adding lanes to busy roads would reduce traffic. Yet studies in several cities found the opposite: within a few years, the wider roads were just as crowded as before. Researchers call this "induced demand." When driving becomes easier, more people choose to drive, and the new space fills up.',
    question: 'Which choice best states the main idea of the text?',
    choices: [
      'Making roads wider tends to attract more drivers, so traffic does not improve for long.',
      'City planners rarely study traffic before building new roads.',
      'Most people prefer driving to using public transportation.',
      'Wider roads are more dangerous than narrow roads.',
    ],
    answer: 0,
    explanation: 'Текст объясняет, почему новые полосы не помогают: они привлекают больше машин (induced demand).',
    steps: ['Первая фраза — старое мнение, Yet — поворот к главному', 'Главное: расширение дорог → больше водителей → пробки возвращаются', 'Остальные варианты — детали или то, чего в тексте нет'],
    diff: 2,
  },
  {
    lead: MAIN,
    passage: 'The Aral Sea was once the fourth-largest lake in the world. Beginning in the 1960s, the rivers that fed it were diverted to water cotton fields, and the sea began to shrink. By the 2000s, it had split into several smaller bodies of water. Recently, however, a dam built in Kazakhstan has helped the northern part of the sea recover, and fish have returned to its waters.',
    question: 'Which choice best states the main idea of the text?',
    choices: [
      'The Aral Sea shrank because of river diversion, but part of it has begun to recover.',
      'Cotton is the most important crop in Central Asia.',
      'The Aral Sea is still the fourth-largest lake in the world.',
      'Dams always harm the environment around lakes.',
    ],
    answer: 0,
    explanation: 'Текст: море обмелело из-за отвода рек, но северная часть восстанавливается благодаря дамбе.',
    steps: ['Начало: море было огромным и обмелело', 'however — поворот: часть восстанавливается', 'Главная мысль объединяет обе части'],
    diff: 1,
  },
  {
    lead: MAIN,
    passage: 'Many people believe that creativity is a rare gift. But psychologists who study creative work describe it differently. In their view, creative breakthroughs usually come after long periods of practice, failed attempts, and small improvements. The "sudden" idea, they argue, is often the final step of a long process that observers never see.',
    question: 'Which choice best states the main idea of the text?',
    choices: [
      'Creative success usually results from long, mostly unseen effort rather than a sudden gift.',
      'Psychologists disagree about whether creativity can be measured.',
      'Most creative people fail more often than they succeed.',
      'Observers rarely notice when someone has a creative idea.',
    ],
    answer: 0,
    explanation: 'После But — позиция психологов: прорыв — итог долгой работы, а не дар.',
    steps: ['Первое предложение — распространённое мнение', 'But вводит главную мысль автора', 'Ответ пересказывает мнение психологов'],
    diff: 2,
  },
]

const r5: Q[] = [
  {
    lead: 'Which finding, if true, would most directly support the researcher’s claim?',
    passage: 'A researcher claims that students who sleep at least eight hours remember new vocabulary better than students who sleep less.',
    question: 'Which finding, if true, would most directly support the researcher’s claim?',
    choices: [
      'Students who slept eight or more hours recalled more new words the next day than students who slept less.',
      'Students who slept less reported feeling more tired in the morning.',
      'Most students sleep fewer than eight hours on school nights.',
      'Students learned more words when they studied in the morning.',
    ],
    answer: 0,
    explanation: 'Утверждение связывает сон и запоминание слов. Поддерживает только вариант, где больше сна → больше запомненных слов.',
    steps: ['Выдели две части утверждения: сон ≥ 8 часов и запоминание слов', 'Ищи вариант, где есть обе части и связь между ними', 'Только первый вариант сравнивает запоминание при разном сне'],
    diff: 1,
  },
  {
    lead: 'Which quotation from the text most effectively illustrates the claim?',
    passage: 'In a short story, the narrator describes her grandfather as someone who valued patience above all else. Claim: the grandfather believed good results come from waiting calmly.',
    question: 'Which quotation most effectively illustrates the claim?',
    choices: [
      '"Apples picked too early are sour," he told me. "Let the tree decide when they are ready."',
      '"He owned the oldest orchard in the valley."',
      '"Every morning he walked to the river before breakfast."',
      '"His hands were rough from years of work."',
    ],
    answer: 0,
    explanation: 'Цитата про яблоки показывает мысль «дождись, и результат будет хорошим» — это и есть терпение.',
    steps: ['Утверждение: дед ценил спокойное ожидание', 'Ищи цитату про ожидание и результат', 'Только первая цитата об этом'],
    diff: 2,
  },
  {
    lead: 'Which finding, if true, would most directly weaken the hypothesis?',
    passage: 'Ecologists hypothesize that a certain songbird has declined in the region mainly because new buildings have destroyed its nesting sites.',
    question: 'Which finding, if true, would most directly weaken the hypothesis?',
    choices: [
      'The bird has declined just as quickly in nearby protected forests where nothing was built.',
      'Several new buildings were constructed in the region last year.',
      'The bird builds its nests in low shrubs.',
      'Other bird species in the region have also been studied.',
    ],
    answer: 0,
    explanation: 'Если птиц стало меньше и там, где ничего не строили, значит, главная причина не стройка — гипотеза ослабевает.',
    steps: ['Гипотеза: причина — строительство', 'Ослабить = показать, что спад есть и без строительства', 'Первый вариант делает именно это'],
    diff: 3,
  },
]

const r6: Q[] = [
  {
    lead: 'The student wants to emphasize a difference between the two lakes. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    passage: 'While researching a topic, a student has taken the following notes:\n• Lake Balkhash is located in eastern Kazakhstan.\n• Its western part contains fresh water.\n• Its eastern part contains salty water.\n• Lake Alakol, nearby, is salty throughout.',
    question: 'Which choice most effectively emphasizes a difference between the two lakes?',
    choices: [
      'Unlike Lake Alakol, which is salty throughout, Lake Balkhash has fresh water in its western part.',
      'Lake Balkhash and Lake Alakol are both located in Kazakhstan.',
      'Lake Balkhash has salty water in its eastern part.',
      'Lake Alakol is near Lake Balkhash in eastern Kazakhstan.',
    ],
    answer: 0,
    explanation: 'Цель — различие. Только первый вариант сравнивает озёра (Unlike…) и называет разницу.',
    steps: ['Прочитай цель: «difference between the two lakes»', 'Нужен вариант, где есть оба озера и разница', 'Unlike… — признак сравнения'],
    diff: 1,
  },
  {
    lead: 'The student wants to introduce the invention to an audience unfamiliar with it. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
    passage: 'While researching a topic, a student has taken the following notes:\n• The yurt is a portable round dwelling.\n• It has been used by nomadic peoples of Central Asia for centuries.\n• Its wooden frame can be taken apart and carried by horses or camels.\n• A felt covering keeps it warm in winter.',
    question: 'Which choice most effectively introduces the yurt to an unfamiliar audience?',
    choices: [
      'The yurt, a portable round dwelling used by Central Asian nomads for centuries, has a wooden frame that can be taken apart and carried.',
      'A felt covering keeps the yurt warm in winter.',
      'Horses and camels can carry many heavy objects.',
      'Nomadic peoples of Central Asia have used many kinds of shelters.',
    ],
    answer: 0,
    explanation: 'Для незнакомой аудитории нужно объяснить, что это: первый вариант даёт определение и главные черты.',
    steps: ['Цель: «introduce… to an audience unfamiliar with it»', 'Нужно определение (что это такое)', 'Первый вариант объясняет, что такое юрта'],
    diff: 2,
  },
]

const r9: Q[] = [
  {
    lead: PURPOSE,
    passage: 'Some historians argue that the printing press changed Europe mainly by making books cheaper. Others point out that cheaper books alone would not have mattered if more people had not learned to read. In fact, literacy rates rose sharply in the century after the press appeared, suggesting that the two changes reinforced each other.',
    question: 'Which choice best describes the overall structure of the text?',
    choices: [
      'It presents one view, adds a qualification, and then offers evidence that connects the two.',
      'It describes an invention and then lists its technical features.',
      'It tells a story about a single historian and his discovery.',
      'It argues that the printing press had no real effect on Europe.',
    ],
    answer: 0,
    explanation: 'Сначала одно мнение (дешёвые книги), затем уточнение (нужна грамотность), затем факт, связывающий оба.',
    steps: ['Предложение 1: мнение одних историков', 'Предложение 2: уточнение других', 'Предложение 3: данные, которые связывают оба взгляда'],
    diff: 2,
  },
  {
    lead: 'Which choice best describes the function of the underlined sentence in the text as a whole?',
    passage: 'Octopuses can change the color of their skin in a fraction of a second. [Underlined: Surprisingly, most octopuses are thought to be colorblind.] Scientists are still trying to understand how an animal that cannot see color manages to match its surroundings so precisely.',
    question: 'Which choice best describes the function of the underlined sentence?',
    choices: [
      'It introduces a puzzling fact that the rest of the text treats as an open question.',
      'It provides an example of how octopuses hunt.',
      'It disproves the claim made in the first sentence.',
      'It summarizes the scientists’ final conclusion.',
    ],
    answer: 0,
    explanation: 'Предложение вводит загадку (меняют цвет, но не видят цвета), и дальше текст говорит, что учёные это ещё выясняют.',
    steps: ['Surprisingly — сигнал неожиданного факта', 'Следующее предложение: учёные всё ещё пытаются понять', 'Значит, функция — поставить загадку'],
    diff: 3,
  },
]

const r10: Q[] = [
  {
    lead: 'Based on the texts, how would the author of Text 2 most likely respond to the claim in Text 1?',
    passage: 'Text 1\nHomework in elementary school offers little benefit. Studies show that young children who do more homework do not score higher on tests than those who do less.\n\nText 2\nTest scores are not the only reason to give homework. Short assignments can help young children build habits, such as planning their time, that pay off in later grades.',
    question: 'How would the author of Text 2 most likely respond to Text 1?',
    choices: [
      'By arguing that homework may have benefits that test scores do not capture.',
      'By agreeing that homework should be eliminated in elementary school.',
      'By questioning whether the studies in Text 1 were conducted at all.',
      'By claiming that young children should do more homework than older students.',
    ],
    answer: 0,
    explanation: 'Text 2 не спорит с данными, а говорит: польза есть, но не в оценках (привычки). Значит, ответ — польза, которую тесты не измеряют.',
    steps: ['Text 1: пользы нет, потому что оценки не выше', 'Text 2: оценки — не единственная причина, есть привычки', 'Ответ: польза, не видная в тестах'],
    diff: 2,
  },
]

const r11: Q[] = [
  {
    lead: 'Which choice most effectively uses data from the table to complete the statement?',
    passage: 'Average daily screen time (hours) by age group:\nAges 10–12: 4.5\nAges 13–15: 6.0\nAges 16–18: 7.5\n\nA student claims that screen time increases with age among the groups surveyed.',
    question: 'Which choice most effectively uses data from the table to support the claim?',
    choices: [
      'Screen time rises from 4.5 hours for ages 10–12 to 6.0 for ages 13–15 and 7.5 for ages 16–18.',
      'Students ages 13–15 spend 6.0 hours a day on screens.',
      'Some students spend more than 7 hours a day on screens.',
      'Screen time is lower for ages 10–12 than many parents expect.',
    ],
    answer: 0,
    explanation: 'Утверждение о росте с возрастом: нужно показать все три группы по порядку — только первый вариант.',
    steps: ['Утверждение: «increases with age» — нужен тренд', 'Тренд виден только при сравнении всех групп', 'Первый вариант называет все три числа по возрастанию'],
    diff: 1,
  },
  {
    lead: 'Which choice most effectively uses data from the graph to complete the text?',
    passage: 'A survey asked students how they travel to school. In 2020, 40% walked and 35% rode the bus. In 2024, 30% walked and 45% rode the bus. A city official notes that between 2020 and 2024, ______',
    question: 'Which choice best completes the text?',
    choices: [
      'the share of students riding the bus increased while the share walking decreased.',
      'more students walked to school than rode the bus.',
      'the share of students walking stayed about the same.',
      'the number of students in the city decreased.',
    ],
    answer: 0,
    explanation: 'Автобус 35% → 45% (вырос), пешком 40% → 30% (упал). Количество учеников в данных не указано.',
    steps: ['Сравни 2020 и 2024 по каждой категории', 'Автобус: +10 п.п., пешком: −10 п.п.', 'Первый вариант точно описывает изменения'],
    diff: 2,
  },
]

export const RW_HAND_EXTRA: Record<string, Question[]> = {
  r1: ids('r1', r1),
  r2: ids('r2', r2),
  r5: ids('r5', r5),
  r6: ids('r6', r6),
  r9: ids('r9', r9),
  r10: ids('r10', r10),
  r11: ids('r11', r11),
}

// ---------- r13: литература и поэзия ----------
export const R13_CARDS: Card[] = [
  { title: 'Литературный текст на SAT', text: 'Отрывок из рассказа, романа или стихотворения. Чаще всего спрашивают: что чувствует герой, зачем автор использует деталь, какое главное впечатление создаёт текст.' },
  { title: 'Ищи доказательство в тексте', text: 'Правильный ответ всегда подтверждается словами из отрывка. Если вариант «звучит красиво», но в тексте его не видно — он неверный.', example: '«She smiled but did not look up» — радость? Нет: скорее вежливость или смущение.' },
  { title: 'Образы в поэзии', text: 'Сравнения (like, as) и метафоры переносят свойства одного предмета на другой. Спроси себя: что общего у этих двух вещей?', example: '"Her voice was a closed door" — голос холодный, она не хочет говорить.' },
]

export const R13: { practice: Question[]; test: Question[] } = (() => {
  const qs = ids('r13', [
    {
      lead: 'Based on the text, how does the narrator feel about the move?',
      passage: 'The boxes stood in the hallway like strangers waiting to be introduced. I walked past them slowly, touching the doorframe where my height had been marked every birthday since I was four. Tomorrow someone else would live here, and the marks would be painted over.',
      question: 'Based on the text, how does the narrator most likely feel about the move?',
      choices: ['Sad about leaving behind a place full of memories', 'Excited to meet new neighbors', 'Angry at the people who bought the house', 'Indifferent to where the family lives'],
      answer: 0,
      explanation: 'Он медленно проходит, трогает отметки роста, думает, что их закрасят — грусть по воспоминаниям.',
      steps: ['Детали: «slowly», отметки роста с 4 лет', '«would be painted over» — потеря памяти', 'Чувство: грусть'],
      diff: 1,
    },
    {
      lead: 'Which choice best describes the function of the comparison in the first sentence?',
      passage: 'The boxes stood in the hallway like strangers waiting to be introduced. I walked past them slowly, touching the doorframe where my height had been marked every birthday since I was four.',
      question: 'The comparison of the boxes to "strangers waiting to be introduced" mainly suggests that',
      choices: ['the packed-up home already feels unfamiliar to the narrator.', 'the narrator is expecting guests.', 'the boxes are arranged neatly in a line.', 'the narrator does not know who packed the boxes.'],
      answer: 0,
      explanation: 'Вещи в коробках «как незнакомцы» — дом уже кажется чужим.',
      steps: ['Сравнение: коробки = незнакомцы', 'Что общего? Что-то чужое, непривычное', 'Значит, дом стал чужим'],
      diff: 2,
    },
    {
      lead: 'Which choice best states the main idea of the poem?',
      passage: 'The poem describes an old tree in a schoolyard. In early stanzas, children climb it and carve their names into its bark. In the final stanza, the speaker returns as an adult, finds the names faded, and notices new names carved above them.',
      question: 'Which choice best states the main idea of the poem?',
      choices: ['Places carry the marks of many generations, as each one passes its place to the next.', 'Carving names into trees damages them.', 'Schoolyards should have more trees.', 'The speaker regrets climbing the tree as a child.'],
      answer: 0,
      explanation: 'Старые имена выцвели, выше — новые: место хранит следы поколений, одно сменяет другое.',
      steps: ['Начало: дети вырезают имена', 'Конец: старые имена выцвели, появились новые', 'Идея: смена поколений'],
      diff: 2,
    },
    {
      lead: 'Based on the text, what is the main reason Asel hesitates?',
      passage: 'Asel held the letter for a long time before opening it. Three years of practice had led to this audition, and the envelope felt too light to contain good news. Her brother watched from the doorway, pretending to read.',
      question: 'Based on the text, why does Asel most likely hesitate to open the letter?',
      choices: ['She fears the letter contains a rejection after years of effort.', 'She does not know who sent the letter.', 'She wants her brother to open it for her.', 'She has already been told the results.'],
      answer: 0,
      explanation: 'Три года подготовки, конверт «слишком лёгкий для хороших новостей» — она боится отказа.',
      steps: ['Деталь: три года практики → высокие ставки', '«too light to contain good news» — ожидание плохого', 'Причина: страх отказа'],
      diff: 1,
    },
    {
      lead: 'Which choice best describes what the brother’s behavior suggests?',
      passage: 'Asel held the letter for a long time before opening it. Her brother watched from the doorway, pretending to read.',
      question: 'The detail that the brother is "pretending to read" mainly suggests that he',
      choices: ['cares about the result but does not want to pressure Asel.', 'is uninterested in the letter.', 'is reading a very difficult book.', 'is angry with his sister.'],
      answer: 0,
      explanation: 'Он смотрит, но делает вид, что читает: ему важно, но он не хочет давить.',
      steps: ['Он «watched» — значит, ему интересно', '«pretending» — скрывает интерес', 'Вывод: волнуется, но тактичен'],
      diff: 3,
    },
    {
      lead: 'Which choice best describes the tone of the passage?',
      passage: 'Every evening the old fisherman mended his nets by the window, humming songs nobody else remembered. The village had changed, the boats had motors now, but his hands still moved in the slow, patient rhythm his father had taught him.',
      question: 'Which choice best describes the tone of the passage?',
      choices: ['Quietly respectful', 'Bitterly critical', 'Playfully humorous', 'Urgently alarmed'],
      answer: 0,
      explanation: 'Спокойное, уважительное описание старых привычек рыбака — ни критики, ни юмора, ни тревоги.',
      steps: ['Слова: «patient rhythm», «humming», «his father had taught him»', 'Автор описывает с теплом и уважением', 'Тон: quietly respectful'],
      diff: 2,
    },
  ])
  return { practice: qs.slice(0, 4), test: qs.slice(4) }
})()

// ---------- r14: сложные научные тексты ----------
export const R14_CARDS: Card[] = [
  { title: 'Научный текст: схема', text: 'Обычно: что изучали → что предполагали (hypothesis) → что сделали → что нашли → что это значит. Найди эти части, и вопрос станет проще.' },
  { title: 'Осторожные выводы', text: 'Учёные пишут осторожно: suggests, may, is associated with. Правильный ответ на SAT тоже осторожный. Варианты со словами always, proves, never — часто ловушка.', example: '«Results suggest a link» ≠ «Results prove that X causes Y».' },
  { title: 'Поддержать или ослабить', text: 'Поддержать гипотезу — найти данные, где связь видна. Ослабить — найти случай, где причина есть, а результата нет (или наоборот).' },
]

export const R14: { practice: Question[]; test: Question[] } = (() => {
  const qs = ids('r14', [
    {
      lead: 'Which choice best describes what the researchers found?',
      passage: 'Biologists placed small speakers near coral reefs that had been damaged by storms. The speakers played recordings of healthy reefs, full of the sounds of fish and shrimp. Over six weeks, twice as many young fish settled at the reefs with speakers as at similar reefs without them.',
      question: 'Which choice best states the researchers’ finding?',
      choices: ['Sounds of healthy reefs attracted more young fish to damaged reefs.', 'Storms do not damage coral reefs as much as expected.', 'Young fish avoid reefs that have speakers.', 'Shrimp make louder sounds than fish.'],
      answer: 0,
      explanation: 'С динамиками рыб поселилось вдвое больше — звуки здоровых рифов привлекают рыбу.',
      steps: ['Что сделали: включали звуки здоровых рифов', 'Результат: в 2 раза больше молодых рыб', 'Вывод: звуки привлекают рыб'],
      diff: 2,
    },
    {
      lead: 'Which choice most logically completes the text?',
      passage: 'Plants in a greenhouse were given either red light or blue light for a month. Plants under blue light grew shorter but had thicker leaves, while plants under red light grew taller with thinner leaves. These results suggest that ______',
      question: 'Which choice most logically completes the text?',
      choices: ['the color of light can influence how plants grow.', 'blue light is harmful to all plants.', 'plants grow best in complete darkness.', 'red light makes leaves thicker.'],
      answer: 0,
      explanation: 'Разный цвет света → разный рост. Осторожный вывод: цвет света влияет на рост. «Harmful to all plants» — слишком сильно.',
      steps: ['Сравни группы: синий — короче и толще листья, красный — выше и тоньше', 'Единственная разница — цвет света', 'Вывод: цвет влияет на рост'],
      diff: 2,
    },
    {
      lead: 'Which finding, if true, would most directly weaken the researchers’ conclusion?',
      passage: 'Researchers noticed that cities with more trees had lower summer temperatures. They concluded that trees cool cities by providing shade and releasing water vapor.',
      question: 'Which finding, if true, would most directly weaken the conclusion?',
      choices: ['The cities with more trees were also located much farther north, where summers are cooler anyway.', 'Trees release water vapor through their leaves.', 'Some cities planted new trees last year.', 'Shade can lower the temperature of a sidewalk.'],
      answer: 0,
      explanation: 'Если «зелёные» города просто севернее, прохлада может объясняться климатом, а не деревьями — вывод ослабевает.',
      steps: ['Вывод: деревья → прохлада', 'Ослабить = другая причина прохлады', 'Север — другая причина'],
      diff: 3,
    },
    {
      lead: 'Which choice best describes the function of the second sentence?',
      passage: 'Tardigrades are tiny animals that can survive extreme cold, heat, and even the vacuum of space. One reason is a special protein that wraps around their DNA and shields it from damage. Scientists hope this protein might one day help protect human cells during medical treatments.',
      question: 'Which choice best describes the function of the second sentence in the text as a whole?',
      choices: ['It explains one cause of the ability described in the first sentence.', 'It questions whether tardigrades can really survive in space.', 'It describes a medical treatment for humans.', 'It compares tardigrades to other tiny animals.'],
      answer: 0,
      explanation: '«One reason is…» — объяснение причины выживаемости из первого предложения.',
      steps: ['Предложение 1: тихоходки выживают в крайних условиях', 'Предложение 2: «One reason is…» — причина', 'Функция: объяснить причину'],
      diff: 1,
    },
    {
      lead: 'Which choice best describes how the study was designed?',
      passage: 'To test whether music helps concentration, researchers asked 120 students to solve puzzles. Half worked in silence and half listened to instrumental music. Students were assigned to groups at random, and all received the same puzzles.',
      question: 'Why did the researchers most likely assign students to groups at random?',
      choices: ['To make the two groups similar, so differences in results could be linked to the music.', 'To make the puzzles easier for students who listened to music.', 'To ensure that every student enjoyed the experiment.', 'To reduce the number of students needed for the study.'],
      answer: 0,
      explanation: 'Случайное распределение делает группы похожими, поэтому разница в результатах связана с музыкой, а не с самими учениками.',
      steps: ['Две группы отличаются только музыкой', 'Случайный выбор убирает другие различия между группами', 'Тогда разницу можно связать с музыкой'],
      diff: 3,
    },
    {
      lead: 'Which choice most logically completes the text?',
      passage: 'Saiga antelopes, found on the steppes of Kazakhstan, nearly disappeared in the early 2000s, when fewer than 50,000 remained. After strict protection against hunting, their number grew to over a million by 2022. This recovery suggests that ______',
      question: 'Which choice most logically completes the text?',
      choices: ['protection from hunting played an important role in the population’s growth.', 'saigas no longer need any protection.', 'hunting has no effect on wild animal populations.', 'all endangered species will recover within twenty years.'],
      answer: 0,
      explanation: 'После запрета охоты численность выросла — осторожный вывод: защита сыграла важную роль. Остальное — слишком сильные обобщения.',
      steps: ['Факт: после защиты численность выросла в 20 раз', 'Осторожный вывод: защита помогла', 'Отбрось «all», «no longer», «no effect»'],
      diff: 2,
    },
  ])
  return { practice: qs.slice(0, 4), test: qs.slice(4) }
})()

// ---------- m13, m14: карточки уроков (задания — из генераторов) ----------
export const M13_CARDS: Card[] = [
  { title: 'Уравнение окружности', text: '(x − h)² + (y − k)² = r². Центр (h, k), радиус r. Справа стоит r², а не r.', example: '(x − 2)² + (y + 3)² = 25 → центр (2, −3), r = 5' },
  { title: 'Знаки «наоборот»', text: 'x − 2 значит h = 2, а y + 3 значит k = −3. Внутри скобок знак противоположный координате.' },
  { title: 'Выделение полного квадрата', text: 'Если уравнение «раскрыто», собери квадраты: x² − 6x = (x − 3)² − 9. Перенеси числа вправо — получишь r².', example: 'x² + y² − 6x + 4y − 12 = 0\n(x − 3)² + (y + 2)² = 12 + 9 + 4 = 25 → r = 5' },
]

export const M14_CARDS: Card[] = [
  { title: 'Совместная работа', text: 'Если один делает работу за a часов, а другой за b, то вместе за час они делают 1/a + 1/b работы. Время = 1 ÷ (1/a + 1/b).', example: '3 ч и 6 ч: 1/3 + 1/6 = 1/2 → 2 часа' },
  { title: 'Последовательные числа', text: 'Обозначь n, n + 1, n + 2. Для чётных/нечётных: n, n + 2, n + 4.' },
  { title: 'Смеси', text: 'Считай «чистое вещество» в каждой части, сложи и раздели на общий объём.', example: '10 л 20% + 10 л 40%: соли 2 + 4 = 6 л из 20 л → 30%' },
]
