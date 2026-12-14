import type { Unit } from '../lib/types'

// Все задания оригинальные: по стилю и сложности похожи на SAT, но написаны с нуля.
// Не копируйте официальные вопросы SAT или вопросы с других сайтов.
// answer — индекс правильного варианта в choices (варианты перемешиваются при показе).
// steps — пошаговое решение, показывается после любого ответа.
export const readingWritingUnits: Unit[] = [
  {
    "id": "r1",
    "title": "Слова в контексте",
    "grade": "с 5 класса",
    "cards": [
      {
        "title": "Какое слово подходит?",
        "text": "Частый вопрос SAT: «Which choice completes the text with the most logical and precise word?» Ответ подсказывают соседние слова."
      },
      {
        "title": "Приём: своё слово",
        "text": "Закрой варианты. Придумай своё слово по смыслу, потом выбери самый близкий вариант.",
        "example": "The bridge was so ___ that it was closed after cracks appeared.\nТвоё слово: «слабый» → fragile"
      },
      {
        "title": "Слова-сигналы",
        "text": "but, although, however — смысл поворачивает. because, so, and — смысл продолжается."
      }
    ],
    "practice": [
      {
        "id": "r1-p1",
        "question": "The old bridge was so ______ that engineers closed it after finding deep cracks in its supports.",
        "choices": [
          "fragile",
          "elegant",
          "crowded",
          "famous"
        ],
        "answer": 0,
        "explanation": "Трещины и закрытие говорят о том, что мост хрупкий (fragile).",
        "steps": [
          "Найди подсказку в тексте: deep cracks, closed",
          "Придумай своё слово: «слабый, ненадёжный»",
          "Ближе всего fragile (хрупкий)"
        ]
      },
      {
        "id": "r1-p2",
        "question": "Mira is usually talkative, but at the meeting she remained ______, saying almost nothing.",
        "choices": [
          "silent",
          "cheerful",
          "curious",
          "angry"
        ],
        "answer": 0,
        "explanation": "but поворачивает смысл: обычно болтливая, но молчала. Подсказка — saying almost nothing.",
        "steps": [
          "Слово-сигнал but: смысл противоположен talkative",
          "Подсказка: saying almost nothing",
          "Значит silent (молчаливая)"
        ]
      },
      {
        "id": "r1-p3",
        "question": "The scientist's claim was ______: she supported every step with careful measurements.",
        "choices": [
          "well-founded",
          "doubtful",
          "careless",
          "sudden"
        ],
        "answer": 0,
        "explanation": "Двоеточие объясняет: каждое утверждение подкреплено измерениями, значит claim обоснован.",
        "steps": [
          "После двоеточия идёт объяснение: каждый шаг подтверждён измерениями",
          "Своё слово: «обоснованный»",
          "well-founded = обоснованный"
        ]
      },
      {
        "id": "r1-p4",
        "question": "Because the desert receives little rain, its plants have adapted to ______ water by storing it in thick leaves.",
        "choices": [
          "conserve",
          "waste",
          "ignore",
          "freeze"
        ],
        "answer": 0,
        "explanation": "Хранить воду в листьях — значит беречь её (conserve).",
        "steps": [
          "Because: мало дождя, поэтому растения приспособились",
          "by storing it — они запасают воду",
          "conserve = беречь, сохранять"
        ]
      }
    ],
    "test": [
      {
        "id": "r1-t1",
        "question": "The new phone's battery is remarkably ______: it can last three full days on a single charge.",
        "choices": [
          "long-lasting",
          "weak",
          "heavy",
          "colorful"
        ],
        "answer": 0,
        "explanation": "Три дня без зарядки — значит батарея долго держит.",
        "steps": [
          "Подсказка после двоеточия: три дня на одном заряде",
          "Своё слово: «долго работающая»",
          "long-lasting"
        ]
      },
      {
        "id": "r1-t2",
        "question": "Although the team was ______ at first, it grew more confident after its early wins.",
        "choices": [
          "hesitant",
          "bold",
          "famous",
          "careless"
        ],
        "answer": 0,
        "explanation": "Although + grew more confident: сначала команда была неуверенной (hesitant).",
        "steps": [
          "Although = хотя: смысл противоположен grew more confident",
          "Значит, сначала команда была неуверенной",
          "hesitant = нерешительный"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "r2",
    "title": "Главная мысль текста",
    "grade": "6–8 класс",
    "cards": [
      {
        "title": "Что такое главная мысль",
        "text": "Это то, что объединяет весь текст, а не одна деталь из него."
      },
      {
        "title": "Ловушки",
        "text": "Неверные ответы обычно слишком узкие (одна деталь), слишком широкие или говорят то, чего в тексте нет."
      },
      {
        "title": "Вопрос себе",
        "text": "Что автор хочет, чтобы я запомнил? Скажи это одним предложением своими словами, потом ищи похожий вариант."
      }
    ],
    "practice": [
      {
        "id": "r2-p1",
        "passage": "Honeybees share the location of flowers through a movement called the waggle dance. The angle of the dance shows the direction relative to the sun, and its length shows the distance. Other bees watch the dance and then fly straight to the food.",
        "question": "Which choice best states the main idea of the text?",
        "choices": [
          "Bees use a dance to tell others where food is.",
          "Bees prefer flowers that grow near the sun.",
          "Bees cannot find food without the sun.",
          "Some bees dance longer than others."
        ],
        "answer": 0,
        "explanation": "Весь текст о том, как танец передаёт место еды. Остальные варианты — детали или то, чего в тексте нет.",
        "steps": [
          "Перескажи каждое предложение: танец → направление и расстояние → пчёлы летят к еде",
          "Что их объединяет: танец сообщает, где еда",
          "Остальные варианты — детали или то, чего нет в тексте"
        ]
      },
      {
        "id": "r2-p2",
        "passage": "Many cities are replacing gray rooftops with gardens. These green roofs absorb rainwater, cool buildings in summer, and give birds and insects new places to live.",
        "question": "Which choice best states the main idea of the text?",
        "choices": [
          "Green roofs offer several benefits to cities.",
          "Birds prefer living on rooftops.",
          "Rooftop gardens are expensive to build.",
          "Rain damages most city buildings."
        ],
        "answer": 0,
        "explanation": "Текст перечисляет несколько плюсов зелёных крыш. О цене в тексте ничего нет.",
        "steps": [
          "Второе предложение перечисляет три пользы зелёных крыш",
          "Общее: у зелёных крыш много плюсов для города",
          "Про цену и про вред дождя в тексте ничего нет"
        ]
      },
      {
        "id": "r2-p3",
        "passage": "When the town library added evening hours, it expected only a few visitors. Instead, students filled the tables every night, and the library soon hired two more staff members to keep up.",
        "question": "Which choice best describes the main idea of the text?",
        "choices": [
          "The library's new hours were more popular than expected.",
          "Students dislike studying at home.",
          "The library closed because of low attendance.",
          "Staff members prefer working at night."
        ],
        "answer": 0,
        "explanation": "Ключ — expected only a few… Instead: новые часы оказались популярнее, чем думали.",
        "steps": [
          "Сигнал: expected only a few … Instead",
          "Ожидали мало людей, а пришло так много, что наняли ещё сотрудников",
          "Главное: новые часы оказались популярнее, чем ожидали"
        ]
      },
      {
        "id": "r2-p4",
        "passage": "The chef in the story rarely writes down her recipes. She says that cooking from memory lets her change each dish to match the freshest ingredients of the day.",
        "question": "Which choice best states the main idea of the text?",
        "choices": [
          "The chef cooks from memory so she can adapt to fresh ingredients.",
          "The chef has forgotten most of her recipes.",
          "The chef only cooks with vegetables from her garden.",
          "The chef is writing a cookbook."
        ],
        "answer": 0,
        "explanation": "Текст объясняет, почему она не записывает рецепты: чтобы подстраиваться под свежие продукты.",
        "steps": [
          "Факт: повар не записывает рецепты",
          "Причина: так она подстраивается под свежие продукты",
          "Главная мысль объединяет факт и причину"
        ]
      }
    ],
    "test": [
      {
        "id": "r2-t1",
        "passage": "Octopuses can change both the color and the texture of their skin in a fraction of a second. This helps them hide from predators and sneak up on prey.",
        "question": "Which choice best states the main idea of the text?",
        "choices": [
          "Octopuses quickly change how they look in order to survive.",
          "Octopuses are the only animals that change color.",
          "Predators cannot see bright colors.",
          "Octopuses hunt only at night."
        ],
        "answer": 0,
        "explanation": "Текст о быстрой смене вида и зачем она нужна. «Only» и «night» в тексте нет.",
        "steps": [
          "Что умеют осьминоги: быстро менять цвет и текстуру кожи",
          "Зачем: прятаться и охотиться",
          "Варианты с only и at night — то, чего в тексте нет"
        ]
      },
      {
        "id": "r2-t2",
        "passage": "For years, the river near the town was too polluted for fish. After local factories installed new filters, the water slowly cleared, and by last spring people were catching trout there again.",
        "question": "Which choice best states the main idea of the text?",
        "choices": [
          "Cleaner factory practices helped the river recover.",
          "Fishing caused the pollution.",
          "Trout are hard to catch in spring.",
          "The town has many factories."
        ],
        "answer": 0,
        "explanation": "Причина и результат: фильтры → река очистилась → рыба вернулась.",
        "steps": [
          "Было: река грязная. Что изменилось: фильтры на заводах",
          "Стало: вода чистая, рыба вернулась",
          "Главное: чистое производство помогло реке"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "r3",
    "title": "Границы предложений",
    "grade": "7–9 класс",
    "cards": [
      {
        "title": "Запятая не склеивает предложения",
        "text": "Два полных предложения нельзя соединить одной запятой. Это ошибка (comma splice), и SAT её очень любит.",
        "example": "Неверно: The rain stopped, we went outside."
      },
      {
        "title": "Как правильно",
        "text": "Точка, точка с запятой или запятая + союз (and, but, so).",
        "example": "The rain stopped. We went outside.\nThe rain stopped; we went outside.\nThe rain stopped, so we went outside."
      },
      {
        "title": "Двоеточие",
        "text": "Ставится после полного предложения, когда дальше идёт пояснение или список.",
        "example": "She packed three things: a map, water, and a jacket."
      }
    ],
    "practice": [
      {
        "id": "r3-p1",
        "lead": "Which choice completes the text so that it follows the conventions of Standard English?",
        "question": "The museum opened in ______ now welcomes over a million visitors each year.",
        "choices": [
          "1998; it",
          "1998, it",
          "1998 it",
          "1998, it,"
        ],
        "answer": 0,
        "explanation": "Это два полных предложения. Между ними нужна точка с запятой (или точка).",
        "steps": [
          "Проверь первую часть: The museum opened in 1998 — полное предложение",
          "Вторая часть: it now welcomes… — тоже полное",
          "Два полных предложения без союза: нужна точка с запятой"
        ]
      },
      {
        "id": "r3-p2",
        "lead": "Which choice completes the text so that it follows the conventions of Standard English?",
        "question": "Sam forgot his ______ got soaked on the way home.",
        "choices": [
          "umbrella, so he",
          "umbrella so, he",
          "umbrella, so, he",
          "umbrella he"
        ],
        "answer": 0,
        "explanation": "Запятая + союз so соединяют два предложения. Запятые после so не нужно.",
        "steps": [
          "Sam forgot his umbrella — полное предложение",
          "he got soaked — тоже полное",
          "Соединяем запятой и союзом: umbrella, so he"
        ]
      },
      {
        "id": "r3-p3",
        "lead": "Which choice completes the text so that it follows the conventions of Standard English?",
        "question": "The recipe needs three ______ flour, eggs, and milk.",
        "choices": [
          "things:",
          "things;",
          "things, and",
          "things"
        ],
        "answer": 0,
        "explanation": "Полное предложение, потом список — значит двоеточие.",
        "steps": [
          "The recipe needs three things — полное предложение",
          "Дальше идёт список",
          "Перед списком после полного предложения ставим двоеточие"
        ]
      },
      {
        "id": "r3-p4",
        "lead": "Which choice completes the text so that it follows the conventions of Standard English?",
        "question": "The hikers reached the summit at ______ view was spectacular.",
        "choices": [
          "noon. The",
          "noon, the",
          "noon the",
          "noon, and, the"
        ],
        "answer": 0,
        "explanation": "Два полных предложения: разделяем точкой.",
        "steps": [
          "The hikers reached the summit at noon — полное предложение",
          "the view was spectacular — тоже полное",
          "Союза нет, значит нужна точка: noon. The"
        ]
      }
    ],
    "test": [
      {
        "id": "r3-t1",
        "lead": "Which choice completes the text so that it follows the conventions of Standard English?",
        "question": "Jupiter is the largest planet in our solar ______ is more than eleven times wider than Earth.",
        "choices": [
          "system; it",
          "system, it",
          "system it",
          "system, it,"
        ],
        "answer": 0,
        "explanation": "Два полных предложения: нужна точка с запятой.",
        "steps": [
          "Обе части — полные предложения",
          "Союза между ними нет — ставим точку с запятой"
        ]
      },
      {
        "id": "r3-t2",
        "lead": "Which choice completes the text so that it follows the conventions of Standard English?",
        "question": "The festival offers two kinds of ______ single-day passes and weekend passes.",
        "choices": [
          "tickets:",
          "tickets;",
          "tickets, and",
          "tickets."
        ],
        "answer": 0,
        "explanation": "После полного предложения идёт пояснение-список: двоеточие.",
        "steps": [
          "Перед пропуском стоит полное предложение",
          "Дальше пояснение: какие два вида билетов",
          "Нужно двоеточие"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "r4",
    "title": "Слова-связки (transitions)",
    "grade": "8–10 класс",
    "cards": [
      {
        "title": "Зачем связки",
        "text": "Они показывают, как связаны две мысли.",
        "example": "Добавление: also, moreover, in addition\nКонтраст: however, nevertheless, by contrast"
      },
      {
        "title": "Ещё связи",
        "text": "Запомни группы, а не отдельные слова.",
        "example": "Причина → следствие: therefore, as a result\nПример: for example, for instance\nПорядок: then, finally"
      },
      {
        "title": "Приём",
        "text": "Сначала реши, как связаны два предложения (продолжение, контраст, следствие, пример), и только потом смотри на варианты."
      }
    ],
    "practice": [
      {
        "id": "r4-p1",
        "question": "Kenji practiced the piano every day for a year. ______ he played flawlessly at the spring concert.",
        "choices": [
          "As a result,",
          "However,",
          "For example,",
          "In contrast,"
        ],
        "answer": 0,
        "explanation": "Практика → отличное выступление: это следствие.",
        "steps": [
          "Связь: занимался целый год → сыграл безупречно",
          "Это причина и следствие",
          "As a result"
        ]
      },
      {
        "id": "r4-p2",
        "question": "Most snakes lay eggs. ______ some species, such as boa constrictors, give birth to live young.",
        "choices": [
          "However,",
          "Therefore,",
          "Similarly,",
          "For instance,"
        ],
        "answer": 0,
        "explanation": "Большинство откладывает яйца, а некоторые нет — контраст.",
        "steps": [
          "Большинство змей откладывает яйца, а некоторые рожают",
          "Это противопоставление",
          "However"
        ]
      },
      {
        "id": "r4-p3",
        "question": "Recycling saves energy. ______ making a can from recycled aluminum uses far less energy than making one from raw ore.",
        "choices": [
          "For example,",
          "However,",
          "Instead,",
          "Finally,"
        ],
        "answer": 0,
        "explanation": "Второе предложение — пример к первому.",
        "steps": [
          "Первое: переработка экономит энергию",
          "Второе: конкретный случай с алюминием",
          "Это пример: For example"
        ]
      },
      {
        "id": "r4-p4",
        "question": "The trail was steep and rocky. ______ it was crowded with hikers, so progress was slow.",
        "choices": [
          "Moreover,",
          "Nevertheless,",
          "In contrast,",
          "For example,"
        ],
        "answer": 0,
        "explanation": "Ещё одна трудность добавляется к первой — добавление.",
        "steps": [
          "Первое: тропа крутая. Второе: на ней ещё и людно",
          "Добавляем ещё один минус",
          "Moreover = более того"
        ]
      }
    ],
    "test": [
      {
        "id": "r4-t1",
        "question": "The first version of the app crashed often. ______ the developers rewrote much of the code.",
        "choices": [
          "Consequently,",
          "For example,",
          "Similarly,",
          "Nevertheless,"
        ],
        "answer": 0,
        "explanation": "Приложение падало → переписали код: следствие.",
        "steps": [
          "Приложение падало → код переписали",
          "Это следствие",
          "Consequently = поэтому"
        ]
      },
      {
        "id": "r4-t2",
        "question": "Some critics praised the novel's characters. ______ others found the plot too slow.",
        "choices": [
          "By contrast,",
          "As a result,",
          "For instance,",
          "Therefore,"
        ],
        "answer": 0,
        "explanation": "Одни хвалили, другие критиковали — контраст.",
        "steps": [
          "Одни хвалили, другие ругали",
          "Это контраст",
          "By contrast"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "r5",
    "title": "Доказательства и аргументы",
    "grade": "9–10 класс",
    "cards": [
      {
        "title": "Найди утверждение",
        "text": "Вопрос звучит так: «Which finding, if true, would most directly support the claim?» Сначала найди точное утверждение (claim) в тексте."
      },
      {
        "title": "Прямое подтверждение",
        "text": "Правильный ответ подтверждает именно это утверждение, а не тему в целом.",
        "example": "Claim: дети лучше запоминают слова в игре\nПодходит: дети, учившие слова в игре, вспомнили больше"
      },
      {
        "title": "Ловушки",
        "text": "Вариант на ту же тему, но не про утверждение. Вариант, который противоречит. Слишком общий вариант. Если просят weaken — ищи то, что опровергает."
      }
    ],
    "practice": [
      {
        "id": "r5-p1",
        "passage": "A student claims that reading on paper helps people remember details better than reading on a screen.",
        "question": "Which finding, if true, would most directly support the claim?",
        "choices": [
          "Participants who read a story on paper recalled more details than participants who read it on a tablet.",
          "Most participants said they prefer reading on tablets.",
          "Tablets are lighter than most printed books.",
          "Participants read faster on paper than on a screen."
        ],
        "answer": 0,
        "explanation": "Утверждение про запоминание деталей, а о деталях говорит только вариант про «recalled more details».",
        "steps": [
          "Claim: на бумаге детали запоминаются лучше, чем на экране",
          "Нужен результат именно про запоминание деталей",
          "«recalled more details» на бумаге — прямое подтверждение"
        ]
      },
      {
        "id": "r5-p2",
        "passage": "Researchers hypothesize that city birds sing at a higher pitch than forest birds of the same species because higher notes are easier to hear over traffic noise.",
        "question": "Which finding, if true, would most strongly support the researchers' hypothesis?",
        "choices": [
          "In the same city, birds near busy roads sang at a higher pitch than birds in quiet parks.",
          "Forest birds sing more often in the morning than in the evening.",
          "City birds are usually larger than forest birds.",
          "Some forest birds have learned to imitate car alarms."
        ],
        "answer": 0,
        "explanation": "Гипотеза связывает высокий тон с шумом. Сравнение шумных и тихих мест это показывает.",
        "steps": [
          "Гипотеза: птицы поют выше из-за шума транспорта",
          "Лучшее доказательство: где шумнее, там тон выше",
          "Дороги и тихие парки в одном городе — именно такое сравнение"
        ]
      },
      {
        "id": "r5-p3",
        "passage": "A historian argues that the town's first library was popular mainly with young people.",
        "question": "Which quotation from a town record would best support the historian's argument?",
        "choices": [
          "\"Most of the library's members were under the age of twenty.\"",
          "\"The library building was made of red brick.\"",
          "\"The library was open six days a week.\"",
          "\"Older residents donated many of the books.\""
        ],
        "answer": 0,
        "explanation": "Аргумент про возраст посетителей, а возраст есть только в первой цитате.",
        "steps": [
          "Аргумент: библиотека была популярна в основном у молодёжи",
          "Нужна цитата про возраст посетителей",
          "«Most members were under twenty» — прямое подтверждение"
        ]
      },
      {
        "id": "r5-p4",
        "passage": "A team of researchers claims that a new fertilizer increases tomato harvests.",
        "question": "Which finding, if true, would most directly weaken the team's claim?",
        "choices": [
          "Plants given the fertilizer produced about the same number of tomatoes as plants given none.",
          "The fertilizer is more expensive than other brands.",
          "Tomatoes grow best in warm weather.",
          "Farmers liked the fertilizer's packaging."
        ],
        "answer": 0,
        "explanation": "Если урожай с удобрением и без одинаковый, утверждение не подтверждается.",
        "steps": [
          "Claim: удобрение увеличивает урожай",
          "Ослабить — значит показать, что урожай не вырос",
          "Одинаковый урожай с удобрением и без прямо опровергает claim"
        ]
      }
    ],
    "test": [
      {
        "id": "r5-t1",
        "passage": "A scientist claims that sleeping after studying improves memory.",
        "question": "Which finding, if true, would most directly support the claim?",
        "choices": [
          "Students who slept after studying a word list recalled more words the next day than students who stayed awake.",
          "Students who studied in the morning felt more alert.",
          "Most students sleep about seven hours a night.",
          "Students who drank coffee studied for longer."
        ],
        "answer": 0,
        "explanation": "Сравнение сна и бодрствования после учёбы с проверкой памяти — прямо про claim.",
        "steps": [
          "Claim: сон после учёбы улучшает память",
          "Нужно сравнение: спали после учёбы и не спали, и проверка памяти",
          "Вариант «slept after studying… recalled more words» — ровно такой эксперимент"
        ]
      },
      {
        "id": "r5-t2",
        "passage": "An economist argues that a city's new bus line has reduced car traffic downtown.",
        "question": "Which finding, if true, would most strongly support the economist's argument?",
        "choices": [
          "Since the bus line opened, the number of cars entering downtown each day has fallen by 15%.",
          "The new buses are painted bright green.",
          "Bus drivers in the city earn more than taxi drivers.",
          "Downtown has many popular restaurants."
        ],
        "answer": 0,
        "explanation": "Аргумент о снижении числа машин в центре, и это показывает вариант про падение на 15%.",
        "steps": [
          "Аргумент: новый автобус уменьшил поток машин в центре",
          "Нужны данные о машинах до и после открытия линии",
          "Снижение на 15% после открытия — подтверждение"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "r6",
    "title": "Выводы из заметок",
    "grade": "10–11 класс",
    "cards": [
      {
        "title": "Что это за задание",
        "text": "Тебе дают заметки ученика и цель: «The student wants to emphasize / contrast / introduce…». Нужно выбрать предложение, которое выполняет именно эту цель."
      },
      {
        "title": "Приём",
        "text": "Сначала прочитай цель (последнюю строку). Потом ищи вариант, который ей отвечает. Заметки нужны только для проверки фактов."
      },
      {
        "title": "Ловушки",
        "text": "Все варианты обычно правдивы по заметкам. Неверные просто не выполняют цель.",
        "example": "Цель: сходство → whereas, but (различие) не подходят"
      }
    ],
    "practice": [
      {
        "id": "r6-p1",
        "passage": "While researching a topic, a student has taken the following notes:\n• The Great Wall of China is more than 21,000 km long.\n• It was built over many centuries.\n• Its best-known sections were built during the Ming dynasty (1368–1644).\n\nThe student wants to emphasize the length of the wall.",
        "question": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "The Great Wall of China stretches more than 21,000 km.",
          "The Great Wall of China was built over many centuries.",
          "The best-known sections of the wall date from the Ming dynasty.",
          "The Ming dynasty ruled China from 1368 to 1644."
        ],
        "answer": 0,
        "explanation": "Цель — длина стены, а о длине говорит только вариант «stretches more than 21,000 km».",
        "steps": [
          "Цель: подчеркнуть длину стены",
          "Ищем вариант с длиной",
          "21,000 km — про длину; остальные про время постройки"
        ]
      },
      {
        "id": "r6-p2",
        "passage": "While researching a topic, a student has taken the following notes:\n• Mercury is the closest planet to the Sun.\n• Neptune is the farthest planet from the Sun.\n• A year on Mercury lasts 88 Earth days.\n• A year on Neptune lasts about 165 Earth years.\n\nThe student wants to contrast the length of a year on the two planets.",
        "question": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "A year on Mercury lasts only 88 Earth days, while a year on Neptune lasts about 165 Earth years.",
          "Mercury is the closest planet to the Sun, and Neptune is the farthest.",
          "A year on Neptune lasts about 165 Earth years.",
          "Mercury and Neptune are both planets in our solar system."
        ],
        "answer": 0,
        "explanation": "Сравнить длину года можно только назвав её у обеих планет.",
        "steps": [
          "Цель: сравнить (contrast) длину года",
          "Нужны обе планеты и длина года у каждой",
          "Только вариант с while даёт оба числа и противопоставляет их"
        ]
      },
      {
        "id": "r6-p3",
        "passage": "While researching a topic, a student has taken the following notes:\n• Maria Sibylla Merian was a German naturalist and artist.\n• In 1699, she traveled to Suriname to study insects.\n• Her book about the insects of Suriname was published in 1705.\n\nThe student wants to introduce Merian to an audience unfamiliar with her.",
        "question": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "Maria Sibylla Merian, a German naturalist and artist, traveled to Suriname in 1699 to study insects.",
          "In 1705, a book about the insects of Suriname was published.",
          "Merian traveled to Suriname in 1699.",
          "Suriname is home to many kinds of insects."
        ],
        "answer": 0,
        "explanation": "Чтобы представить человека, нужно сказать, кто он и чем известен.",
        "steps": [
          "Цель: представить Мериан тем, кто её не знает",
          "Нужно: кто она (немецкая натуралистка и художница) и чем занималась",
          "Это делает вариант «a German naturalist and artist, traveled to Suriname…»; остальные — отдельные факты"
        ]
      },
      {
        "id": "r6-p4",
        "passage": "While researching a topic, a student has taken the following notes:\n• Solar panels turn sunlight into electricity.\n• Wind turbines turn moving air into electricity.\n• Both produce no air pollution while running.\n\nThe student wants to emphasize a similarity between the two technologies.",
        "question": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "Both solar panels and wind turbines produce no air pollution while running.",
          "Solar panels use sunlight, whereas wind turbines use moving air.",
          "Wind turbines turn moving air into electricity.",
          "Solar panels are one way to make electricity."
        ],
        "answer": 0,
        "explanation": "Сходство — общее у двух технологий; whereas показывает различие.",
        "steps": [
          "Цель: сходство (similarity)",
          "Вариант с whereas показывает различие — не подходит",
          "Общее у них — нет загрязнения воздуха: вариант «Both… produce no air pollution»"
        ]
      }
    ],
    "test": [
      {
        "id": "r6-t1",
        "passage": "While researching a topic, a student has taken the following notes:\n• The cheetah can run up to 110 km/h.\n• It can keep this speed for only about 30 seconds.\n• Cheetahs hunt mostly during the day.\n\nThe student wants to explain a limitation of the cheetah's speed.",
        "question": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "Although the cheetah can reach 110 km/h, it can keep that speed for only about 30 seconds.",
          "The cheetah can run up to 110 km/h.",
          "Cheetahs hunt mostly during the day.",
          "The cheetah is a fast animal that hunts."
        ],
        "answer": 0,
        "explanation": "Ограничение скорости — то, что она держится лишь 30 секунд.",
        "steps": [
          "Цель: объяснить ограничение (limitation) скорости",
          "Ограничение в заметках: скорость держится только около 30 секунд",
          "Вариант с Although называет и скорость, и ограничение"
        ]
      },
      {
        "id": "r6-t2",
        "passage": "While researching a topic, a student has taken the following notes:\n• The Amazon River carries more water than any other river.\n• The Nile is often considered the longest river.\n• The Amazon flows through Brazil, Peru, and Colombia.\n\nThe student wants to identify what makes the Amazon remarkable.",
        "question": "Which choice most effectively uses relevant information from the notes to accomplish this goal?",
        "choices": [
          "The Amazon River carries more water than any other river in the world.",
          "The Nile is often considered the longest river in the world.",
          "The Amazon flows through Brazil, Peru, and Colombia.",
          "Many rivers flow through South America."
        ],
        "answer": 0,
        "explanation": "Особенность Амазонки — больше всех воды. Остальное либо про Нил, либо не выделяет реку.",
        "steps": [
          "Цель: показать, чем Амазонка необычна",
          "Необычное в заметках: больше воды, чем у любой реки",
          "Вариант про Нил — о другой реке; страны не делают её особенной"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "r7",
    "title": "Согласование подлежащего и сказуемого",
    "grade": "8–10 класс",
    "stage": 2,
    "cards": [
      {
        "title": "Найди подлежащее",
        "text": "Сказуемое согласуется с подлежащим, а не с ближайшим к нему словом.",
        "example": "The box of old letters is on the shelf.\n(подлежащее box → is)"
      },
      {
        "title": "Ловушка: вставки",
        "text": "Фразы с of, with, along with, as well as не меняют число подлежащего.",
        "example": "The coach, along with the players, was ready."
      },
      {
        "title": "Местоимения",
        "text": "each, every, everyone, either, neither — единственное число.",
        "example": "Each of the students has a book."
      }
    ],
    "practice": [
      {
        "id": "r7-p1",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "The collection of rare stamps ______ displayed in the school library.",
        "choices": [
          "is",
          "are",
          "were",
          "have been"
        ],
        "answer": 0,
        "explanation": "Подлежащее — collection (одно), of rare stamps — вставка.",
        "steps": [
          "Найди подлежащее: collection",
          "of rare stamps — вставка, её не учитываем",
          "collection — единственное число → is"
        ]
      },
      {
        "id": "r7-p2",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "The scientists in the lab ______ testing a new vaccine.",
        "choices": [
          "are",
          "is",
          "was",
          "has been"
        ],
        "answer": 0,
        "explanation": "Подлежащее scientists — множественное число.",
        "steps": [
          "Подлежащее: scientists",
          "in the lab — вставка",
          "Множественное число → are"
        ]
      },
      {
        "id": "r7-p3",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "Each of the students ______ a calculator to the exam.",
        "choices": [
          "brings",
          "bring",
          "are bringing",
          "have brought"
        ],
        "answer": 0,
        "explanation": "Each — единственное число.",
        "steps": [
          "Подлежащее: each",
          "of the students — вставка",
          "Each — единственное число → brings"
        ]
      },
      {
        "id": "r7-p4",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "Last year, the museum's paintings, along with a single sculpture, ______ moved to the new wing.",
        "choices": [
          "were",
          "was",
          "is",
          "has been"
        ],
        "answer": 0,
        "explanation": "Подлежащее paintings — множественное, действие в прошлом (last year).",
        "steps": [
          "Подлежащее: paintings",
          "along with a single sculpture — вставка",
          "Множественное число и прошлое время → were"
        ]
      }
    ],
    "test": [
      {
        "id": "r7-t1",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "The list of ingredients ______ longer than the recipe itself.",
        "choices": [
          "is",
          "are",
          "were",
          "have been"
        ],
        "answer": 0,
        "explanation": "Подлежащее list — единственное число.",
        "steps": [
          "Подлежащее: list",
          "of ingredients — вставка",
          "list — единственное число → is"
        ]
      },
      {
        "id": "r7-t2",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "During the storm, neither of the two roads ______ open.",
        "choices": [
          "was",
          "were",
          "are",
          "have been"
        ],
        "answer": 0,
        "explanation": "Neither — единственное число, время прошедшее.",
        "steps": [
          "Подлежащее: neither",
          "Neither — единственное число",
          "Прошлое (during the storm) → was"
        ]
      }
    ]
  },
  {
    "id": "r8",
    "title": "Запятые и апострофы",
    "grade": "8–10 класс",
    "stage": 2,
    "cards": [
      {
        "title": "Апостроф принадлежности",
        "text": "the dog's bone — одной собаки, the dogs' bones — нескольких собак. its — «его», it's — «it is».",
        "example": "The team's coach (одна команда)\nBoth teams' coaches (две команды)"
      },
      {
        "title": "Вставки с двух сторон",
        "text": "Дополнительная информация выделяется запятыми с ДВУХ сторон.",
        "example": "My sister, a nurse, works at night."
      },
      {
        "title": "Без лишних запятых",
        "text": "Не ставь запятую между подлежащим и сказуемым.",
        "example": "Неверно: The tall girl, won the race.\nВерно: The tall girl won the race."
      }
    ],
    "practice": [
      {
        "id": "r8-p1",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "The ______ tail wagged happily when its owner came home.",
        "choices": [
          "dog's",
          "dogs",
          "dogs's",
          "dog"
        ],
        "answer": 0,
        "explanation": "Хвост одной собаки (its owner) — dog's.",
        "steps": [
          "Хвост принадлежит собаке — нужен апостроф",
          "Собака одна (its owner)",
          "dog's"
        ]
      },
      {
        "id": "r8-p2",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "Last year, the company changed ______ logo.",
        "choices": [
          "its",
          "it's",
          "its'",
          "their's"
        ],
        "answer": 0,
        "explanation": "its — «его» (принадлежность). it's = it is.",
        "steps": [
          "Нужно слово со значением «его (логотип)»",
          "it's = it is — не подходит",
          "its"
        ]
      },
      {
        "id": "r8-p3",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "______ will speak at the science fair on Friday.",
        "choices": [
          "Dr. Okafor, a marine biologist,",
          "Dr. Okafor a marine biologist,",
          "Dr. Okafor, a marine biologist",
          "Dr. Okafor a marine biologist"
        ],
        "answer": 0,
        "explanation": "Вставка a marine biologist выделяется запятыми с двух сторон.",
        "steps": [
          "a marine biologist — дополнительная информация",
          "Её выделяют запятыми с двух сторон",
          "Dr. Okafor, a marine biologist,"
        ]
      },
      {
        "id": "r8-p4",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "The students in the back ______ asked many questions.",
        "choices": [
          "row",
          "row,",
          "row;",
          "row:"
        ],
        "answer": 0,
        "explanation": "Между подлежащим (students in the back row) и сказуемым (asked) знак не нужен.",
        "steps": [
          "Подлежащее: the students in the back row",
          "Сказуемое: asked",
          "Между ними знак не ставится"
        ]
      }
    ],
    "test": [
      {
        "id": "r8-t1",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "After the match, both ______ jerseys were washed.",
        "choices": [
          "teams'",
          "team's",
          "teams",
          "teams's"
        ],
        "answer": 0,
        "explanation": "Both teams — несколько команд, апостроф после s.",
        "steps": [
          "Both — команд несколько",
          "Принадлежность множественного числа: teams'",
          "teams'"
        ]
      },
      {
        "id": "r8-t2",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "______ grew up in a small mountain village.",
        "choices": [
          "The author, a former teacher,",
          "The author a former teacher,",
          "The author, a former teacher",
          "The author a former teacher"
        ],
        "answer": 0,
        "explanation": "a former teacher — вставка, нужны две запятые.",
        "steps": [
          "a former teacher — дополнительная информация",
          "Её выделяют запятыми с двух сторон",
          "The author, a former teacher,"
        ]
      }
    ]
  },
  {
    "id": "r9",
    "title": "Цель и структура текста",
    "grade": "9–10 класс",
    "stage": 2,
    "cards": [
      {
        "title": "Вопрос о цели",
        "text": "«What is the main purpose of the text?» — ищи, ЗАЧЕМ автор это написал, а не о чём каждое предложение."
      },
      {
        "title": "Частые роли",
        "text": "Ввести тему, привести пример, показать контраст, объяснить причину, сделать вывод, опровергнуть мнение."
      },
      {
        "title": "Приём",
        "text": "Перескажи текст тремя словами: «проблема → решение → результат» или «мнение → факт против». Потом ищи похожий вариант."
      }
    ],
    "practice": [
      {
        "id": "r9-p1",
        "passage": "Many people think that cacti need almost no water. In fact, most cacti grow best when they are watered deeply but rarely. Gardeners who water too little often see their plants stop growing.",
        "question": "Which choice best states the main purpose of the text?",
        "choices": [
          "To correct a common belief about caring for cacti",
          "To explain how cacti store water in their stems",
          "To compare cacti with other desert plants",
          "To describe where cacti grow in the wild"
        ],
        "answer": 0,
        "explanation": "Текст начинается с распространённого мнения и поправляет его (In fact…).",
        "steps": [
          "Первое предложение: «многие думают…» — распространённое мнение",
          "In fact — автор его поправляет",
          "Цель: исправить ошибочное мнение"
        ]
      },
      {
        "id": "r9-p2",
        "passage": "Engineers first tried to cool the new library with large fans, but the building stayed hot. They then added windows that open at night, letting cool air flow through. By the next summer, the indoor temperature had dropped by five degrees.",
        "question": "Which choice best describes the overall structure of the text?",
        "choices": [
          "It presents a problem, a failed solution, and then a successful one.",
          "It describes a building and then lists its features.",
          "It compares two libraries and their costs.",
          "It states a theory and then rejects it."
        ],
        "answer": 0,
        "explanation": "Жарко → вентиляторы не помогли → окна помогли.",
        "steps": [
          "Проблема: в здании жарко",
          "Первая попытка (вентиляторы) не сработала",
          "Вторая (окна) сработала: проблема → неудача → успех"
        ]
      },
      {
        "id": "r9-p3",
        "passage": "Sea otters are often called a keystone species. For example, they eat sea urchins, which would otherwise destroy the kelp forests that many fish depend on.",
        "question": "Which choice best describes the function of the second sentence in the overall structure of the text?",
        "choices": [
          "It gives an example that explains the claim in the first sentence.",
          "It introduces a claim that contradicts the first sentence.",
          "It describes a species unrelated to sea otters.",
          "It summarizes the results of an experiment."
        ],
        "answer": 0,
        "explanation": "For example — второе предложение поясняет первое примером.",
        "steps": [
          "Первое предложение: утверждение (выдры — ключевой вид)",
          "Второе начинается с For example",
          "Это пример, объясняющий утверждение"
        ]
      },
      {
        "id": "r9-p4",
        "passage": "Some critics called the young composer's first symphony too simple. Yet audiences loved its clear melodies, and within ten years it was performed in more than forty countries.",
        "question": "Which choice best states the main purpose of the text?",
        "choices": [
          "To show that a work criticized at first became widely popular",
          "To argue that simple music is always better",
          "To describe how symphonies are composed",
          "To list the countries where the symphony was played"
        ],
        "answer": 0,
        "explanation": "Сначала критика, потом успех (Yet…).",
        "steps": [
          "Сначала: критики назвали симфонию слишком простой",
          "Yet — поворот: публике понравилось, её играли в 40 странах",
          "Цель: показать, что раскритикованная работа стала популярной"
        ]
      }
    ],
    "test": [
      {
        "id": "r9-t1",
        "passage": "For decades, scientists believed the bird had disappeared from the region. Last spring, however, a hiker recorded its unusual song near a mountain lake, and researchers later confirmed that a small population survives there.",
        "question": "Which choice best describes the overall structure of the text?",
        "choices": [
          "It describes an old belief and then new evidence that challenges it.",
          "It explains how birds learn their songs.",
          "It lists the dangers facing mountain lakes.",
          "It compares two kinds of mountain birds."
        ],
        "answer": 0,
        "explanation": "Считали исчезнувшей → however → нашли.",
        "steps": [
          "Старое мнение: птица исчезла",
          "however — поворот: её услышали и подтвердили",
          "Структура: старое мнение → новые доказательства против"
        ]
      },
      {
        "id": "r9-t2",
        "passage": "Many small towns struggle to keep doctors. One town in Norway offered free housing to new doctors. Within three years, the town had filled every open position.",
        "question": "Which choice best states the main purpose of the text?",
        "choices": [
          "To describe one town's successful solution to a common problem",
          "To argue that doctors should live in cities",
          "To explain why housing in Norway is expensive",
          "To compare medical training in different countries"
        ],
        "answer": 0,
        "explanation": "Проблема (не хватает врачей) → решение одного города → успех.",
        "steps": [
          "Проблема: маленьким городам не хватает врачей",
          "Решение: бесплатное жильё в одном городе",
          "Результат: все места заняты — успешное решение"
        ]
      }
    ]
  },
  {
    "id": "r10",
    "title": "Два текста",
    "grade": "10–11 класс",
    "stage": 2,
    "cards": [
      {
        "title": "Вопрос с двумя текстами",
        "text": "«Based on the texts, how would the author of Text 2 most likely respond to Text 1?» Сначала найди главную мысль каждого текста."
      },
      {
        "title": "Согласие или спор",
        "text": "Ищи сигналы: however, but, overlooks — спор; similarly, also, confirms — согласие."
      },
      {
        "title": "Приём",
        "text": "Скажи одной фразой: «Текст 1 говорит X, Текст 2 говорит Y». Ответ — как Y относится к X."
      }
    ],
    "practice": [
      {
        "id": "r10-p1",
        "passage": "Text 1\nSome researchers argue that homework in primary school has little effect on learning.\n\nText 2\nA new study found that short, daily homework helped young students remember math facts better, while long assignments did not.",
        "question": "Based on the texts, how would the author of Text 2 most likely respond to Text 1?",
        "choices": [
          "By noting that the length of homework may matter more than whether there is homework",
          "By agreeing that homework never helps young students",
          "By arguing that primary students should have no homework",
          "By claiming that math facts are not important"
        ],
        "answer": 0,
        "explanation": "Текст 2: короткие задания помогают, длинные — нет. Значит, важна длина.",
        "steps": [
          "Текст 1: домашка в младших классах почти не помогает",
          "Текст 2: короткая помогает, длинная — нет",
          "Ответ: дело не в самой домашке, а в её длине"
        ]
      },
      {
        "id": "r10-p2",
        "passage": "Text 1\nSome drivers say that the city's new bike lanes have made traffic worse.\n\nText 2\nTraffic data show that average travel times downtown have not changed since the bike lanes opened, while the number of cyclists has doubled.",
        "question": "Based on the texts, how would the author of Text 2 most likely respond to Text 1?",
        "choices": [
          "By pointing out that measured travel times did not get longer",
          "By agreeing that traffic became much worse",
          "By claiming that cyclists dislike the bike lanes",
          "By arguing that the city should remove the bike lanes"
        ],
        "answer": 0,
        "explanation": "Данные Текста 2: время в пути не изменилось — это спорит с Текстом 1.",
        "steps": [
          "Текст 1: водители говорят, что пробки стали хуже",
          "Текст 2: время в пути по данным не изменилось",
          "Ответ: данные не подтверждают жалобы"
        ]
      },
      {
        "id": "r10-p3",
        "passage": "Text 1\nHistorian A claims that an old trade route was used mainly for carrying silk.\n\nText 2\nHistorian B points out that records from the route's markets list far more salt, spices, and metal than silk.",
        "question": "Based on the texts, how would Historian B most likely respond to Historian A's claim?",
        "choices": [
          "By suggesting that silk was not the main good carried on the route",
          "By agreeing that silk was the only good traded",
          "By arguing that the route was never used for trade",
          "By claiming that the markets kept no records"
        ],
        "answer": 0,
        "explanation": "Записи рынков: соли, специй и металла больше, чем шёлка.",
        "steps": [
          "Историк A: по пути возили в основном шёлк",
          "Историк B: в записях больше соли, специй и металла",
          "Ответ: шёлк не был главным товаром"
        ]
      },
      {
        "id": "r10-p4",
        "passage": "Text 1\nSome scientists think that dolphins use different whistles as names for each other.\n\nText 2\nIn one experiment, dolphins responded more often to recordings of their own whistle than to the whistles of other dolphins.",
        "question": "Based on the texts, how does Text 2 relate to Text 1?",
        "choices": [
          "It provides evidence that supports the idea in Text 1.",
          "It proves that dolphins cannot hear whistles.",
          "It rejects the idea in Text 1.",
          "It describes a topic unrelated to Text 1."
        ],
        "answer": 0,
        "explanation": "Дельфины чаще отвечают на «свой» свист — это подтверждает идею об именах.",
        "steps": [
          "Текст 1: свист может быть «именем» дельфина",
          "Текст 2: дельфины чаще отзываются на свой свист",
          "Это доказательство в пользу Текста 1"
        ]
      }
    ],
    "test": [
      {
        "id": "r10-t1",
        "passage": "Text 1\nSome teachers believe that students learn best in total silence.\n\nText 2\nA survey found that many students concentrated better with quiet background music, though loud music hurt their focus.",
        "question": "Based on the texts, how would the author of Text 2 most likely respond to Text 1?",
        "choices": [
          "By suggesting that some sound may not harm learning",
          "By agreeing that any sound hurts concentration",
          "By arguing that loud music improves learning",
          "By claiming that surveys are useless"
        ],
        "answer": 0,
        "explanation": "Тихая музыка помогала — значит, не любой звук мешает.",
        "steps": [
          "Текст 1: лучше всего учиться в полной тишине",
          "Текст 2: тихая музыка помогала, громкая мешала",
          "Ответ: какой-то звук не мешает учёбе"
        ]
      },
      {
        "id": "r10-t2",
        "passage": "Text 1\nA writer argues that electric cars produce no pollution at all.\n\nText 2\nAn engineer notes that electric cars produce no exhaust, but that making their batteries and the electricity to charge them can create pollution.",
        "question": "Based on the texts, how would the author of Text 2 most likely respond to Text 1?",
        "choices": [
          "By pointing out that electric cars can still lead to pollution indirectly",
          "By agreeing that electric cars never cause pollution",
          "By claiming that electric cars produce more exhaust than gas cars",
          "By arguing that electric cars do not use batteries"
        ],
        "answer": 0,
        "explanation": "Выхлопа нет, но производство батарей и электричества может загрязнять.",
        "steps": [
          "Текст 1: электромобили совсем не загрязняют",
          "Текст 2: выхлопа нет, но батареи и электричество дают загрязнение",
          "Ответ: загрязнение всё же есть, но косвенное"
        ]
      }
    ]
  },
  {
    "id": "r11",
    "title": "Данные в тексте",
    "grade": "9–11 класс",
    "stage": 2,
    "cards": [
      {
        "title": "Текст и таблица",
        "text": "Вопрос: «Which choice most effectively uses data from the table…?» Ответ должен быть правдой по таблице И подтверждать именно это утверждение."
      },
      {
        "title": "Проверяй числа",
        "text": "Сравни нужные строки и столбцы. Не путай годы, группы и единицы измерения."
      },
      {
        "title": "Ловушка",
        "text": "Вариант может быть верным по таблице, но не про то утверждение. Такой ответ неправильный."
      }
    ],
    "practice": [
      {
        "id": "r11-p1",
        "passage": "A student counted birds at a park feeder.\n\nMonth — Sparrows — Finches\nMarch — 40 — 12\nApril — 35 — 25\nMay — 30 — 38\n\nClaim: finches became more common at the feeder each month.",
        "question": "Which choice most effectively uses data from the table to support the claim?",
        "choices": [
          "The number of finches rose from 12 in March to 25 in April and 38 in May.",
          "The number of sparrows fell from 40 in March to 30 in May.",
          "In March, there were more sparrows than finches.",
          "In May, 30 sparrows were seen at the feeder."
        ],
        "answer": 0,
        "explanation": "Утверждение о зябликах (finches) каждый месяц — нужен рост по всем месяцам.",
        "steps": [
          "Утверждение: зябликов становилось больше каждый месяц",
          "Нужны данные о finches по всем месяцам",
          "12 → 25 → 38 — рост каждый месяц"
        ]
      },
      {
        "id": "r11-p2",
        "passage": "Average daily screen time (hours)\n\nAge group — 2020 — 2024\n10–12 — 3.1 — 4.0\n13–15 — 4.5 — 5.2\n16–18 — 5.0 — 4.8\n\nClaim: screen time did not increase for every age group.",
        "question": "Which choice most effectively uses data from the table to support the claim?",
        "choices": [
          "Screen time for ages 16–18 fell from 5.0 to 4.8 hours.",
          "Screen time for ages 10–12 rose from 3.1 to 4.0 hours.",
          "Ages 13–15 had 5.2 hours of screen time in 2024.",
          "All age groups had more than 3 hours of screen time in 2020."
        ],
        "answer": 0,
        "explanation": "Чтобы показать, что выросло НЕ везде, нужна группа, где время уменьшилось.",
        "steps": [
          "Утверждение: время у экрана выросло не у всех групп",
          "Нужна группа, где оно не выросло",
          "16–18: 5.0 → 4.8 — уменьшилось"
        ]
      },
      {
        "id": "r11-p3",
        "passage": "Students who chose each club\n\nClub — Grade 7 — Grade 8\nRobotics — 18 — 22\nChess — 15 — 9\nArt — 12 — 14\n\nClaim: chess was less popular in grade 8 than in grade 7.",
        "question": "Which choice most effectively uses data from the table to support the claim?",
        "choices": [
          "15 grade 7 students chose chess, but only 9 grade 8 students did.",
          "22 grade 8 students chose robotics.",
          "Art was chosen by 12 students in grade 7.",
          "Robotics was the most popular club in both grades."
        ],
        "answer": 0,
        "explanation": "Нужно сравнить шахматы в 7 и 8 классе.",
        "steps": [
          "Утверждение про шахматы: в 8 классе меньше, чем в 7",
          "Строка Chess: 15 и 9",
          "15 больше 9 — утверждение подтверждено"
        ]
      },
      {
        "id": "r11-p4",
        "passage": "Rainfall (mm)\n\nCity — June — July\nCity A — 80 — 20\nCity B — 45 — 50\n\nClaim: City A had a much drier July than June.",
        "question": "Which choice most effectively uses data from the table to support the claim?",
        "choices": [
          "City A received 80 mm of rain in June but only 20 mm in July.",
          "City B received 50 mm of rain in July.",
          "City B had more rain in July than in June.",
          "Both cities received rain in June."
        ],
        "answer": 0,
        "explanation": "Утверждение о городе A: сравни июнь и июль.",
        "steps": [
          "Утверждение: в городе A июль намного суше июня",
          "Строка City A: 80 и 20",
          "80 → 20 мм — июль намного суше"
        ]
      }
    ],
    "test": [
      {
        "id": "r11-t1",
        "passage": "Number of visitors (thousands)\n\nMuseum — 2022 — 2023\nHistory — 120 — 150\nScience — 200 — 180\n\nClaim: the history museum gained visitors from 2022 to 2023.",
        "question": "Which choice most effectively uses data from the table to support the claim?",
        "choices": [
          "The history museum's visitors rose from 120 thousand to 150 thousand.",
          "The science museum had 200 thousand visitors in 2022.",
          "The science museum lost visitors from 2022 to 2023.",
          "The science museum had more visitors than the history museum in 2023."
        ],
        "answer": 0,
        "explanation": "Утверждение про исторический музей: 120 → 150.",
        "steps": [
          "Утверждение: исторический музей получил больше посетителей",
          "Строка History: 120 → 150",
          "Рост подтверждает утверждение"
        ]
      },
      {
        "id": "r11-t2",
        "passage": "Average test scores\n\nGroup — Before tutoring — After tutoring\nGroup 1 — 62 — 78\nGroup 2 — 70 — 71\n\nClaim: tutoring helped Group 1 much more than Group 2.",
        "question": "Which choice most effectively uses data from the table to support the claim?",
        "choices": [
          "Group 1 improved by 16 points, while Group 2 improved by only 1 point.",
          "Group 2 scored 70 before tutoring.",
          "Both groups scored above 60 before tutoring.",
          "Group 2 scored higher than Group 1 before tutoring."
        ],
        "answer": 0,
        "explanation": "Нужно сравнить рост двух групп: +16 и +1.",
        "steps": [
          "Утверждение: занятия помогли группе 1 намного больше",
          "Рост: группа 1: 78 − 62 = 16, группа 2: 71 − 70 = 1",
          "Сравнение роста подтверждает утверждение"
        ]
      }
    ]
  },
  {
    "id": "r12",
    "title": "Времена глаголов",
    "grade": "9–11 класс",
    "stage": 2,
    "cards": [
      {
        "title": "Смотри на контекст",
        "text": "Если в тексте есть указание на прошлое (in 1920, last year), нужно прошедшее время.",
        "example": "In 1969, astronauts landed on the Moon."
      },
      {
        "title": "Present perfect",
        "text": "has/have + 3-я форма: действие с прошлого до сейчас. Сигналы: since, for, already.",
        "example": "She has lived here since 2015."
      },
      {
        "title": "Past perfect",
        "text": "had + 3-я форма: одно событие в прошлом случилось раньше другого.",
        "example": "By the time we arrived, the movie had started."
      }
    ],
    "practice": [
      {
        "id": "r12-p1",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "In 1928, Alexander Fleming ______ that a mold could kill bacteria.",
        "choices": [
          "noticed",
          "notices",
          "will notice",
          "has noticed"
        ],
        "answer": 0,
        "explanation": "In 1928 — прошлое: noticed.",
        "steps": [
          "Сигнал: In 1928 — законченное прошлое",
          "Нужно простое прошедшее время",
          "noticed"
        ]
      },
      {
        "id": "r12-p2",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "Since 2015, the library ______ more than 3,000 new books.",
        "choices": [
          "has added",
          "added",
          "adds",
          "will add"
        ],
        "answer": 0,
        "explanation": "Since 2015 — с прошлого до сейчас: present perfect.",
        "steps": [
          "Сигнал: since 2015",
          "Действие длится до сих пор → present perfect",
          "has added"
        ]
      },
      {
        "id": "r12-p3",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "By the time the firefighters arrived, the fire ______ to the roof.",
        "choices": [
          "had spread",
          "spreads",
          "will spread",
          "is spreading"
        ],
        "answer": 0,
        "explanation": "Огонь дошёл до крыши ДО приезда пожарных: past perfect.",
        "steps": [
          "Два события в прошлом: приезд и распространение огня",
          "Огонь распространился раньше",
          "Более раннее — past perfect: had spread"
        ]
      },
      {
        "id": "r12-p4",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "Every summer, the village ______ a festival with music and food.",
        "choices": [
          "holds",
          "held",
          "had held",
          "will have held"
        ],
        "answer": 0,
        "explanation": "Every summer — регулярное действие сейчас: present simple.",
        "steps": [
          "Сигнал: every summer — повторяется",
          "Повторяющееся действие → present simple",
          "village — единственное число → holds"
        ]
      }
    ],
    "test": [
      {
        "id": "r12-t1",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "Last year, the team ______ the regional championship for the first time.",
        "choices": [
          "won",
          "wins",
          "has won",
          "will win"
        ],
        "answer": 0,
        "explanation": "Last year — законченное прошлое: won.",
        "steps": [
          "Сигнал: last year",
          "Законченное прошлое → past simple",
          "won"
        ]
      },
      {
        "id": "r12-t2",
        "lead": "Which choice completes the text so that it conforms to the conventions of Standard English?",
        "question": "Scientists ______ the glacier for twenty years and are still collecting data.",
        "choices": [
          "have studied",
          "studied",
          "had studied",
          "will study"
        ],
        "answer": 0,
        "explanation": "for twenty years + still — до сих пор: present perfect.",
        "steps": [
          "Сигнал: for twenty years и are still",
          "Действие с прошлого до сейчас → present perfect",
          "have studied"
        ]
      }
    ]
  },
  {
    "id": "r13",
    "title": "Литература и поэзия",
    "grade": "11 класс",
    "stage": 3,
    "comingSoon": true,
    "cards": [],
    "practice": [],
    "test": []
  },
  {
    "id": "r14",
    "title": "Сложные научные тексты",
    "grade": "11 класс",
    "stage": 3,
    "comingSoon": true,
    "cards": [],
    "practice": [],
    "test": []
  }
]
