import type { Card, Question, Unit } from '../lib/types'

/** Английские слова для SAT. Каждый набор — юнит: карточки слов, потом тест. */
interface Word {
  word: string
  ru: string
  en: string
  example: string
}

interface WordSet {
  id: string
  title: string
  grade: string
  stage: number
  words: Word[]
}

const SETS: WordSet[] = [
  {
    id: 'v1', title: 'Слова: основа', grade: 'с 5 класса', stage: 1, words: [
      { word: 'abundant', ru: 'обильный, многочисленный', en: 'existing in large amounts', example: 'Fresh fruit is abundant at the market in summer.' },
      { word: 'brief', ru: 'краткий', en: 'lasting a short time', example: 'The teacher gave a brief speech before the test.' },
      { word: 'cautious', ru: 'осторожный', en: 'careful to avoid danger', example: 'Be cautious when you cross the busy street.' },
      { word: 'curious', ru: 'любопытный', en: 'eager to learn or know', example: 'The curious child asked hundreds of questions.' },
      { word: 'decline', ru: 'снижаться, уменьшаться', en: 'to become smaller or weaker', example: 'Sales began to decline after the holiday.' },
      { word: 'evident', ru: 'очевидный', en: 'easy to see or understand', example: 'Her talent was evident from her first painting.' },
      { word: 'generous', ru: 'щедрый', en: 'happy to give more than expected', example: 'A generous neighbor shared her vegetables with everyone.' },
      { word: 'rapid', ru: 'быстрый', en: 'happening very fast', example: 'The town saw rapid growth after the new factory opened.' },
    ],
  },
  {
    id: 'v2', title: 'Слова: идеи и факты', grade: '7–8 класс', stage: 1, words: [
      { word: 'accurate', ru: 'точный', en: 'correct in every detail', example: 'The map was accurate enough to guide us home.' },
      { word: 'ambiguous', ru: 'двусмысленный, неясный', en: 'having more than one possible meaning', example: 'The ending of the movie was ambiguous, so we argued about it.' },
      { word: 'consistent', ru: 'постоянный, последовательный', en: 'staying the same over time', example: 'His grades have been consistent all year.' },
      { word: 'crucial', ru: 'решающий, очень важный', en: 'extremely important', example: 'Water is crucial for every living thing.' },
      { word: 'obscure', ru: 'малоизвестный', en: 'not well known', example: 'The song was written by an obscure band from the 1970s.' },
      { word: 'relevant', ru: 'относящийся к делу', en: 'connected to what is being discussed', example: 'Only include facts that are relevant to your topic.' },
      { word: 'subtle', ru: 'едва заметный, тонкий', en: 'not obvious; hard to notice', example: 'There was a subtle change in the color of the sky.' },
      { word: 'valid', ru: 'обоснованный', en: 'logical and well supported', example: 'She made a valid point about the cost of the trip.' },
    ],
  },
  {
    id: 'v3', title: 'Слова: люди и поступки', grade: '8–9 класс', stage: 1, words: [
      { word: 'advocate', ru: 'выступать за, поддерживать', en: 'to publicly support an idea', example: 'Many doctors advocate daily exercise.' },
      { word: 'arrogant', ru: 'высокомерный', en: 'acting more important than others', example: 'The arrogant player refused to listen to his coach.' },
      { word: 'diligent', ru: 'усердный', en: 'working hard and carefully', example: 'A diligent student reviews her notes every evening.' },
      { word: 'hostile', ru: 'враждебный', en: 'unfriendly and ready to fight', example: 'The cat was hostile toward the new puppy.' },
      { word: 'humble', ru: 'скромный', en: 'not proud; modest', example: 'Despite her fame, the singer stayed humble.' },
      { word: 'reluctant', ru: 'неохотный', en: 'not wanting to do something', example: 'He was reluctant to jump into the cold lake.' },
      { word: 'resilient', ru: 'стойкий', en: 'able to recover quickly from difficulty', example: 'The resilient team won after losing three games in a row.' },
      { word: 'skeptical', ru: 'сомневающийся, скептичный', en: 'doubting that something is true', example: 'Scientists were skeptical of the surprising results.' },
    ],
  },
  {
    id: 'v4', title: 'Слова: наука и рассуждение', grade: '9–11 класс', stage: 1, words: [
      { word: 'anomaly', ru: 'аномалия, отклонение', en: 'something unusual or unexpected', example: 'A warm day in January is an anomaly in this region.' },
      { word: 'comprehensive', ru: 'всесторонний, полный', en: 'including everything needed', example: 'The guide gives a comprehensive list of hiking trails.' },
      { word: 'corroborate', ru: 'подтверждать', en: 'to support with new evidence', example: 'A second study helped corroborate the first team\'s findings.' },
      { word: 'empirical', ru: 'основанный на опыте', en: 'based on observation or experiment', example: 'The theory needs empirical evidence from real tests.' },
      { word: 'mitigate', ru: 'смягчать, уменьшать', en: 'to make less harsh or serious', example: 'Planting trees can mitigate the effects of summer heat.' },
      { word: 'novel', ru: 'новый, оригинальный', en: 'new and different', example: 'The engineer proposed a novel way to store energy.' },
      { word: 'plausible', ru: 'правдоподобный', en: 'seeming reasonable or likely', example: 'Her explanation for the delay sounded plausible.' },
      { word: 'undermine', ru: 'подрывать, ослаблять', en: 'to weaken gradually', example: 'Constant noise can undermine a student\'s focus.' },
    ],
  },
  {
    id: 'v5', title: 'Слова: мнения и оценки', grade: '9–10 класс', stage: 2, words: [
      { word: 'biased', ru: 'предвзятый', en: 'unfairly favoring one side', example: 'The article was biased because it showed only one side of the story.' },
      { word: 'candid', ru: 'откровенный', en: 'honest and direct', example: 'She gave a candid answer about her mistakes.' },
      { word: 'concise', ru: 'краткий, сжатый', en: 'short and clear', example: 'Keep your summary concise: no more than three sentences.' },
      { word: 'contradict', ru: 'противоречить', en: 'to say the opposite of', example: 'The new results contradict the earlier study.' },
      { word: 'dubious', ru: 'сомнительный', en: 'probably not true', example: 'The story about the talking fish sounded dubious.' },
      { word: 'emphasize', ru: 'подчёркивать', en: 'to give special importance to', example: 'Coaches often emphasize the importance of rest.' },
      { word: 'objective', ru: 'объективный', en: 'not influenced by personal feelings', example: 'A judge must stay objective and not take sides.' },
      { word: 'profound', ru: 'глубокий', en: 'very great or intense', example: 'Moving to a new country had a profound effect on her life.' },
    ],
  },
  {
    id: 'v6', title: 'Слова: изменения', grade: '9–11 класс', stage: 2, words: [
      { word: 'alter', ru: 'изменять', en: 'to change something', example: 'The architect had to alter the plans after the flood.' },
      { word: 'diminish', ru: 'уменьшаться', en: 'to become less', example: 'The pain began to diminish after a few days.' },
      { word: 'enhance', ru: 'улучшать', en: 'to make better', example: 'Good lighting can enhance a photograph.' },
      { word: 'expand', ru: 'расширять', en: 'to make or become larger', example: 'The bakery plans to expand into the shop next door.' },
      { word: 'fluctuate', ru: 'колебаться', en: 'to go up and down', example: 'Prices for fresh fruit fluctuate from season to season.' },
      { word: 'persist', ru: 'сохраняться, продолжаться', en: 'to continue to exist', example: 'If the cough continues to persist, see a doctor.' },
      { word: 'revive', ru: 'возрождать', en: 'to bring back to life or use', example: 'The town hopes the festival will revive local business.' },
      { word: 'stagnant', ru: 'застойный', en: 'not moving or changing', example: 'The stagnant water in the pond smelled terrible.' },
    ],
  },
  {
    id: 'v7', title: 'Слова: характер', grade: '10–11 класс', stage: 2, words: [
      { word: 'meticulous', ru: 'дотошный, тщательный', en: 'very careful about details', example: 'The meticulous editor checked every comma.' },
      { word: 'pragmatic', ru: 'практичный', en: 'focused on what works', example: 'Instead of arguing, she took a pragmatic approach and found a quick fix.' },
      { word: 'tenacious', ru: 'упорный', en: 'not giving up easily', example: 'The tenacious climber reached the top on her third try.' },
      { word: 'indifferent', ru: 'равнодушный', en: 'not caring or interested', example: 'He seemed indifferent to the result and barely watched the game.' },
      { word: 'eloquent', ru: 'красноречивый', en: 'speaking clearly and powerfully', example: 'Her eloquent speech moved the whole audience.' },
      { word: 'impartial', ru: 'беспристрастный', en: 'treating all sides equally', example: 'The referee must be impartial toward both teams.' },
      { word: 'versatile', ru: 'разносторонний', en: 'able to do many things', example: 'A versatile player can play in almost any position.' },
      { word: 'apprehensive', ru: 'встревоженный', en: 'worried about the future', example: 'Many students feel apprehensive before a big exam.' },
    ],
  },
  {
    id: 'v8', title: 'Слова: академические', grade: '10–11 класс', stage: 2, words: [
      { word: 'hypothesis', ru: 'гипотеза', en: 'an idea to be tested', example: 'Her hypothesis was that plants grow faster with music.' },
      { word: 'inference', ru: 'вывод', en: 'a conclusion from evidence', example: 'From the wet streets, we made the inference that it had rained.' },
      { word: 'assert', ru: 'утверждать', en: 'to state firmly', example: 'The author continues to assert that the plan will work.' },
      { word: 'discrepancy', ru: 'расхождение', en: 'a difference that should not be there', example: 'There was a discrepancy between the two reports.' },
      { word: 'feasible', ru: 'осуществимый', en: 'possible to do', example: 'Building the bridge in one month is not feasible.' },
      { word: 'inherent', ru: 'присущий', en: 'a natural, basic part of something', example: 'Some risk is inherent in any sport.' },
      { word: 'prevalent', ru: 'распространённый', en: 'common in a place or group', example: 'Smartphones are prevalent among teenagers.' },
      { word: 'substantiate', ru: 'обосновывать', en: 'to support with proof', example: 'Scientists need more data to substantiate the claim.' },
    ],
  },
  {
    id: 'v9', title: 'Слова: споры и доказательства', grade: '10–11 класс', stage: 3, words: [
      { word: 'concede', ru: 'признавать (неохотно)', en: 'to admit that something is true, often unwillingly', example: 'After seeing the data, the senator had to concede that the plan was working.' },
      { word: 'refute', ru: 'опровергать', en: 'to prove that a claim is wrong', example: 'The new fossil helped refute the old theory about bird evolution.' },
      { word: 'scrutinize', ru: 'тщательно изучать', en: 'to examine very closely', example: 'Editors scrutinize every number before the article is printed.' },
      { word: 'contend', ru: 'утверждать (в споре)', en: 'to argue that something is true', example: 'Some historians contend that the war began for economic reasons.' },
      { word: 'bolster', ru: 'укреплять, поддерживать', en: 'to make something stronger', example: 'A second survey helped bolster the team\'s argument.' },
      { word: 'lament', ru: 'сожалеть, оплакивать', en: 'to express sadness or regret about something', example: 'Many residents lament the loss of the old town library.' },
      { word: 'tenuous', ru: 'слабый, шаткий', en: 'very weak or uncertain', example: 'The link between the two events was tenuous at best.' },
      { word: 'compelling', ru: 'убедительный', en: 'very convincing', example: 'The lawyer made a compelling case for her client.' },
    ],
  },
  {
    id: 'v10', title: 'Слова: тон автора', grade: '10–11 класс', stage: 3, words: [
      { word: 'ambivalent', ru: 'двойственный, неопределённый', en: 'having mixed feelings', example: 'Mara felt ambivalent about moving: excited, but sad to leave her friends.' },
      { word: 'wry', ru: 'иронично-насмешливый', en: 'dryly funny, often about something annoying', example: 'With a wry smile, she said the bus was "right on time" for once.' },
      { word: 'disdain', ru: 'презрение', en: 'a feeling that something is not worth respect', example: 'The critic wrote about the film with open disdain.' },
      { word: 'earnest', ru: 'серьёзный, искренний', en: 'sincere and serious', example: 'He made an earnest promise to repay the loan.' },
      { word: 'nostalgic', ru: 'ностальгический', en: 'longing for the past', example: 'Old photographs always make my grandmother nostalgic.' },
      { word: 'sardonic', ru: 'язвительный, насмешливый', en: 'mocking in a bitter way', example: 'His sardonic smile showed that he did not believe a word.' },
      { word: 'reverent', ru: 'благоговейный', en: 'showing deep respect', example: 'Visitors spoke in reverent whispers inside the ancient temple.' },
      { word: 'jubilant', ru: 'ликующий', en: 'extremely happy because of a success', example: 'The jubilant fans ran onto the field after the final goal.' },
    ],
  },
  {
    id: 'v11', title: 'Слова: перемены и влияние', grade: '10–11 класс', stage: 3, words: [
      { word: 'catalyst', ru: 'катализатор, толчок', en: 'something that causes an important change', example: 'The invention of the printing press was a catalyst for the spread of ideas.' },
      { word: 'curtail', ru: 'сокращать, ограничивать', en: 'to cut short or reduce', example: 'The storm forced the school to curtail the field trip.' },
      { word: 'exacerbate', ru: 'усугублять', en: 'to make a problem worse', example: 'Skipping sleep will only exacerbate your stress before exams.' },
      { word: 'proliferate', ru: 'быстро распространяться', en: 'to increase quickly in number', example: 'Mobile apps began to proliferate after smartphones became cheap.' },
      { word: 'dwindle', ru: 'постепенно уменьшаться', en: 'to become smaller little by little', example: 'Their water supply began to dwindle on the third day of the hike.' },
      { word: 'transient', ru: 'мимолётный, временный', en: 'lasting only a short time', example: 'The rainbow was transient, gone before anyone found a camera.' },
      { word: 'unprecedented', ru: 'беспрецедентный', en: 'never having happened before', example: 'The city faced an unprecedented amount of snow that winter.' },
      { word: 'pervasive', ru: 'повсеместный', en: 'spread through every part', example: 'The smell of fresh bread was pervasive in the small bakery.' },
    ],
  },
  {
    id: 'v12', title: 'Слова: точность и стиль', grade: '11 класс и выше', stage: 3, words: [
      { word: 'lucid', ru: 'ясный, понятный', en: 'very clear and easy to understand', example: 'The textbook gives a lucid explanation of photosynthesis.' },
      { word: 'succinct', ru: 'краткий и ясный', en: 'clearly expressed in few words', example: 'Her succinct summary fit on a single index card.' },
      { word: 'verbose', ru: 'многословный', en: 'using more words than needed', example: 'The verbose report could have been half as long.' },
      { word: 'arbitrary', ru: 'произвольный', en: 'chosen without a reason or rule', example: 'The deadline seemed arbitrary, so the students asked why it was set.' },
      { word: 'intricate', ru: 'сложный, замысловатый', en: 'having many small connected parts', example: 'The carpet had an intricate pattern of stars and flowers.' },
      { word: 'rudimentary', ru: 'элементарный, начальный', en: 'basic and not fully developed', example: 'He had only a rudimentary knowledge of chemistry.' },
      { word: 'terse', ru: 'сжатый, отрывистый', en: 'using very few words, sometimes in an unfriendly way', example: 'His terse reply, "Fine," showed that he was still upset.' },
      { word: 'nuanced', ru: 'с тонкими оттенками, детальный', en: 'showing small but important differences', example: 'The article offered a nuanced view of the debate.' },
    ],
  },
]

