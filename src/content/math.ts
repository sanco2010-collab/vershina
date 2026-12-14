import type { Unit } from '../lib/types'

// Все задания оригинальные: по стилю и сложности похожи на SAT, но написаны с нуля.
// Не копируйте официальные вопросы SAT или вопросы с других сайтов.
// answer — индекс правильного варианта в choices (варианты перемешиваются при показе).
// steps — пошаговое решение, показывается после любого ответа.
export const mathUnits: Unit[] = [
  {
    "id": "m1",
    "title": "Дроби и проценты",
    "grade": "с 5 класса",
    "cards": [
      {
        "title": "Процент — это «из ста»",
        "text": "25% = 25/100 = 0.25. Чтобы найти процент от числа, переведи процент в десятичную дробь и умножь.",
        "example": "20% of 50 = 0.2 × 50 = 10"
      },
      {
        "title": "Сложение дробей",
        "text": "Сначала приведи дроби к общему знаменателю, потом складывай числители.",
        "example": "1/3 + 1/4 = 4/12 + 3/12 = 7/12"
      },
      {
        "title": "Скидки и наценки",
        "text": "Decrease by 25% — уменьшить на 25%: найди 25% и вычти. Increase — прибавь. На SAT все задания на английском, учи эти слова сразу.",
        "example": "$80 decreased by 25%:\n0.25 × 80 = 20 → 80 − 20 = $60"
      }
    ],
    "practice": [
      {
        "id": "m1-p1",
        "question": "What is 30% of 80?",
        "choices": [
          "24",
          "18",
          "26",
          "30"
        ],
        "answer": 0,
        "explanation": "0.3 × 80 = 24.",
        "steps": [
          "30% = 0.3",
          "0.3 × 80 = 24"
        ]
      },
      {
        "id": "m1-p2",
        "question": "1/2 + 1/3 = ?",
        "choices": [
          "5/6",
          "2/5",
          "1/6",
          "2/6"
        ],
        "answer": 0,
        "explanation": "Общий знаменатель 6: 3/6 + 2/6 = 5/6. Складывать знаменатели нельзя.",
        "steps": [
          "Общий знаменатель для 2 и 3 — это 6",
          "1/2 = 3/6, 1/3 = 2/6",
          "3/6 + 2/6 = 5/6"
        ]
      },
      {
        "id": "m1-p3",
        "question": "A jacket costs $60. The price is decreased by 25%. What is the new price?",
        "choices": [
          "$45",
          "$15",
          "$35",
          "$50"
        ],
        "answer": 0,
        "explanation": "25% от 60 = 15. 60 − 15 = 45.",
        "steps": [
          "25% от 60: 0.25 × 60 = 15",
          "Цена уменьшилась: 60 − 15 = 45",
          "Быстрый способ: осталось 75%, 0.75 × 60 = 45"
        ]
      },
      {
        "id": "m1-p4",
        "question": "Which number is the greatest?",
        "choices": [
          "2/5",
          "0.38",
          "37%",
          "3/10"
        ],
        "answer": 0,
        "explanation": "Переведи всё в десятичные: 2/5 = 0.4, 0.38, 37% = 0.37, 3/10 = 0.3.",
        "steps": [
          "Переведи всё в десятичные дроби",
          "2/5 = 0.40; 0.38; 37% = 0.37; 3/10 = 0.30",
          "Самое большое — 0.40, то есть 2/5"
        ]
      }
    ],
    "test": [
      {
        "id": "m1-t1",
        "question": "A class has 25 students. 40% of them play chess. How many students play chess?",
        "choices": [
          "10",
          "8",
          "12",
          "15"
        ],
        "answer": 0,
        "explanation": "0.4 × 25 = 10.",
        "steps": [
          "40% = 0.4",
          "0.4 × 25 = 10"
        ]
      },
      {
        "id": "m1-t2",
        "question": "Which fraction is equal to 0.75?",
        "choices": [
          "3/4",
          "3/5",
          "7/10",
          "4/5"
        ],
        "answer": 0,
        "explanation": "3 ÷ 4 = 0.75.",
        "steps": [
          "Раздели числитель на знаменатель в каждом варианте",
          "3/4 = 0.75, 3/5 = 0.6, 7/10 = 0.7, 4/5 = 0.8",
          "Подходит 3/4"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "m2",
    "title": "Уравнения с одной переменной",
    "grade": "6–7 класс",
    "cards": [
      {
        "title": "Уравнение — это весы",
        "text": "Что делаешь с одной стороной, делай и с другой. Цель — оставить x одного.",
        "example": "3x + 5 = 20\n3x = 15\nx = 5"
      },
      {
        "title": "x с двух сторон",
        "text": "Собери все x в одной стороне, а числа — в другой.",
        "example": "5x − 4 = 2x + 8\n3x = 12\nx = 4"
      },
      {
        "title": "Проверь подстановкой",
        "text": "Подставь ответ обратно в уравнение. Это занимает 10 секунд и спасает от глупых ошибок."
      }
    ],
    "practice": [
      {
        "id": "m2-p1",
        "question": "If 4x − 7 = 13, what is the value of x?",
        "choices": [
          "5",
          "3",
          "4",
          "6"
        ],
        "answer": 0,
        "explanation": "4x = 20, значит x = 5.",
        "steps": [
          "Прибавь 7 к обеим частям: 4x = 20",
          "Раздели на 4: x = 5",
          "Проверка: 4 · 5 − 7 = 13, верно"
        ]
      },
      {
        "id": "m2-p2",
        "question": "If 2(x + 3) = 18, what is the value of x?",
        "choices": [
          "6",
          "7.5",
          "9",
          "12"
        ],
        "answer": 0,
        "explanation": "Раздели на 2: x + 3 = 9, значит x = 6.",
        "steps": [
          "Раздели обе части на 2: x + 3 = 9",
          "Вычти 3: x = 6"
        ]
      },
      {
        "id": "m2-p3",
        "question": "If 7x + 2 = 3x + 18, what is the value of x?",
        "choices": [
          "4",
          "2",
          "5",
          "20"
        ],
        "answer": 0,
        "explanation": "7x − 3x = 18 − 2, то есть 4x = 16 и x = 4.",
        "steps": [
          "Вычти 3x из обеих частей: 4x + 2 = 18",
          "Вычти 2: 4x = 16",
          "Раздели на 4: x = 4"
        ]
      },
      {
        "id": "m2-p4",
        "question": "A taxi charges $3 plus $2 per mile. A ride cost $19. How many miles was the ride?",
        "choices": [
          "8",
          "6",
          "9",
          "11"
        ],
        "answer": 0,
        "explanation": "3 + 2m = 19, 2m = 16, m = 8.",
        "steps": [
          "Пусть m — число миль. Цена поездки: 3 + 2m",
          "Составь уравнение: 3 + 2m = 19",
          "2m = 16, m = 8"
        ]
      }
    ],
    "test": [
      {
        "id": "m2-t1",
        "question": "If x/3 + 4 = 10, what is the value of x?",
        "choices": [
          "18",
          "2",
          "6",
          "14"
        ],
        "answer": 0,
        "explanation": "x/3 = 6, значит x = 18.",
        "steps": [
          "Вычти 4: x/3 = 6",
          "Умножь на 3: x = 18"
        ]
      },
      {
        "id": "m2-t2",
        "question": "If 3(x − 2) = x + 10, what is the value of x?",
        "choices": [
          "8",
          "4",
          "6",
          "10"
        ],
        "answer": 0,
        "explanation": "3x − 6 = x + 10, 2x = 16, x = 8.",
        "steps": [
          "Раскрой скобки: 3x − 6 = x + 10",
          "Перенеси x влево, числа вправо: 2x = 16",
          "x = 8"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "m3",
    "title": "Линейные функции и графики",
    "grade": "7–9 класс",
    "cards": [
      {
        "title": "y = mx + b",
        "text": "m — наклон: на сколько меняется y, когда x растёт на 1. b — точка, где прямая пересекает ось y.",
        "example": "y = 2x + 3: наклон 2, пересекает ось y в точке (0, 3)"
      },
      {
        "title": "Наклон по двум точкам",
        "text": "m = (y₂ − y₁) / (x₂ − x₁).",
        "example": "(1, 3) и (3, 7): m = (7 − 3)/(3 − 1) = 2"
      },
      {
        "title": "Функции в задачах",
        "text": "b — стартовое значение, m — скорость изменения.",
        "example": "«$10 fee plus $4 per hour» → y = 4x + 10"
      }
    ],
    "practice": [
      {
        "id": "m3-p1",
        "question": "What is the slope of the line y = −3x + 7?",
        "choices": [
          "−3",
          "3",
          "7",
          "−7"
        ],
        "answer": 0,
        "explanation": "В форме y = mx + b наклон — это число перед x: −3.",
        "steps": [
          "Уравнение в форме y = mx + b",
          "Наклон m — число перед x",
          "m = −3"
        ]
      },
      {
        "id": "m3-p2",
        "question": "A line passes through (0, 2) and (2, 8). What is its slope?",
        "choices": [
          "3",
          "2",
          "4",
          "6"
        ],
        "answer": 0,
        "explanation": "(8 − 2)/(2 − 0) = 6/2 = 3.",
        "steps": [
          "Формула: m = (y₂ − y₁)/(x₂ − x₁)",
          "(8 − 2)/(2 − 0) = 6/2",
          "m = 3"
        ]
      },
      {
        "id": "m3-p3",
        "question": "If f(x) = 5x − 1, what is f(3)?",
        "choices": [
          "14",
          "8",
          "15",
          "16"
        ],
        "answer": 0,
        "explanation": "5 × 3 − 1 = 14.",
        "steps": [
          "Подставь x = 3 вместо x",
          "5 · 3 − 1 = 15 − 1 = 14"
        ]
      },
      {
        "id": "m3-p4",
        "question": "A plant is 4 cm tall and grows 1.5 cm per week. Which equation gives its height h after w weeks?",
        "choices": [
          "h = 1.5w + 4",
          "h = 4w + 1.5",
          "h = 5.5w",
          "h = 4 − 1.5w"
        ],
        "answer": 0,
        "explanation": "Старт 4 см — это b, рост 1.5 в неделю — это m.",
        "steps": [
          "Начальная высота 4 — это b (значение при w = 0)",
          "Рост 1.5 за неделю — это m (множитель при w)",
          "h = 1.5w + 4"
        ]
      }
    ],
    "test": [
      {
        "id": "m3-t1",
        "question": "Where does the line y = 2x − 6 cross the x-axis?",
        "choices": [
          "(3, 0)",
          "(0, −6)",
          "(−3, 0)",
          "(6, 0)"
        ],
        "answer": 0,
        "explanation": "На оси x y = 0: 2x − 6 = 0, x = 3.",
        "steps": [
          "На оси x координата y равна 0",
          "0 = 2x − 6 → 2x = 6 → x = 3",
          "Точка (3, 0)"
        ]
      },
      {
        "id": "m3-t2",
        "question": "The lines y = 4x + 1 and y = ax − 5 are parallel. What is the value of a?",
        "choices": [
          "4",
          "−4",
          "1",
          "−5"
        ],
        "answer": 0,
        "explanation": "Параллельные прямые имеют одинаковый наклон.",
        "steps": [
          "У параллельных прямых одинаковый наклон",
          "Наклон первой прямой — 4",
          "Значит a = 4"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "m4",
    "title": "Отношения, скорость, данные",
    "grade": "7–9 класс",
    "cards": [
      {
        "title": "Отношение (ratio)",
        "text": "3 : 5 значит: на каждые 3 одного приходится 5 другого. Всего 8 частей.",
        "example": "40 animals, cats : dogs = 3 : 5\n1 часть = 40 / 8 = 5 → cats = 15"
      },
      {
        "title": "Скорость (rate)",
        "text": "Rate = количество / время.",
        "example": "150 km in 3 hours = 50 km/h"
      },
      {
        "title": "Среднее и медиана",
        "text": "Mean (среднее) = сумма / количество. Median — число в середине упорядоченного списка; если чисел чётное количество, возьми среднее двух средних.",
        "example": "2, 4, 9 → mean = 5, median = 4"
      }
    ],
    "practice": [
      {
        "id": "m4-p1",
        "question": "The ratio of cats to dogs at a shelter is 3 : 5. There are 40 cats and dogs in total. How many cats are there?",
        "choices": [
          "15",
          "12",
          "24",
          "25"
        ],
        "answer": 0,
        "explanation": "8 частей, 1 часть = 5, кошек 3 × 5 = 15.",
        "steps": [
          "Всего частей: 3 + 5 = 8",
          "1 часть = 40 ÷ 8 = 5",
          "Кошек: 3 × 5 = 15"
        ]
      },
      {
        "id": "m4-p2",
        "question": "A car travels 210 miles in 3.5 hours. What is its average speed in miles per hour?",
        "choices": [
          "60",
          "55",
          "65",
          "70"
        ],
        "answer": 0,
        "explanation": "210 ÷ 3.5 = 60.",
        "steps": [
          "Скорость = расстояние ÷ время",
          "210 ÷ 3.5 = 60 миль в час"
        ]
      },
      {
        "id": "m4-p3",
        "question": "What is the mean of 4, 7, 9, 12, and 13?",
        "choices": [
          "9",
          "7",
          "10",
          "11"
        ],
        "answer": 0,
        "explanation": "Сумма 45, чисел 5: 45 ÷ 5 = 9.",
        "steps": [
          "Сложи все числа: 4 + 7 + 9 + 12 + 13 = 45",
          "Раздели на количество (5): 45 ÷ 5 = 9"
        ]
      },
      {
        "id": "m4-p4",
        "question": "What is the median of 8, 3, 11, 5, 6, 10?",
        "choices": [
          "7",
          "6",
          "8",
          "7.5"
        ],
        "answer": 0,
        "explanation": "По порядку: 3, 5, 6, 8, 10, 11. Середина: (6 + 8)/2 = 7.",
        "steps": [
          "Упорядочи: 3, 5, 6, 8, 10, 11",
          "Чисел шесть (чётное количество) — берём два средних: 6 и 8",
          "(6 + 8) ÷ 2 = 7"
        ]
      }
    ],
    "test": [
      {
        "id": "m4-t1",
        "question": "A recipe uses 2 cups of flour for every 3 cups of milk. How many cups of flour are needed for 12 cups of milk?",
        "choices": [
          "8",
          "6",
          "9",
          "18"
        ],
        "answer": 0,
        "explanation": "12 ÷ 3 = 4, значит муки 2 × 4 = 8.",
        "steps": [
          "Молока 12 = 3 × 4, значит рецепт увеличили в 4 раза",
          "Муки: 2 × 4 = 8"
        ]
      },
      {
        "id": "m4-t2",
        "question": "A printer prints 18 pages per minute. How many minutes does it take to print 270 pages?",
        "choices": [
          "15",
          "12",
          "18",
          "20"
        ],
        "answer": 0,
        "explanation": "270 ÷ 18 = 15.",
        "steps": [
          "Время = количество ÷ скорость",
          "270 ÷ 18 = 15 минут"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "m5",
    "title": "Квадратные уравнения",
    "grade": "9–10 класс",
    "cards": [
      {
        "title": "Разложение на множители",
        "text": "Квадратное уравнение: ax² + bx + c = 0. Чаще всего на SAT его решают разложением на множители.",
        "example": "x² − 5x + 6 = 0\n(x − 2)(x − 3) = 0\nx = 2 или x = 3"
      },
      {
        "title": "Как найти множители",
        "text": "Ищи два числа: их произведение равно c, а сумма равна b.",
        "example": "x² + 7x + 12: 3 · 4 = 12 и 3 + 4 = 7\n→ (x + 3)(x + 4)"
      },
      {
        "title": "Дискриминант",
        "text": "D = b² − 4ac. Если D > 0 — два решения, D = 0 — одно, D < 0 — нет действительных решений. Формула корней: x = (−b ± √D) / 2a.",
        "example": "x² + 2x + 5: D = 4 − 20 = −16 < 0 → решений нет"
      }
    ],
    "practice": [
      {
        "id": "m5-p1",
        "question": "What are the solutions to x² − 9x + 20 = 0?",
        "choices": [
          "x = 4 and x = 5",
          "x = −4 and x = −5",
          "x = 2 and x = 10",
          "x = −2 and x = −10"
        ],
        "answer": 0,
        "explanation": "Разложение: (x − 4)(x − 5) = 0.",
        "steps": [
          "Ищем два числа: произведение 20, сумма −9 → это −4 и −5",
          "(x − 4)(x − 5) = 0",
          "x = 4 или x = 5"
        ]
      },
      {
        "id": "m5-p2",
        "question": "If x² = 49 and x < 0, what is the value of x?",
        "choices": [
          "−7",
          "7",
          "−49",
          "−24.5"
        ],
        "answer": 0,
        "explanation": "У x² = 49 два корня: 7 и −7. Условие x < 0 оставляет −7.",
        "steps": [
          "x² = 49 → x = 7 или x = −7",
          "По условию x < 0",
          "x = −7"
        ]
      },
      {
        "id": "m5-p3",
        "question": "How many real solutions does the equation x² + 4x + 4 = 0 have?",
        "choices": [
          "Exactly one",
          "Exactly two",
          "Zero",
          "Infinitely many"
        ],
        "answer": 0,
        "explanation": "Дискриминант равен 0, значит решение одно (x = −2).",
        "steps": [
          "a = 1, b = 4, c = 4",
          "D = 4² − 4 · 1 · 4 = 16 − 16 = 0",
          "D = 0 → ровно одно решение"
        ]
      },
      {
        "id": "m5-p4",
        "question": "The function f(x) = (x − 3)² + 2 is graphed in the xy-plane. What is the minimum value of f(x)?",
        "choices": [
          "2",
          "3",
          "−3",
          "−2"
        ],
        "answer": 0,
        "explanation": "Квадрат не бывает отрицательным, поэтому минимум достигается при x = 3 и равен 2.",
        "steps": [
          "(x − 3)² ≥ 0 при любом x",
          "Наименьшее значение квадрата — 0, при x = 3",
          "f(3) = 0 + 2 = 2 — это вершина параболы (3, 2)"
        ]
      }
    ],
    "test": [
      {
        "id": "m5-t1",
        "question": "What is the positive solution to x² + 2x − 15 = 0?",
        "choices": [
          "3",
          "5",
          "15",
          "−5"
        ],
        "answer": 0,
        "explanation": "(x + 5)(x − 3) = 0, решения −5 и 3; положительное — 3.",
        "steps": [
          "Ищем числа: произведение −15, сумма 2 → 5 и −3",
          "(x + 5)(x − 3) = 0",
          "x = −5 или x = 3; положительное — 3"
        ]
      },
      {
        "id": "m5-t2",
        "question": "The height h, in feet, of a ball t seconds after it is thrown is given by h = −16t² + 64t. After how many seconds does the ball hit the ground?",
        "choices": [
          "4",
          "2",
          "16",
          "64"
        ],
        "answer": 0,
        "explanation": "На земле высота 0: −16t(t − 4) = 0, значит t = 4.",
        "steps": [
          "Мяч на земле, когда h = 0",
          "−16t² + 64t = 0 → −16t(t − 4) = 0",
          "t = 0 — момент броска, t = 4 — мяч упал"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "m6",
    "title": "Треугольники и окружности",
    "grade": "9–11 класс",
    "cards": [
      {
        "title": "Треугольники",
        "text": "Сумма углов треугольника — 180°. В прямоугольном треугольнике работает теорема Пифагора: a² + b² = c², где c — гипотенуза.",
        "example": "Катеты 6 и 8: c² = 36 + 64 = 100, c = 10"
      },
      {
        "title": "Окружность",
        "text": "Длина окружности C = 2πr = πd, площадь круга A = πr². На SAT формулы есть в справке, но знать их наизусть — экономия времени.",
        "example": "r = 3: C = 6π, A = 9π"
      },
      {
        "title": "Подобные треугольники",
        "text": "У подобных треугольников стороны пропорциональны: все стороны увеличиваются в одно и то же число раз.",
        "example": "Стороны 3, 4, 5 и 6, 8, 10 — коэффициент 2"
      }
    ],
    "practice": [
      {
        "id": "m6-p1",
        "question": "Two angles of a triangle measure 47° and 68°. What is the measure of the third angle?",
        "choices": [
          "65°",
          "75°",
          "115°",
          "55°"
        ],
        "answer": 0,
        "explanation": "180 − 47 − 68 = 65.",
        "steps": [
          "Сумма углов треугольника 180°",
          "47 + 68 = 115",
          "180 − 115 = 65°"
        ]
      },
      {
        "id": "m6-p2",
        "question": "A right triangle has legs of length 5 and 12. What is the length of the hypotenuse?",
        "choices": [
          "13",
          "17",
          "√119",
          "60"
        ],
        "answer": 0,
        "explanation": "5² + 12² = 169 = 13².",
        "steps": [
          "a² + b² = c²",
          "25 + 144 = 169",
          "c = √169 = 13"
        ]
      },
      {
        "id": "m6-p3",
        "question": "A circle has a radius of 6. What is the area of the circle?",
        "choices": [
          "36π",
          "12π",
          "6π",
          "72π"
        ],
        "answer": 0,
        "explanation": "A = πr² = 36π. 12π — это длина окружности, частая ловушка.",
        "steps": [
          "Площадь: A = πr²",
          "r² = 6² = 36",
          "A = 36π"
        ]
      },
      {
        "id": "m6-p4",
        "question": "Triangle ABC is similar to triangle DEF, where AB corresponds to DE and BC corresponds to EF. If AB = 4, DE = 10, and BC = 6, what is EF?",
        "choices": [
          "15",
          "12",
          "24",
          "8"
        ],
        "answer": 0,
        "explanation": "Коэффициент подобия 10 ÷ 4 = 2.5, EF = 6 × 2.5 = 15.",
        "steps": [
          "Коэффициент: DE ÷ AB = 10 ÷ 4 = 2.5",
          "EF соответствует BC",
          "EF = 6 × 2.5 = 15"
        ]
      }
    ],
    "test": [
      {
        "id": "m6-t1",
        "question": "A circle has a circumference of 10π. What is the diameter of the circle?",
        "choices": [
          "10",
          "5",
          "20",
          "100"
        ],
        "answer": 0,
        "explanation": "C = πd, значит d = 10.",
        "steps": [
          "C = πd",
          "10π = πd",
          "d = 10"
        ]
      },
      {
        "id": "m6-t2",
        "question": "In a right triangle, the hypotenuse has length 17 and one leg has length 8. What is the length of the other leg?",
        "choices": [
          "15",
          "9",
          "√353",
          "25"
        ],
        "answer": 0,
        "explanation": "a² = 17² − 8² = 225, a = 15.",
        "steps": [
          "a² + 8² = 17²",
          "a² = 289 − 64 = 225",
          "a = √225 = 15"
        ]
      }
    ],
    "stage": 1
  },
  {
    "id": "m7",
    "title": "Системы уравнений",
    "grade": "9–10 класс",
    "stage": 2,
    "cards": [
      {
        "title": "Что такое система",
        "text": "Два уравнения с двумя неизвестными. Нужно найти x и y, которые подходят обоим уравнениям сразу.",
        "example": "x + y = 10\nx − y = 4\nСложим: 2x = 14 → x = 7, y = 3"
      },
      {
        "title": "Подстановка",
        "text": "Вырази одну переменную из одного уравнения и подставь в другое.",
        "example": "y = 2x и x + y = 12\nx + 2x = 12 → x = 4, y = 8"
      },
      {
        "title": "Сколько решений",
        "text": "Одинаковый наклон и разные b — прямые параллельны, решений нет. Одинаковые прямые — решений бесконечно много.",
        "example": "y = 2x + 1 и y = 2x − 3 → нет решений"
      }
    ],
    "practice": [
      {
        "id": "m7-p1",
        "question": "If x + y = 15 and x − y = 3, what is the value of x?",
        "choices": [
          "9",
          "6",
          "12",
          "18"
        ],
        "answer": 0,
        "explanation": "Сложи уравнения: 2x = 18, x = 9.",
        "steps": [
          "Сложи уравнения: (x + y) + (x − y) = 15 + 3",
          "2x = 18",
          "x = 9"
        ]
      },
      {
        "id": "m7-p2",
        "question": "If y = 3x and 2x + y = 20, what is the value of y?",
        "choices": [
          "12",
          "4",
          "20",
          "15"
        ],
        "answer": 0,
        "explanation": "Подставь y = 3x: 5x = 20, x = 4, y = 12.",
        "steps": [
          "Подставь y = 3x во второе уравнение: 2x + 3x = 20",
          "5x = 20 → x = 4",
          "y = 3 · 4 = 12"
        ]
      },
      {
        "id": "m7-p3",
        "question": "How many solutions does the system y = 4x + 2 and y = 4x − 5 have?",
        "choices": [
          "Zero",
          "Exactly one",
          "Exactly two",
          "Infinitely many"
        ],
        "answer": 0,
        "explanation": "Наклоны одинаковые, b разные: прямые параллельны, решений нет.",
        "steps": [
          "Сравни наклоны: оба равны 4",
          "Сравни b: 2 и −5 — разные",
          "Параллельные прямые не пересекаются: решений нет"
        ]
      },
      {
        "id": "m7-p4",
        "question": "Student tickets cost $5 and adult tickets cost $8. A group bought 10 tickets for $62. How many student tickets did the group buy?",
        "choices": [
          "6",
          "4",
          "5",
          "8"
        ],
        "answer": 0,
        "explanation": "s + a = 10 и 5s + 8a = 62, откуда s = 6.",
        "steps": [
          "Составь систему: s + a = 10, 5s + 8a = 62",
          "Подставь a = 10 − s: 5s + 8(10 − s) = 62",
          "80 − 3s = 62 → 3s = 18 → s = 6"
        ]
      }
    ],
    "test": [
      {
        "id": "m7-t1",
        "question": "If 2x + y = 11 and x − y = 1, what is the value of x?",
        "choices": [
          "4",
          "3",
          "5",
          "6"
        ],
        "answer": 0,
        "explanation": "Сложи уравнения: 3x = 12, x = 4.",
        "steps": [
          "Сложи уравнения: y и −y сокращаются",
          "3x = 12",
          "x = 4"
        ]
      },
      {
        "id": "m7-t2",
        "question": "For what value of k does the system y = kx + 3 and y = 6x − 1 have no solution?",
        "choices": [
          "6",
          "−6",
          "3",
          "−1"
        ],
        "answer": 0,
        "explanation": "Решений нет, когда наклоны равны, а b разные: k = 6.",
        "steps": [
          "Нет решений — значит прямые параллельны",
          "У параллельных прямых одинаковый наклон",
          "k = 6 (а b = 3 и −1 разные)"
        ]
      }
    ]
  },
  {
    "id": "m8",
    "title": "Неравенства",
    "grade": "8–9 класс",
    "stage": 2,
    "cards": [
      {
        "title": "Решаем как уравнение",
        "text": "Неравенство решается почти так же, как уравнение.",
        "example": "2x + 3 < 11\n2x < 8\nx < 4"
      },
      {
        "title": "Знак переворачивается",
        "text": "Если умножаешь или делишь на отрицательное число, знак меняется на противоположный.",
        "example": "−3x > 12\nx < −4"
      },
      {
        "title": "Слова в задачах",
        "text": "at least — не меньше (≥), at most — не больше (≤), more than — больше (>).",
        "example": "«at least 18 years old» → x ≥ 18"
      }
    ],
    "practice": [
      {
        "id": "m8-p1",
        "question": "Which value of x satisfies 3x − 4 > 11?",
        "choices": [
          "6",
          "5",
          "4",
          "3"
        ],
        "answer": 0,
        "explanation": "3x > 15, значит x > 5. Подходит только 6.",
        "steps": [
          "Прибавь 4: 3x > 15",
          "Раздели на 3: x > 5",
          "Из вариантов больше 5 только 6"
        ]
      },
      {
        "id": "m8-p2",
        "question": "Which inequality is equivalent to −2x + 1 ≥ 9?",
        "choices": [
          "x ≤ −4",
          "x ≥ −4",
          "x ≤ 4",
          "x ≥ 4"
        ],
        "answer": 0,
        "explanation": "−2x ≥ 8; делим на −2 и переворачиваем знак: x ≤ −4.",
        "steps": [
          "Вычти 1: −2x ≥ 8",
          "Раздели на −2 — знак переворачивается",
          "x ≤ −4"
        ]
      },
      {
        "id": "m8-p3",
        "question": "Sam has $50 and spends $6 on each movie ticket. Which inequality represents the number of tickets, t, he can buy?",
        "choices": [
          "6t ≤ 50",
          "6t ≥ 50",
          "50t ≤ 6",
          "t + 6 ≤ 50"
        ],
        "answer": 0,
        "explanation": "Потратить можно не больше 50: 6t ≤ 50.",
        "steps": [
          "Стоимость t билетов: 6t",
          "Она не может быть больше 50 долларов",
          "6t ≤ 50"
        ]
      },
      {
        "id": "m8-p4",
        "question": "What is the greatest integer n for which 5n + 2 < 30?",
        "choices": [
          "5",
          "6",
          "4",
          "28"
        ],
        "answer": 0,
        "explanation": "5n < 28, n < 5.6, наибольшее целое — 5.",
        "steps": [
          "Вычти 2: 5n < 28",
          "Раздели на 5: n < 5.6",
          "Наибольшее целое меньше 5.6 — это 5"
        ]
      }
    ],
    "test": [
      {
        "id": "m8-t1",
        "question": "Which value of x is a solution to 7 − x < 2?",
        "choices": [
          "6",
          "5",
          "4",
          "2"
        ],
        "answer": 0,
        "explanation": "−x < −5, значит x > 5. Подходит 6.",
        "steps": [
          "Вычти 7: −x < −5",
          "Умножь на −1 и переверни знак: x > 5",
          "Подходит только 6"
        ]
      },
      {
        "id": "m8-t2",
        "question": "A delivery van can carry at most 1,200 kg. Each box weighs 45 kg. What is the maximum number of boxes the van can carry?",
        "choices": [
          "26",
          "27",
          "25",
          "1,155"
        ],
        "answer": 0,
        "explanation": "45n ≤ 1200, n ≤ 26.7, значит 26 ящиков.",
        "steps": [
          "45n ≤ 1200",
          "n ≤ 1200 ÷ 45 ≈ 26.7",
          "Ящиков целое число: 26 (27 ящиков весят 1,215 кг)"
        ]
      }
    ]
  },
  {
    "id": "m9",
    "title": "Вероятность и проценты",
    "grade": "8–10 класс",
    "stage": 2,
    "cards": [
      {
        "title": "Вероятность",
        "text": "P = число подходящих исходов ÷ число всех исходов.",
        "example": "Кубик, выпадет чётное: 3 из 6 = 1/2"
      },
      {
        "title": "Таблицы",
        "text": "На SAT вероятность часто считают по таблице. Сначала выбери нужную группу (строку или столбец), а потом считай внутри неё.",
        "example": "Из 20 девятиклассников 8 играют в шахматы → 8/20"
      },
      {
        "title": "Изменение в процентах",
        "text": "Изменение в % = (новое − старое) ÷ старое × 100%.",
        "example": "50 → 60: (60 − 50) ÷ 50 = 20%"
      }
    ],
    "practice": [
      {
        "id": "m9-p1",
        "question": "A bag contains 3 red, 5 blue, and 2 green marbles. If one marble is chosen at random, what is the probability that it is blue?",
        "choices": [
          "1/2",
          "5/8",
          "3/10",
          "1/5"
        ],
        "answer": 0,
        "explanation": "Синих 5 из 10: 5/10 = 1/2.",
        "steps": [
          "Всего шариков: 3 + 5 + 2 = 10",
          "Синих: 5",
          "P = 5/10 = 1/2"
        ]
      },
      {
        "id": "m9-p2",
        "question": "The price of a book increased from $40 to $50. By what percent did the price increase?",
        "choices": [
          "25%",
          "20%",
          "10%",
          "50%"
        ],
        "answer": 0,
        "explanation": "(50 − 40) ÷ 40 = 0.25 = 25%. Делим на старую цену.",
        "steps": [
          "Изменение: 50 − 40 = 10",
          "Делим на старое значение: 10 ÷ 40 = 0.25",
          "0.25 = 25%"
        ]
      },
      {
        "id": "m9-p3",
        "question": "In a survey of 200 students, 30% said math is their favorite subject. How many students said math is their favorite subject?",
        "choices": [
          "60",
          "30",
          "70",
          "170"
        ],
        "answer": 0,
        "explanation": "0.3 × 200 = 60.",
        "steps": [
          "30% = 0.3",
          "0.3 × 200 = 60"
        ]
      },
      {
        "id": "m9-p4",
        "question": "A club has 50 members: 20 are in grade 9 and 30 are in grade 10. Of the grade 9 members, 8 play chess. If a grade 9 member is chosen at random, what is the probability that the member plays chess?",
        "choices": [
          "2/5",
          "4/25",
          "4/15",
          "3/5"
        ],
        "answer": 0,
        "explanation": "Выбираем только из девятиклассников: 8/20 = 2/5.",
        "steps": [
          "Группа — только 9 класс: 20 человек",
          "Из них в шахматы играют 8",
          "P = 8/20 = 2/5"
        ]
      }
    ],
    "test": [
      {
        "id": "m9-t1",
        "question": "A fair coin is flipped twice. What is the probability of getting heads both times?",
        "choices": [
          "1/4",
          "1/2",
          "1/3",
          "3/4"
        ],
        "answer": 0,
        "explanation": "Исходы: HH, HT, TH, TT. Подходит один из четырёх.",
        "steps": [
          "Все исходы: HH, HT, TH, TT — их 4",
          "Подходит только HH",
          "P = 1/4"
        ]
      },
      {
        "id": "m9-t2",
        "question": "The number of visitors to a park fell from 800 to 600. What was the percent decrease?",
        "choices": [
          "25%",
          "20%",
          "33%",
          "200%"
        ],
        "answer": 0,
        "explanation": "(800 − 600) ÷ 800 = 0.25 = 25%.",
        "steps": [
          "Изменение: 800 − 600 = 200",
          "Делим на старое значение: 200 ÷ 800 = 0.25",
          "Уменьшение на 25%"
        ]
      }
    ]
  },
  {
    "id": "m10",
    "title": "Степени и рост",
    "grade": "9–10 класс",
    "stage": 2,
    "cards": [
      {
        "title": "Правила степеней",
        "text": "При умножении степени складываются, при возведении в степень — умножаются.",
        "example": "a² · a³ = a⁵\n(a²)³ = a⁶\na⁰ = 1"
      },
      {
        "title": "Экспоненциальный рост",
        "text": "y = a · bˣ. Если b > 1 — рост, если 0 < b < 1 — уменьшение.",
        "example": "100 · 2ˣ — удваивается на каждом шаге"
      },
      {
        "title": "Проценты и степени",
        "text": "Рост на r% — множитель (1 + r/100), уменьшение на r% — (1 − r/100).",
        "example": "+5% в год: 1000 · 1.05ᵗ\n−10% в год: 500 · 0.9ᵗ"
      }
    ],
    "practice": [
      {
        "id": "m10-p1",
        "question": "Which expression is equivalent to x³ · x⁴?",
        "choices": [
          "x⁷",
          "x¹²",
          "2x⁷",
          "x"
        ],
        "answer": 0,
        "explanation": "При умножении степени складываются: 3 + 4 = 7.",
        "steps": [
          "Основания одинаковые — складываем показатели",
          "3 + 4 = 7",
          "x⁷"
        ]
      },
      {
        "id": "m10-p2",
        "question": "A colony of bacteria starts with 50 bacteria and doubles every hour. How many bacteria are there after 3 hours?",
        "choices": [
          "400",
          "300",
          "150",
          "200"
        ],
        "answer": 0,
        "explanation": "50 · 2³ = 400.",
        "steps": [
          "Каждый час умножаем на 2",
          "Через 3 часа: 50 · 2 · 2 · 2",
          "50 · 8 = 400"
        ]
      },
      {
        "id": "m10-p3",
        "question": "A quantity starts at 500 and decreases by 10% each year. Which function models the quantity after t years?",
        "choices": [
          "f(t) = 500(0.9)ᵗ",
          "f(t) = 500(1.1)ᵗ",
          "f(t) = 500 − 0.1t",
          "f(t) = 0.9(500)ᵗ"
        ],
        "answer": 0,
        "explanation": "Уменьшение на 10% — каждый год остаётся 90%: множитель 0.9.",
        "steps": [
          "Старт: 500",
          "−10% в год: остаётся 0.9",
          "f(t) = 500(0.9)ᵗ"
        ]
      },
      {
        "id": "m10-p4",
        "question": "What is the value of (2³)² ÷ 2⁴?",
        "choices": [
          "4",
          "2",
          "8",
          "16"
        ],
        "answer": 0,
        "explanation": "(2³)² = 2⁶, 2⁶ ÷ 2⁴ = 2² = 4.",
        "steps": [
          "(2³)² = 2⁶ (показатели умножаются)",
          "При делении показатели вычитаются: 6 − 4 = 2",
          "2² = 4"
        ]
      }
    ],
    "test": [
      {
        "id": "m10-t1",
        "question": "Which expression is equivalent to (3x²)²?",
        "choices": [
          "9x⁴",
          "6x⁴",
          "9x²",
          "3x⁴"
        ],
        "answer": 0,
        "explanation": "В квадрат возводится и 3, и x²: 9x⁴.",
        "steps": [
          "(3x²)² = 3² · (x²)²",
          "3² = 9, (x²)² = x⁴",
          "9x⁴"
        ]
      },
      {
        "id": "m10-t2",
        "question": "A savings account starts with $1,000 and grows by 5% each year. Which expression gives the amount after t years?",
        "choices": [
          "1,000(1.05)ᵗ",
          "1,000(0.05)ᵗ",
          "1,000 + 1.05t",
          "1,000(1.5)ᵗ"
        ],
        "answer": 0,
        "explanation": "Рост на 5% — множитель 1.05 каждый год.",
        "steps": [
          "Старт: 1,000",
          "+5% в год: множитель 1 + 0.05 = 1.05",
          "1,000(1.05)ᵗ"
        ]
      }
    ]
  },
  {
    "id": "m11",
    "title": "Функции и их графики",
    "grade": "9–11 класс",
    "stage": 2,
    "cards": [
      {
        "title": "Запись f(x)",
        "text": "f(x) — правило, которое превращает x в число. f(2) — подставь 2 вместо x.",
        "example": "f(x) = x² + 1\nf(2) = 4 + 1 = 5"
      },
      {
        "title": "График",
        "text": "f(a) = b означает, что точка (a, b) лежит на графике. Нули функции — точки, где график пересекает ось x."
      },
      {
        "title": "Сдвиги графика",
        "text": "f(x) + k — сдвиг вверх на k. f(x − h) — сдвиг вправо на h.",
        "example": "y = x² → y = (x − 3)² + 2\nвершина сдвинулась в (3, 2)"
      }
    ],
    "practice": [
      {
        "id": "m11-p1",
        "question": "If g(x) = x² − 3x, what is the value of g(4)?",
        "choices": [
          "4",
          "−4",
          "28",
          "16"
        ],
        "answer": 0,
        "explanation": "16 − 12 = 4.",
        "steps": [
          "Подставь x = 4",
          "4² − 3 · 4 = 16 − 12",
          "= 4"
        ]
      },
      {
        "id": "m11-p2",
        "question": "If f(x) = 2x + 1, what is the value of f(f(1))?",
        "choices": [
          "7",
          "3",
          "5",
          "9"
        ],
        "answer": 0,
        "explanation": "f(1) = 3, f(3) = 7.",
        "steps": [
          "Сначала внутреннее: f(1) = 2 · 1 + 1 = 3",
          "Теперь f(3) = 2 · 3 + 1",
          "= 7"
        ]
      },
      {
        "id": "m11-p3",
        "question": "The graph of y = x² is shifted 4 units to the right. Which equation represents the new graph?",
        "choices": [
          "y = (x − 4)²",
          "y = (x + 4)²",
          "y = x² + 4",
          "y = x² − 4"
        ],
        "answer": 0,
        "explanation": "Сдвиг вправо на 4 — вместо x пишем (x − 4).",
        "steps": [
          "Сдвиг вправо на h: f(x − h)",
          "h = 4",
          "y = (x − 4)²"
        ]
      },
      {
        "id": "m11-p4",
        "question": "What are the x-intercepts of the graph of h(x) = (x − 2)(x + 5)?",
        "choices": [
          "2 and −5",
          "−2 and 5",
          "2 and 5",
          "−10"
        ],
        "answer": 0,
        "explanation": "h(x) = 0, когда x − 2 = 0 или x + 5 = 0.",
        "steps": [
          "На оси x значение функции равно 0",
          "(x − 2)(x + 5) = 0",
          "x = 2 или x = −5"
        ]
      }
    ],
    "test": [
      {
        "id": "m11-t1",
        "question": "If f(x) = 3x − 2 and f(a) = 13, what is the value of a?",
        "choices": [
          "5",
          "37",
          "11",
          "15"
        ],
        "answer": 0,
        "explanation": "3a − 2 = 13, 3a = 15, a = 5.",
        "steps": [
          "f(a) = 3a − 2 = 13",
          "3a = 15",
          "a = 5"
        ]
      },
      {
        "id": "m11-t2",
        "question": "The graph of y = |x| is shifted down 3 units. Which point lies on the new graph?",
        "choices": [
          "(0, −3)",
          "(0, 3)",
          "(2, 1)",
          "(1, 4)"
        ],
        "answer": 0,
        "explanation": "Новый график: y = |x| − 3. При x = 0 получаем −3.",
        "steps": [
          "Сдвиг вниз на 3: y = |x| − 3",
          "Проверь x = 0: y = 0 − 3 = −3",
          "Точка (0, −3) лежит на графике"
        ]
      }
    ]
  },
  {
    "id": "m12",
    "title": "Тригонометрия и объёмы",
    "grade": "10–11 класс",
    "stage": 2,
    "cards": [
      {
        "title": "SOH CAH TOA",
        "text": "В прямоугольном треугольнике: sin = противолежащий ÷ гипотенуза, cos = прилежащий ÷ гипотенуза, tan = противолежащий ÷ прилежащий.",
        "example": "Катеты 3 и 4, гипотенуза 5:\nsin A = 3/5, если против угла A лежит 3"
      },
      {
        "title": "Объём",
        "text": "Коробка: V = длина · ширина · высота. Цилиндр: V = πr²h.",
        "example": "Цилиндр r = 2, h = 5: V = 20π"
      },
      {
        "title": "Особые треугольники",
        "text": "45°-45°-90°: стороны x, x, x√2. 30°-60°-90°: стороны x, x√3, 2x.",
        "example": "Катеты 5 и 5 → гипотенуза 5√2"
      }
    ],
    "practice": [
      {
        "id": "m12-p1",
        "question": "In right triangle ABC, angle C measures 90°. The side opposite angle A has length 8, and the hypotenuse has length 17. What is sin A?",
        "choices": [
          "8/17",
          "15/17",
          "8/15",
          "17/8"
        ],
        "answer": 0,
        "explanation": "sin = противолежащий ÷ гипотенуза = 8/17.",
        "steps": [
          "sin A = противолежащий катет ÷ гипотенуза",
          "Противолежащий: 8, гипотенуза: 17",
          "sin A = 8/17"
        ]
      },
      {
        "id": "m12-p2",
        "question": "A rectangular box is 4 cm long, 3 cm wide, and 5 cm tall. What is the volume of the box?",
        "choices": [
          "60 cm³",
          "12 cm³",
          "47 cm³",
          "94 cm³"
        ],
        "answer": 0,
        "explanation": "4 · 3 · 5 = 60. 94 — это площадь поверхности, частая ловушка.",
        "steps": [
          "V = длина · ширина · высота",
          "4 · 3 · 5",
          "= 60 cm³"
        ]
      },
      {
        "id": "m12-p3",
        "question": "A cylinder has a radius of 3 and a height of 4. What is the volume of the cylinder?",
        "choices": [
          "36π",
          "12π",
          "24π",
          "48π"
        ],
        "answer": 0,
        "explanation": "πr²h = π · 9 · 4 = 36π.",
        "steps": [
          "V = πr²h",
          "r² = 9",
          "V = π · 9 · 4 = 36π"
        ]
      },
      {
        "id": "m12-p4",
        "question": "In a 45°-45°-90° triangle, each leg has length 6. What is the length of the hypotenuse?",
        "choices": [
          "6√2",
          "12",
          "6√3",
          "3√2"
        ],
        "answer": 0,
        "explanation": "Гипотенуза = катет · √2.",
        "steps": [
          "В треугольнике 45-45-90 гипотенуза = x√2",
          "x = 6",
          "Гипотенуза = 6√2"
        ]
      }
    ],
    "test": [
      {
        "id": "m12-t1",
        "question": "In right triangle PQR, angle R measures 90°, PR = 5, QR = 12, and PQ = 13. What is tan P?",
        "choices": [
          "12/5",
          "5/12",
          "12/13",
          "5/13"
        ],
        "answer": 0,
        "explanation": "Против угла P лежит QR = 12, прилежащий катет PR = 5.",
        "steps": [
          "tan P = противолежащий ÷ прилежащий",
          "Противолежащий углу P: QR = 12; прилежащий: PR = 5",
          "tan P = 12/5"
        ]
      },
      {
        "id": "m12-t2",
        "question": "In a 30°-60°-90° triangle, the shortest side has length 7. What is the length of the hypotenuse?",
        "choices": [
          "14",
          "7√3",
          "7√2",
          "21"
        ],
        "answer": 0,
        "explanation": "Гипотенуза в 2 раза длиннее короткого катета.",
        "steps": [
          "Стороны 30-60-90: x, x√3, 2x",
          "Короткая сторона x = 7",
          "Гипотенуза 2x = 14"
        ]
      }
    ]
  },
  {
    "id": "m13",
    "title": "Окружности в координатах",
    "grade": "11 класс",
    "stage": 3,
    "comingSoon": true,
    "cards": [],
    "practice": [],
    "test": []
  },
  {
    "id": "m14",
    "title": "Сложные текстовые задачи",
    "grade": "11 класс",
    "stage": 3,
    "comingSoon": true,
    "cards": [],
    "practice": [],
    "test": []
  }
]
