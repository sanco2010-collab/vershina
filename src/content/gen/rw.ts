import type { Question } from '../../lib/types'

/*
 * Задания Reading & Writing, собранные из таблиц оригинальных предложений:
 * грамматика (границы предложений, согласование, апострофы, времена) и слова-связки.
 * Вопросы на английском, как на SAT; объяснения на русском.
 */

const LEAD = 'Which choice completes the text so that it conforms to the conventions of Standard English?'
const LEAD_T = 'Which choice completes the text with the most logical transition?'

type Q = Omit<Question, 'id'>
const ids = (unit: string, qs: Q[]): Question[] => qs.map((q, i) => ({ ...q, id: `${unit}-x${i + 1}` }))

// ---------- r3: границы предложений ----------
// [до пропуска (последнее слово), после пропуска (первое слово второго предложения), сложность]
const BOUNDARIES: [string, string, 1 | 2 | 3][] = [
  ['The library extended its hours during exam week', 'students filled every table until midnight', 1],
  ['Kazakhstan is the largest landlocked country in the world', 'its steppe stretches for thousands of kilometers', 2],
  ['The robotics team tested the arm forty times', 'only then did they trust it in competition', 3],
  ['Honeybees communicate through a series of movements', 'scientists call this behavior the waggle dance', 2],
  ['The bakery sold out of bread by noon', 'the owner decided to open an hour earlier the next day', 1],
  ['Glaciers in the Tian Shan have been shrinking for decades', 'researchers measure their edges every summer', 2],
  ['The first draft of the novel was rejected by six publishers', 'the seventh accepted it within a week', 2],
  ['Solar panels work best when they face the sun directly', 'many are mounted on frames that slowly turn', 3],
  ['Our class planted twenty saplings along the river', 'by spring, all but two had grown new leaves', 1],
  ['The violinist practiced the difficult passage slowly at first', 'later she increased the tempo one beat at a time', 2],
]

function boundaryQ([a, b, diff]: [string, string, 1 | 2 | 3]): Q {
  const words = a.split(' ')
  const last = words.pop()!
  const first = b.split(' ')[0]
  const rest = b.split(' ').slice(1).join(' ')
  const B = first[0].toUpperCase() + first.slice(1)
  return {
    lead: LEAD,
    question: `${words.join(' ')} ______ ${rest}.`,
    choices: [`${last}; ${first}`, `${last}, ${first}`, `${last} ${first}`, `${last}, and, ${B}`],
    answer: 0,
    explanation: `Две части — два полных предложения (у каждого своё подлежащее и сказуемое). Их можно соединить точкой с запятой. Одна запятая даёт ошибку comma splice, без знака получается run-on.`,
    steps: [`Проверь первую часть: «${a}» — это полное предложение`, `Вторая часть «${b}» — тоже полное предложение`, 'Два полных предложения: точка, точка с запятой или запятая + and/but', `Ответ: «${last}; ${first}»`],
    diff,
  }
}

// ---------- r7: согласование подлежащего и сказуемого ----------
// [начало с подлежащим, главное слово, единственное число?, окончание, сложность]
const AGREEMENT: [string, string, boolean, string, 1 | 2 | 3][] = [
  ['Today, the collection of rare stamps', 'collection', true, 'on display in the main hall.', 2],
  ['Each year, the students in the advanced chemistry class', 'students', false, 'responsible for the school science fair.', 1],
  ['Right now, the box of old letters from my grandparents', 'box', true, 'sitting on the top shelf of the closet.', 2],
  ['Currently, the paintings in the east wing of the museum', 'paintings', false, 'being cleaned by a team of experts.', 2],
  ['These days, one of the most popular apps among teenagers', 'one', true, 'a tool for learning languages.', 3],
  ['At the moment, the members of the debate team', 'members', false, 'preparing for the national tournament.', 1],
  ['Today, the number of electric buses in Almaty', 'number', true, 'higher than ever before.', 3],
  ['Now, the results of the survey, which included over 500 families,', 'results', false, 'available online.', 3],
  ['This season, the herd of wild horses near the river', 'herd', true, 'larger than last year.', 2],
  ['Every morning, the sounds of the city', 'sounds', false, 'louder than the birds outside my window.', 1],
  ['Right now, the teacher, along with her students,', 'teacher', true, 'visiting the observatory.', 3],
  ['Today, the instructions for building the model', 'instructions', false, 'printed on both sides of the page.', 2],
]