const others = (words: Word[], i: number) => [1, 2, 3].map(k => words[(i + k) % words.length])

function meaningQuestion(set: WordSet, i: number, id: string): Question {
  const w = set.words[i]
  return {
    id,
    question: `What does "${w.word}" mean?`,
    choices: [w.ru, ...others(set.words, i).map(o => o.ru)],
    answer: 0,
    explanation: `${w.word} — ${w.ru} (${w.en}). Пример: ${w.example}`,
    steps: [`Вспомни карточку слова «${w.word}»`, `Английское определение: ${w.en}`, `Значит, перевод: ${w.ru}`],
  }
}

function blankQuestion(set: WordSet, i: number, id: string): Question {
  const w = set.words[i]
  const sentence = w.example.replace(new RegExp(`\\b${w.word}\\b`, 'i'), '______')
  return {
    id,
    lead: 'Which choice completes the sentence with the most logical word?',
    question: sentence,
    choices: [w.word, ...others(set.words, i).map(o => o.word)],
    answer: 0,
    explanation: `${w.word} — ${w.ru}. ${w.example}`,
    steps: ['Прочитай предложение целиком и найди подсказку по смыслу', `По смыслу нужно слово со значением «${w.ru}»`, `Это ${w.word}`],
  }
}

function toUnit(set: WordSet): Unit {
  const cards: Card[] = set.words.map(w => ({ title: w.word, text: `${w.ru}. ${w.en}.`, example: w.example }))
  return {
    id: set.id,
    title: set.title,
    grade: set.grade,
    stage: set.stage,
    cards,
    practice: [
      meaningQuestion(set, 0, `${set.id}-p1`),
      meaningQuestion(set, 1, `${set.id}-p2`),
      meaningQuestion(set, 2, `${set.id}-p3`),
      blankQuestion(set, 3, `${set.id}-p4`),
      blankQuestion(set, 4, `${set.id}-p5`),
      blankQuestion(set, 5, `${set.id}-p6`),
    ],
    test: [meaningQuestion(set, 6, `${set.id}-t1`), blankQuestion(set, 7, `${set.id}-t2`)],
  }
}

export const vocabUnits: Unit[] = SETS.map(toUnit)

export interface DeckWord extends Word {
  /** id набора (юнита) слов */
  set: string
  stage: number
}

/** Все слова для словаря (Vocabulary 2.0): с интервальным повторением. */
export const WORDS: DeckWord[] = SETS.flatMap(s => s.words.map(w => ({ ...w, set: s.id, stage: s.stage })))