function agreementQ([start, head, single, end, diff]: [string, string, boolean, string, 1 | 2 | 3]): Q {
  const right = single ? 'is' : 'are'
  return {
    lead: LEAD,
    question: `${start} ______ ${end}`,
    choices: [right, single ? 'are' : 'is', single ? 'were' : 'was', single ? 'have been' : 'has been'],
    answer: 0,
    explanation: `Главное слово подлежащего — «${head}» (${single ? 'единственное' : 'множественное'} число). Слова между подлежащим и глаголом не влияют на форму. Время настоящее (подсказка в начале), поэтому «${right}».`,
    steps: [`Найди главное слово подлежащего: ${head}`, `Оно в ${single ? 'единственном' : 'множественном'} числе → глагол ${single ? 'is' : 'are'}`, 'Подсказка времени в начале предложения — настоящее время', `Ответ: ${right}`],
    diff,
  }
}

// ---------- r8: апострофы ----------
// [предложение с ___, верно, неверные ×3, объяснение, сложность]
const APOSTROPHES: [string, string, string[], string, 1 | 2 | 3][] = [
  ['After the match, the ______ uniforms were washed and folded by the volunteers.', "team's", ['teams', "teams's", "team'"], 'Одна команда (team), форма принадлежности: team’s.', 1],
  ['All of the ______ projects were displayed in the gym for parents to see.', "students'", ["student's", 'students', "students's"], 'Много учеников (students), принадлежность множественного числа: apostrophe после s — students’.', 2],
  ['The ______ toys were scattered across every room of the house.', "children's", ["childrens'", 'childrens', "child's"], 'children уже множественное число без -s, поэтому children’s.', 3],
  ['The museum displayed the ______ final sketch next to the finished painting.', "artist's", ['artists', "artists'", "artist'"], 'Один художник: artist’s.', 1],
  ['When the storm passed, the old oak tree had lost most of ______ leaves.', 'its', ["it's", "its'", 'it is'], 'its — «его» (принадлежность). it’s = it is.', 2],
  ['The two ______ houses stood on opposite sides of the river.', "brothers'", ["brother's", 'brothers', "brothers's"], 'Два брата (brothers) и их дома: brothers’.', 2],
  ['______ going to present first at tomorrow’s science fair?', "Who's", ['Whose', "Whos'", 'Whos'], 'Нужно who is: Who’s. Whose — «чей».', 3],
  ['The ______ decision surprised everyone in the courtroom.', "judge's", ['judges', "judges'", "judge'"], 'Один судья: judge’s.', 1],
  ['Several ______ nests were found on the roof of the old school.', "birds'", ["bird's", 'birds', "birds's"], 'Много птиц (several), их гнёзда: birds’.', 2],
  ['The ______ new rules will start on Monday, according to the principal.', "school's", ['schools', "schools'", "school'"], 'Одна школа: school’s.', 1],
]

function apostropheQ([q, right, wrong, why, diff]: [string, string, string[], string, 1 | 2 | 3]): Q {
  return {
    lead: LEAD,
    question: q,
    choices: [right, ...wrong],
    answer: 0,
    explanation: why,
    steps: ['Определи: это принадлежность («чей?») или множественное число?', 'Посчитай, сколько владельцев: один или много', why, `Ответ: ${right}`],
    diff,
  }
}

// ---------- r12: времена глаголов ----------
const TENSES: [string, string, string[], string, 1 | 2 | 3][] = [
  ['By the time the guests arrived, the chef ______ the soup.', 'had finished', ['finishes', 'will finish', 'has finished'], 'Действие закончилось до другого события в прошлом (arrived) → Past Perfect: had finished.', 2],
  ['Next summer, my cousin ______ to Astana for a coding camp.', 'will travel', ['traveled', 'has traveled', 'travels'], 'Next summer — будущее: will travel.', 1],
  ['Since 2019, the city ______ more than ten new parks.', 'has opened', ['opened', 'opens', 'will open'], 'Since + год: действие продолжается до сейчас → Present Perfect: has opened.', 2],
  ['Yesterday, the volunteers ______ trash along the riverbank for three hours.', 'collected', ['collect', 'have collected', 'will collect'], 'Yesterday — законченное прошлое: collected.', 1],
  ['Every weekend, my grandmother ______ fresh baursaks for the whole family.', 'makes', ['made', 'is made', 'will have made'], 'Every weekend — привычное действие в настоящем: makes.', 1],
  ['When the power went out, we ______ a movie in the living room.', 'were watching', ['watch', 'will watch', 'have watched'], 'Длительное действие в прошлом, прерванное другим (went out): were watching.', 2],
  ['By 2030, engineers ______ a new bridge across the Ili River.', 'will have built', ['built', 'have built', 'build'], 'By + будущая дата: действие завершится к моменту в будущем → will have built.', 3],
  ['In 1961, Yuri Gagarin ______ from Baikonur into space.', 'launched', ['launches', 'has launched', 'will launch'], 'Конкретная дата в прошлом: launched.', 1],
  ['The scientists, who ______ the data for months, finally published their results last week.', 'had studied', ['study', 'will study', 'studies'], 'Изучали до публикации (last week) → had studied.', 3],
  ['Right now, the orchestra ______ the final piece of the concert.', 'is rehearsing', ['rehearsed', 'had rehearsed', 'will have rehearsed'], 'Right now — действие происходит сейчас: is rehearsing.', 1],
]

function tenseQ([q, right, wrong, why, diff]: [string, string, string[], string, 1 | 2 | 3]): Q {
  return {
    lead: LEAD,
    question: q,
    choices: [right, ...wrong],
    answer: 0,
    explanation: why,
    steps: ['Найди слова-подсказки времени (yesterday, since, by, next…)', why, `Ответ: ${right}`],
    diff,
  }
}

// ---------- r4: слова-связки ----------
type Rel = 'contrast' | 'cause' | 'addition' | 'example' | 'sequence'
const TRANS: Record<Rel, string[]> = {
  contrast: ['However,', 'Nevertheless,', 'Even so,'],
  cause: ['Therefore,', 'As a result,', 'Consequently,'],
  addition: ['Moreover,', 'In addition,', 'Furthermore,'],
  example: ['For example,', 'For instance,'],
  sequence: ['Later,', 'Afterward,', 'Finally,'],
}
const REL_RU: Record<Rel, string> = {
  contrast: 'противопоставление: вторая мысль идёт против ожидания из первой',
  cause: 'следствие: вторая мысль — результат первой',
  addition: 'добавление: вторая мысль добавляет ещё один довод в ту же сторону',
  example: 'пример: вторая мысль — конкретный пример общей идеи',
  sequence: 'последовательность: события идут по порядку во времени',
}
const TRANSITIONS: [string, string, Rel, 1 | 2 | 3][] = [
  ['The trail to the waterfall is steep and rocky.', 'hundreds of hikers reach the top every weekend.', 'contrast', 1],
  ['The heavy snow blocked the only road to the village.', 'the school stayed closed for three days.', 'cause', 1],
  ['Electric scooters are cheap to rent.', 'they produce no exhaust in crowded city centers.', 'addition', 2],
  ['Many animals have adapted to life in the desert.', 'the fennec fox loses heat through its enormous ears.', 'example', 1],
  ['The team first sketched the robot on paper.', 'they built a small cardboard model to test the design.', 'sequence', 2],
  ['The first experiment seemed to confirm the hypothesis.', 'when the team repeated it, the results were completely different.', 'contrast', 2],
  ['The factory switched to solar power in 2021.', 'its electricity costs fell by nearly forty percent.', 'cause', 2],
  ['Reading aloud helps children learn new words.', 'it gives parents and children time to talk together.', 'addition', 2],
  ['Some plants can survive with very little water.', 'certain cacti can go two years without rain.', 'example', 2],
  ['The author’s early stories were ignored by critics.', 'her third novel won the country’s top literary prize.', 'contrast', 3],
  ['Bees pollinate about a third of the crops people eat.', 'the decline of bee populations worries many farmers.', 'cause', 3],
  ['The new library offers free coding classes.', 'it lends laptops to students who do not have one at home.', 'addition', 3],
]

function transitionQ([s1, s2, rel, diff]: [string, string, Rel, 1 | 2 | 3], i: number): Q {
  const right = TRANS[rel][i % TRANS[rel].length]
  const others = (Object.keys(TRANS) as Rel[]).filter(r => r !== rel)
  const wrong = [0, 1, 2].map(k => TRANS[others[(i + k) % others.length]][0])
  return {
    lead: LEAD_T,
    question: `${s1} ______ ${s2}`,
    choices: [right, ...wrong],
    answer: 0,
    explanation: `Связь между предложениями — ${REL_RU[rel]}. Подходит «${right.replace(',', '')}».`,
    steps: ['Прочитай оба предложения без связки', `Определи связь: ${REL_RU[rel]}`, `Выбери связку этого типа: ${right.replace(',', '')}`],
    diff,
  }
}

export const RW_EXTRA: Record<string, Question[]> = {
  r3: ids('r3', BOUNDARIES.map(boundaryQ)),
  r4: ids('r4', TRANSITIONS.map(transitionQ)),
  r7: ids('r7', AGREEMENT.map(agreementQ)),
  r8: ids('r8', APOSTROPHES.map(apostropheQ)),
  r12: ids('r12', TENSES.map(tenseQ)),
}
