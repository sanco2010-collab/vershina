import type { Question } from '../../lib/types'
import { build, frac, num, options, type Template } from './util'

/*
 * Генераторы заданий по математике. Каждый шаблон даёт много вариантов с разными числами,
 * ответ и решение вычисляются, а не пишутся вручную, поэтому ошибок в ответах нет.
 * Все формулировки оригинальные, в стиле SAT. Объяснения на русском.
 */

const sg = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`)
/** ax + b в записи SAT: 3x - 5, x + 2, -x */
const lin = (a: number, b: number, v = 'x') => {
  const ax = a === 1 ? v : a === -1 ? `-${v}` : `${a}${v}`
  return b === 0 ? ax : `${ax} ${sg(b)}`
}

// ---------- m1: дроби и проценты ----------
const m1: Template[] = [
  r => {
    const p = r.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 60, 75])
    const n = r.int(2, 24) * 20
    const ans = (p * n) / 100
    return {
      question: `What is ${p}% of ${n}?`,
      ...options(num(ans), [num(ans * 10), num(n - ans), num(ans / 10), num(p + n / 10)]),
      explanation: `${p}% = ${num(p / 100)}. ${num(p / 100)} × ${n} = ${num(ans)}.`,
      steps: [`Переведи процент в десятичную дробь: ${p}% = ${num(p / 100)}`, `Умножь: ${num(p / 100)} × ${n} = ${num(ans)}`],
      diff: 1,
    }
  },
  r => {
    const price = r.int(4, 30) * 10
    const p = r.pick([10, 20, 25, 30, 40, 15])
    const up = r.next() < 0.5
    const change = (price * p) / 100
    const ans = up ? price + change : price - change
    const item = r.pick(['A backpack', 'A pair of shoes', 'A bicycle helmet', 'A desk lamp', 'A jacket'])
    return {
      question: `${item} costs $${price}. Its price is ${up ? 'increased' : 'decreased'} by ${p}%. What is the new price, in dollars?`,
      ...options(num(ans), [num(up ? price - change : price + change), num(change), num(price + (up ? p : -p))]),
      explanation: `${p}% от ${price} = ${num(change)}. ${up ? 'Наценка: прибавляем' : 'Скидка: вычитаем'}: ${price} ${up ? '+' : '−'} ${num(change)} = ${num(ans)}.`,
      steps: [`Найди ${p}% от цены: ${num(p / 100)} × ${price} = ${num(change)}`, `${up ? 'Increased — прибавь' : 'Decreased — вычти'}: ${price} ${up ? '+' : '−'} ${num(change)} = ${num(ans)}`],
      diff: 2,
    }
  },
  r => {
    const b1 = r.pick([2, 3, 4, 5, 6, 8])
    let b2 = r.pick([3, 4, 5, 6, 8, 10, 12])
    if (b2 === b1) b2 = b1 * 2
    const a1 = r.int(1, b1 - 1)
    const a2 = r.int(1, b2 - 1)
    const num_ = a1 * b2 + a2 * b1
    const den = b1 * b2
    return {
      question: `What is the value of ${a1}/${b1} + ${a2}/${b2}?`,
      ...options(frac(num_, den), [frac(a1 + a2, b1 + b2), frac(a1 * a2, den), frac(a1 + a2, den)]),
      explanation: `Общий знаменатель ${den}: ${a1}/${b1} = ${a1 * b2}/${den}, ${a2}/${b2} = ${a2 * b1}/${den}. Сумма ${num_}/${den} = ${frac(num_, den)}.`,
      steps: [`Приведи к общему знаменателю ${den}`, `${a1 * b2}/${den} + ${a2 * b1}/${den} = ${num_}/${den}`, `Сократи: ${frac(num_, den)}`],
      diff: 1,
    }
  },
  r => {
    const whole = r.int(3, 12) * 20
    const part = (whole * r.pick([15, 20, 25, 35, 40, 45, 60, 65])) / 100
    const ans = (part / whole) * 100
    const what = r.pick(['students in a club', 'books on a shelf', 'trees in a park', 'tickets sold'])
    return {
      question: `Of the ${whole} ${what}, ${num(part)} are in the first group. What percent of the ${what.split(' ')[0]} are in the first group?`,
      ...options(`${num(ans)}%`, [`${num(100 - ans)}%`, `${num(part)}%`, `${num(ans / 10)}%`]),
      explanation: `Доля = часть / целое = ${num(part)} / ${whole} = ${num(ans / 100)} = ${num(ans)}%.`,
      steps: [`Часть делим на целое: ${num(part)} ÷ ${whole} = ${num(ans / 100)}`, `Умножь на 100: ${num(ans)}%`],
      diff: 2,
    }
  },
]

// ---------- m2: уравнения с одной переменной ----------
const m2: Template[] = [
  r => {
    const a = r.int(2, 9)
    const x = r.int(-6, 12)
    const b = r.int(-15, 20)
    const c = a * x + b
    return {
      question: `If ${lin(a, b)} = ${c}, what is the value of x?`,
      ...options(x, [x + 2, (c + b) / a === x ? x - 1 : num((c + b) / a), c - b]),
      explanation: `${a}x = ${c} ${b >= 0 ? '−' : '+'} ${Math.abs(b)} = ${c - b}, x = ${c - b} ÷ ${a} = ${x}.`,
      steps: [`Перенеси ${b} вправо: ${a}x = ${c - b}`, `Раздели на ${a}: x = ${x}`],
      diff: 1,
    }
  },
  r => {
    const a = r.int(2, 6)
    const x = r.int(-5, 9)
    const b = r.int(-6, 8) || 3
    const c = a * (x + b)
    return {
      question: `What value of x satisfies the equation ${a}(x ${sg(b)}) = ${c}?`,
      ...options(x, [c / a, x + b, x - b === x ? x + 1 : x - b]),
      explanation: `Раздели обе части на ${a}: x ${sg(b)} = ${c / a}. Значит x = ${x}.`,
      steps: [`${a}(x ${sg(b)}) = ${c} → x ${sg(b)} = ${c / a}`, `x = ${c / a} ${b >= 0 ? '−' : '+'} ${Math.abs(b)} = ${x}`],
      diff: 2,
    }
  },
  r => {
    let a = r.int(3, 9)
    let c = r.int(1, 8)
    if (a === c) a += 2
    const x = r.int(-6, 10)
    const b = r.int(-12, 12)
    const d = (a - c) * x + b
    return {
      question: `If ${lin(a, b)} = ${lin(c, d)}, what is the value of x?`,
      ...options(x, [x + 1, -x === x ? 2 : -x, num((d - b) / (a + c))]),
      explanation: `${a}x − ${c}x = ${d} − (${b}) → ${a - c}x = ${d - b} → x = ${x}.`,
      steps: [`Собери x слева, числа справа: ${a - c}x = ${d - b}`, `x = ${d - b} ÷ ${a - c} = ${x}`],
      diff: 2,
    }
  },
  r => {
    const k = r.int(2, 5)
    const x = r.int(1, 9)
    const b = r.int(1, 9)
    const val = k * x + b
    return {
      question: `If ${k}x + ${b} = ${val}, what is the value of ${2 * k}x + ${2 * b}?`,
      ...options(2 * val, [val, x, 2 * val - b]),
      explanation: `${2 * k}x + ${2 * b} = 2(${k}x + ${b}) = 2 × ${val} = ${2 * val}. Находить x не обязательно.`,
      steps: [`Заметь: ${2 * k}x + ${2 * b} — это удвоенное ${k}x + ${b}`, `2 × ${val} = ${2 * val}`],
      diff: 3,
    }
  },
]

// ---------- m3: линейные функции и графики ----------
const m3: Template[] = [
  r => {
    const x1 = r.int(-5, 4)
    const y1 = r.int(-6, 6)
    const run = r.pick([1, 2, 3, 4])
    const m = r.pick([-3, -2, -1, 1, 2, 3, 4])
    const x2 = x1 + run
    const y2 = y1 + m * run
    return {
      question: `What is the slope of the line that passes through the points (${x1}, ${y1}) and (${x2}, ${y2})?`,
      ...options(m, [-m, frac(run, m * run), m * run]),
      explanation: `Наклон = (y₂ − y₁)/(x₂ − x₁) = (${y2} − ${y1})/(${x2} − ${x1}) = ${m * run}/${run} = ${m}.`,
      steps: ['Формула наклона: (y₂ − y₁) / (x₂ − x₁)', `(${y2 - y1}) / (${run}) = ${m}`],
      diff: 1,
    }
  },
  r => {
    const m = r.int(-4, 6) || 2
    const b = r.int(-9, 9)
    const k = r.int(-4, 6)
    const v = m * k + b
    return {
      question: `The function f is defined by f(x) = ${lin(m, b)}. What is the value of f(${k})?`,
      ...options(v, [m * k - b, m + k + b, v + m]),
      explanation: `Подставь x = ${k}: ${m} × ${k} ${sg(b)} = ${v}.`,
      steps: [`f(${k}) = ${m}·(${k}) ${sg(b)}`, `= ${m * k} ${sg(b)} = ${v}`],
      diff: 1,
    }
  },
  r => {
    const a = r.pick([2, 3, 4, 5, 6])
    const bco = r.pick([2, 3, 4, 6])
    const c = r.int(1, 8) * bco
    return {
      question: `The line ${a}x + ${bco}y = ${c} is graphed in the xy-plane. What is the y-coordinate of its y-intercept?`,
      ...options(frac(c, bco), [frac(c, a), c, frac(-a, bco)]),
      explanation: `На оси y значение x = 0: ${bco}y = ${c}, y = ${frac(c, bco)}.`,
      steps: ['Точка пересечения с осью y: подставь x = 0', `${bco}y = ${c} → y = ${frac(c, bco)}`],
      diff: 2,
    }
  },
  r => {
    const fee = r.int(2, 9) * 5
    const rate = r.int(3, 12)
    const h = r.int(2, 9)
    const total = fee + rate * h
    const what = r.pick(['bike', 'kayak', 'scooter', 'camera'])
    return {
      question: `A shop charges a fixed fee of $${fee} plus $${rate} per hour to rent a ${what}. Which equation gives the total cost C, in dollars, for renting it for h hours, and what is C when h = ${h}?`,
      ...options(`C = ${rate}h + ${fee}; ${total}`, [`C = ${fee}h + ${rate}; ${fee * h + rate}`, `C = ${rate + fee}h; ${(rate + fee) * h}`, `C = ${rate}h + ${fee}; ${rate * h}`]),
      explanation: `Фиксированная часть ${fee}, за каждый час ${rate}: C = ${rate}h + ${fee}. При h = ${h}: ${rate}·${h} + ${fee} = ${total}.`,
      steps: ['Постоянная плата — это свободный член, плата за час — коэффициент при h', `C = ${rate}h + ${fee}`, `C(${h}) = ${total}`],
      diff: 2,
    }
  },
]

// ---------- m4: отношения, скорость, данные ----------
const m4: Template[] = [
  r => {
    const a = r.int(2, 7)
    const b = r.int(2, 9)
    const k = r.int(3, 9)
    const total = (a + b) * k
    return {
      question: `In a class, the ratio of students who walk to school to students who ride the bus is ${a}:${b}. If there are ${total} students in the class, how many ride the bus?`,
      ...options(b * k, [a * k, total - a, b * (k + 1)]),
      explanation: `Всего частей ${a + b}, одна часть = ${total} ÷ ${a + b} = ${k}. На автобусе: ${b} × ${k} = ${b * k}.`,
      steps: [`Частей всего: ${a} + ${b} = ${a + b}`, `Одна часть: ${total} ÷ ${a + b} = ${k}`, `Автобус: ${b} × ${k} = ${b * k}`],
      diff: 1,
    }
  },
  r => {
    const speed = r.int(4, 15) * 5
    const t1 = r.int(2, 5)
    const t2 = r.int(6, 10)
    return {
      question: `A train travels ${speed * t1} miles in ${t1} hours at a constant speed. At this speed, how many miles will it travel in ${t2} hours?`,
      ...options(speed * t2, [speed * t1 + t2, speed * (t2 - t1), speed]),
      explanation: `Скорость = ${speed * t1} ÷ ${t1} = ${speed} миль в час. За ${t2} ч: ${speed} × ${t2} = ${speed * t2}.`,
      steps: [`Найди скорость: ${speed * t1} ÷ ${t1} = ${speed}`, `Умножь на время: ${speed} × ${t2} = ${speed * t2}`],
      diff: 1,
    }
  },
  r => {
    const n = 5
    const vals = Array.from({ length: n }, () => r.int(2, 20))
    const sum = vals.reduce((a, b) => a + b, 0)
    const fix = (n - (sum % n)) % n
    vals[n - 1] += fix
    const s = sum + fix
    const mean = s / n
    const sorted = [...vals].sort((a, b) => a - b)
    return {
      question: `What is the mean of the data set ${vals.join(', ')}?`,
      ...options(mean, [sorted[2], s, Math.max(...vals) - Math.min(...vals)]),
      explanation: `Сумма ${s}, чисел ${n}. Среднее = ${s} ÷ ${n} = ${mean}.`,
      steps: [`Сложи все числа: ${vals.join(' + ')} = ${s}`, `Раздели на количество: ${s} ÷ ${n} = ${mean}`],
      diff: 1,
    }
  },
  r => {
    const vals = Array.from({ length: 7 }, () => r.int(1, 30))
    const sorted = [...vals].sort((a, b) => a - b)
    const med = sorted[3]
    const mean = vals.reduce((a, b) => a + b, 0) / 7
    return {
      question: `The data set ${vals.join(', ')} has 7 values. What is the median of the data set?`,
      ...options(med, [vals[3], num(Math.round(mean * 10) / 10), sorted[2]]),
      explanation: `Упорядочим: ${sorted.join(', ')}. Медиана — 4-е число: ${med}.`,
      steps: ['Расставь числа по возрастанию', `${sorted.join(', ')}`, `Середина (4-е из 7): ${med}`],
      diff: 2,
    }
  },
]

// ---------- m5: квадратные уравнения ----------
const m5: Template[] = [
  r => {
    const p = r.int(-7, 7)
    let q = r.int(-7, 7)
    if (q === p) q = p + 3
    return {
      question: `What is the sum of the solutions to (x ${sg(-p)})(x ${sg(-q)}) = 0?`,
      ...options(p + q, [-(p + q), p * q, Math.abs(p) + Math.abs(q) === Math.abs(p + q) ? p + q + 2 : Math.abs(p) + Math.abs(q)]),
      explanation: `Произведение равно 0, если один из множителей 0: x = ${p} или x = ${q}. Сумма ${p + q}.`,
      steps: [`x ${sg(-p)} = 0 → x = ${p}`, `x ${sg(-q)} = 0 → x = ${q}`, `${p} + ${q} = ${p + q}`],
      diff: 1,
    }
  },
  r => {
    const k = r.int(2, 12)
    const c = r.int(1, 9)
    return {
      question: `What is the positive solution to x² - ${c} = ${k * k - c}?`,
      ...options(k, [k * k, k * 2, k + 1]),
      explanation: `x² = ${k * k - c} + ${c} = ${k * k}, x = ±${k}. Положительное: ${k}.`,
      steps: [`Перенеси ${c}: x² = ${k * k}`, `x = √${k * k} = ${k} (или −${k})`],
      diff: 1,
    }
  },
  r => {
    const p = r.int(-6, 6)
    let q = r.int(-6, 6)
    if (q === p) q = p + 2
    const b = -(p + q)
    const c = p * q
    const vx = (p + q) / 2
    return {
      question: `The graph of y = x² ${sg(b)}x ${sg(c)} is a parabola. What is the x-coordinate of its vertex?`,
      ...options(num(vx), [num(-vx), num(b), num(c)]),
      explanation: `Вершина: x = −b/(2a) = ${-b}/2 = ${num(vx)}. Это середина между корнями ${p} и ${q}.`,
      steps: ['Формула вершины: x = −b / (2a)', `a = 1, b = ${b}: x = ${-b}/2 = ${num(vx)}`],
      diff: 2,
    }
  },
  r => {
    const p = r.int(1, 7)
    const q = r.int(1, 7) + p
    const b = -(p + q)
    const c = p * q
    return {
      question: `If x² ${sg(b)}x ${sg(c)} = 0 and x > ${p}, what is the value of x?`,
      ...options(q, [p, -q, c]),
      explanation: `Разложим: (x − ${p})(x − ${q}) = 0 (числа дают в произведении ${c}, в сумме ${-b}). Корни ${p} и ${q}; больше ${p} — это ${q}.`,
      steps: [`Ищем два числа: произведение ${c}, сумма ${-b} → ${p} и ${q}`, `(x − ${p})(x − ${q}) = 0`, `x > ${p}, значит x = ${q}`],
      diff: 3,
    }
  },
]

// ---------- m6: треугольники и окружности ----------
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20], [20, 21, 29]]
const m6: Template[] = [
  r => {
    const [a, b, c] = r.pick(TRIPLES)
    return {
      question: `A right triangle has legs of length ${a} and ${b}. What is the length of the hypotenuse?`,
      ...options(c, [a + b, c + 1, Math.round(Math.sqrt(a * b))]),
      explanation: `По теореме Пифагора: c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, c = ${c}.`,
      steps: ['c² = a² + b²', `${a * a} + ${b * b} = ${c * c}`, `c = √${c * c} = ${c}`],
      diff: 1,
    }
  },
  r => {
    const x = r.int(25, 80)
    const y = r.int(20, 150 - x)
    const z = 180 - x - y
    return {
      question: `In triangle ABC, the measure of angle A is ${x}° and the measure of angle B is ${y}°. What is the measure, in degrees, of angle C?`,
      ...options(z, [360 - x - y, x + y, 90 - Math.abs(x - y) > 0 ? 90 - Math.abs(x - y) : z + 10]),
      explanation: `Сумма углов треугольника 180°: 180 − ${x} − ${y} = ${z}.`,
      steps: ['Сумма углов треугольника 180°', `180 − ${x} − ${y} = ${z}`],
      diff: 1,
    }
  },
  r => {
    const rad = r.int(2, 12)
    const ask = r.next() < 0.5 ? 'area' : 'circumference'
    const ans = ask === 'area' ? `${rad * rad}π` : `${2 * rad}π`
    return {
      question: `A circle has a radius of ${rad}. What is the ${ask} of the circle?`,
      ...options(ans, ask === 'area' ? [`${2 * rad}π`, `${rad}π`, `${4 * rad * rad}π`] : [`${rad * rad}π`, `${rad}π`, `${4 * rad}π`]),
      explanation: ask === 'area' ? `Площадь πr² = π · ${rad}² = ${rad * rad}π.` : `Длина окружности 2πr = 2π · ${rad} = ${2 * rad}π.`,
      steps: ask === 'area' ? ['Площадь круга: A = πr²', `A = π · ${rad * rad} = ${ans}`] : ['Длина окружности: C = 2πr', `C = 2π · ${rad} = ${ans}`],
      diff: 1,
    }
  },
  r => {
    const [a, b, c] = r.pick(TRIPLES)
    const k = r.int(2, 4)
    return {
      question: `Triangles PQR and STU are similar. The sides of PQR are ${a}, ${b}, and ${c}. The shortest side of STU is ${a * k}. What is the longest side of STU?`,
      ...options(c * k, [c + a * k - a, c * (k + 1), b * k]),
      explanation: `Коэффициент подобия ${a * k}/${a} = ${k}. Самая длинная сторона: ${c} × ${k} = ${c * k}.`,
      steps: [`Коэффициент: ${a * k} ÷ ${a} = ${k}`, `Длинная сторона: ${c} × ${k} = ${c * k}`],
      diff: 2,
    }
  },
]

// ---------- m7: системы уравнений ----------
const m7: Template[] = [
  r => {
    const x = r.int(-5, 12)
    const y = r.int(-5, 12)
    return {
      question: `If x + y = ${x + y} and x - y = ${x - y}, what is the value of x?`,
      ...options(x, [y, x + y, x - y === x ? x + 2 : x - y]),
      explanation: `Сложим уравнения: 2x = ${2 * x}, x = ${x}.`,
      steps: [`(x + y) + (x − y) = ${x + y} + (${x - y})`, `2x = ${2 * x} → x = ${x}`],
      diff: 1,
    }
  },
  r => {
    const x = r.int(1, 8)
    const y = r.int(1, 8)
    const a = r.int(2, 4)
    const b = r.int(1, 3)
    return {
      question: `What is the solution (x, y) to the system: ${a}x + y = ${a * x + y} and x + ${b}y = ${x + b * y}?`,
      ...options(`(${x}, ${y})`, [`(${y}, ${x})`, `(${x + 1}, ${y - 1})`, `(${x}, ${y + 1})`]),
      explanation: `Из первого: y = ${a * x + y} − ${a}x. Подставим во второе и получим x = ${x}, затем y = ${y}. Проверка: ${a}·${x} + ${y} = ${a * x + y}.`,
      steps: [`Вырази y из первого: y = ${a * x + y} − ${a}x`, `Подставь во второе и найди x = ${x}`, `y = ${a * x + y} − ${a * x} = ${y}`],
      diff: 2,
    }
  },
  r => {
    const pa = r.int(3, 8)
    const pc = r.int(pa + 2, pa + 8)
    const na = r.int(10, 40)
    const nc = r.int(10, 40)
    const total = na + nc
    const money = na * pa + nc * pc
    return {
      question: `A theater sold ${total} tickets for a total of $${money}. Student tickets cost $${pa} and adult tickets cost $${pc}. How many adult tickets were sold?`,
      ...options(nc, [na, Math.round(money / pc), total - Math.round(money / (pa + pc))]),
      explanation: `Пусть a — взрослые, s — студенческие: s + a = ${total}, ${pa}s + ${pc}a = ${money}. Подставим s = ${total} − a: ${pa * total} + ${pc - pa}a = ${money} → a = ${nc}.`,
      steps: [`s + a = ${total}; ${pa}s + ${pc}a = ${money}`, `${pa}(${total} − a) + ${pc}a = ${money}`, `${pc - pa}a = ${money - pa * total} → a = ${nc}`],
      diff: 3,
    }
  },
  r => {
    const m = r.int(1, 5)
    const b1 = r.int(-6, 6)
    let b2 = r.int(-6, 6)
    if (b2 === b1) b2 = b1 + 3
    return {
      question: `How many solutions does the system y = ${lin(m, b1)} and y = ${lin(m, b2)} have?`,
      ...options('Zero', ['Exactly one', 'Exactly two', 'Infinitely many']),
      explanation: `Наклоны одинаковые (${m}), а свободные члены разные (${b1} и ${b2}): прямые параллельны и не пересекаются.`,
      steps: ['Сравни наклоны: оба ' + m, 'Свободные члены разные → прямые параллельны', 'Решений нет'],
      diff: 2,
    }
  },
]

// ---------- m8: неравенства ----------
const m8: Template[] = [
  r => {
    const a = r.int(2, 7)
    const b = r.int(-10, 10)
    const k = r.int(-4, 8)
    const c = a * k + b
    return {
      question: `Which of the following describes all solutions to ${lin(a, b)} > ${c}?`,
      ...options(`x > ${k}`, [`x < ${k}`, `x > ${num((c + b) / a)}`, `x > ${c - b}`]),
      explanation: `${a}x > ${c} − (${b}) = ${c - b}, x > ${k}. Делим на положительное число — знак не меняется.`,
      steps: [`${a}x > ${c - b}`, `x > ${c - b} ÷ ${a} = ${k}`],
      diff: 1,
    }
  },
  r => {
    const a = r.int(2, 6)
    const k = r.int(-5, 6)
    const c = -a * k
    return {
      question: `What is the solution to -${a}x ≥ ${c}?`,
      ...options(`x ≤ ${k}`, [`x ≥ ${k}`, `x ≤ ${-k === k ? k + 1 : -k}`, `x ≥ ${-k === k ? k - 1 : -k}`]),
      explanation: `Делим на −${a}: при делении на отрицательное число знак неравенства меняется. x ≤ ${k}.`,
      steps: [`Раздели обе части на −${a}`, 'Знак ≥ меняется на ≤', `x ≤ ${k}`],
      diff: 2,
    }
  },
  r => {
    const per = r.int(3, 9)
    const budget = r.int(40, 120)
    const fee = r.int(5, 15)
    const ans = Math.floor((budget - fee) / per)
    return {
      question: `Mira has $${budget} to spend at a fair. Entry costs $${fee}, and each ride costs $${per}. What is the greatest number of rides she can take?`,
      ...options(ans, [ans + 1, Math.floor(budget / per), ans - 1]),
      explanation: `${fee} + ${per}r ≤ ${budget} → r ≤ ${num((budget - fee) / per)}. Целое число аттракционов: ${ans}.`,
      steps: [`Неравенство: ${fee} + ${per}r ≤ ${budget}`, `r ≤ ${budget - fee} ÷ ${per} ≈ ${num(Math.round(((budget - fee) / per) * 100) / 100)}`, `Наибольшее целое: ${ans}`],
      diff: 2,
    }
  },
]

// ---------- m9: вероятность и проценты ----------
const m9: Template[] = [
  r => {
    const red = r.int(2, 12)
    const blue = r.int(2, 12)
    const green = r.int(1, 10)
    const t = red + blue + green
    return {
      question: `A bag contains ${red} red, ${blue} blue, and ${green} green marbles. If one marble is chosen at random, what is the probability that it is blue?`,
      ...options(frac(blue, t), [frac(blue, red + green), frac(red, t), frac(1, 3)]),
      explanation: `Благоприятных ${blue}, всего ${t}. P = ${blue}/${t} = ${frac(blue, t)}.`,
      steps: [`Всего шаров: ${red} + ${blue} + ${green} = ${t}`, `Синих: ${blue}`, `P = ${frac(blue, t)}`],
      diff: 1,
    }
  },
  r => {
    const p1 = r.pick([10, 20, 25, 50])
    const p2 = r.pick([10, 20, 25, 50])
    const base = 100 * r.int(2, 8)
    const after = base * (1 + p1 / 100) * (1 - p2 / 100)
    return {
      question: `A price of $${base} is increased by ${p1}% and then the new price is decreased by ${p2}%. What is the final price, in dollars?`,
      ...options(num(after), [num(base * (1 + (p1 - p2) / 100)), num(base * (1 + p1 / 100)), num(base * (1 - p2 / 100))]),
      explanation: `${base} × ${num(1 + p1 / 100)} = ${num(base * (1 + p1 / 100))}; затем × ${num(1 - p2 / 100)} = ${num(after)}. Проценты нельзя просто сложить.`,
      steps: [`Рост на ${p1}%: умножь на ${num(1 + p1 / 100)}`, `Снижение на ${p2}%: умножь на ${num(1 - p2 / 100)}`, `${num(after)}`],
      diff: 3,
    }
  },
  r => {
    const a = r.int(10, 40)
    const b = r.int(10, 40)
    const c = r.int(5, 30)
    const d = r.int(5, 30)
    const total = a + b + c + d
    return {
      question: `A survey of ${total} students recorded grade and favorite subject: ${a} ninth graders chose math, ${b} ninth graders chose art, ${c} tenth graders chose math, and ${d} tenth graders chose art. If a student who chose math is selected at random, what is the probability that the student is a tenth grader?`,
      ...options(frac(c, a + c), [frac(c, total), frac(c, c + d), frac(a, a + c)]),
      explanation: `Выбираем только из выбравших math: ${a + c} человек. Из них десятиклассников ${c}. P = ${frac(c, a + c)}.`,
      steps: [`Условие «chose math» сужает выборку: ${a} + ${c} = ${a + c}`, `Десятиклассников среди них: ${c}`, `P = ${frac(c, a + c)}`],
      diff: 3,
    }
  },
]

// ---------- m10: степени и рост ----------
const m10: Template[] = [
  r => {
    const a = r.int(2, 9)
    const b = r.int(2, 9)
    const c = r.int(1, Math.min(a + b - 1, 9))
    return {
      question: `Which expression is equivalent to (x^${a} · x^${b}) / x^${c}, for x ≠ 0?`,
      ...options(`x^${a + b - c}`, [`x^${a * b - c}`, `x^${a + b + c}`, `x^${num((a * b) / c)}`]),
      explanation: `При умножении показатели складываются (${a} + ${b} = ${a + b}), при делении вычитаются: ${a + b} − ${c} = ${a + b - c}.`,
      steps: [`x^${a} · x^${b} = x^${a + b}`, `x^${a + b} / x^${c} = x^${a + b - c}`],
      diff: 1,
    }
  },
  r => {
    const p0 = r.int(2, 9) * 100
    const rate = r.pick([2, 3])
    const t = r.int(2, 4)
    const ans = p0 * rate ** t
    return {
      question: `A population of bacteria starts at ${p0} and is multiplied by ${rate} every hour. What will the population be after ${t} hours?`,
      ...options(ans, [p0 * rate * t, p0 + rate * t * 100, p0 * rate ** (t - 1)]),
      explanation: `P = ${p0} · ${rate}^${t} = ${p0} · ${rate ** t} = ${ans}. Рост в разы — это степень, а не умножение на время.`,
      steps: [`Формула: P = P₀ · ${rate}^t`, `${rate}^${t} = ${rate ** t}`, `${p0} · ${rate ** t} = ${ans}`],
      diff: 2,
    }
  },
  r => {
    const p = r.pick([3, 4, 5, 6, 8, 10, 12, 15, 20])
    const up = r.next() < 0.6
    return {
      question: `The value V of an investment after t years is modeled by V = 2000(${num(up ? 1 + p / 100 : 1 - p / 100)})^t. Which statement best describes the model?`,
      ...options(
        `The value ${up ? 'increases' : 'decreases'} by ${p}% each year.`,
        [`The value ${up ? 'increases' : 'decreases'} by $${p} each year.`, `The value ${up ? 'decreases' : 'increases'} by ${p}% each year.`, `The value ${up ? 'increases' : 'decreases'} by ${num(up ? 100 + p : 100 - p)}% each year.`],
      ),
      explanation: `Основание ${num(up ? 1 + p / 100 : 1 - p / 100)} = 1 ${up ? '+' : '−'} ${num(p / 100)}: каждый год значение ${up ? 'растёт' : 'падает'} на ${p}%.`,
      steps: ['Посмотри на основание степени', `${up ? 'Больше' : 'Меньше'} 1 → ${up ? 'рост' : 'спад'}`, `Разница с 1: ${num(p / 100)} = ${p}%`],
      diff: 2,
    }
  },
]

// ---------- m11: функции ----------
const m11: Template[] = [
  r => {
    const a = r.int(2, 5)
    const b = r.int(-5, 5)
    const c = r.int(2, 4)
    const d = r.int(-4, 6)
    const k = r.int(-3, 4)
    const g = c * k + d
    const ans = a * g + b
    return {
      question: `If f(x) = ${lin(a, b)} and g(x) = ${lin(c, d)}, what is the value of f(g(${k}))?`,
      ...options(ans, [c * (a * k + b) + d, a * k + b + g, g]),
      explanation: `Сначала g(${k}) = ${c}·${k} ${sg(d)} = ${g}. Потом f(${g}) = ${a}·${g} ${sg(b)} = ${ans}.`,
      steps: [`Внутренняя функция: g(${k}) = ${g}`, `Внешняя: f(${g}) = ${ans}`],
      diff: 2,
    }
  },
  r => {
    const a = r.int(1, 4)
    const c = r.int(-9, 9)
    const k = r.int(-4, 4) || 2
    const ans = a * k * k + c
    return {
      question: `The function h is defined by h(x) = ${a === 1 ? '' : a}x² ${sg(c)}. What is the value of h(${k})?`,
      ...options(ans, [a * k * 2 + c, -(a * k * k) + c, a * k + c]),
      explanation: `${k}² = ${k * k}; ${a} · ${k * k} ${sg(c)} = ${ans}. Квадрат отрицательного числа положителен.`,
      steps: [`(${k})² = ${k * k}`, `${a} · ${k * k} ${sg(c)} = ${ans}`],
      diff: 1,
    }
  },
  r => {
    const h = r.int(1, 6)
    const v = r.int(1, 6)
    const right = r.next() < 0.5
    const up = r.next() < 0.5
    const sx = right ? `x - ${h}` : `x + ${h}`
    const ans = `${right ? 'right' : 'left'} ${h} and ${up ? 'up' : 'down'} ${v}`
    return {
      question: `The graph of y = f(${sx}) ${up ? '+' : '-'} ${v} is the graph of y = f(x) shifted in which way?`,
      ...options(ans, [`${right ? 'left' : 'right'} ${h} and ${up ? 'up' : 'down'} ${v}`, `${right ? 'right' : 'left'} ${h} and ${up ? 'down' : 'up'} ${v}`, `${up ? 'up' : 'down'} ${h} and ${right ? 'right' : 'left'} ${v}`]),
      explanation: `Внутри скобок знак «наоборот»: x − ${h} сдвигает вправо, x + ${h} — влево. Снаружи прибавка сдвигает вверх, вычитание — вниз.`,
      steps: [`f(${sx}) → сдвиг ${right ? 'вправо' : 'влево'} на ${h}`, `${up ? '+' : '−'} ${v} → сдвиг ${up ? 'вверх' : 'вниз'} на ${v}`],
      diff: 3,
    }
  },
]

// ---------- m12: тригонометрия и объёмы ----------
const m12: Template[] = [
  r => {
    const [a, b, c] = r.pick(TRIPLES)
    const fn = r.pick(['sin', 'cos', 'tan'] as const)
    const ans = fn === 'sin' ? frac(a, c) : fn === 'cos' ? frac(b, c) : frac(a, b)
    return {
      question: `In right triangle ABC, angle C is the right angle, BC = ${a}, AC = ${b}, and AB = ${c}. What is ${fn} A?`,
      ...options(ans, [fn === 'sin' ? frac(b, c) : frac(a, c), fn === 'tan' ? frac(b, a) : frac(a, b), frac(c, a)]),
      explanation: `Для угла A: противолежащий катет BC = ${a}, прилежащий AC = ${b}, гипотенуза ${c}. ${fn} = ${fn === 'sin' ? 'противолежащий/гипотенуза' : fn === 'cos' ? 'прилежащий/гипотенуза' : 'противолежащий/прилежащий'} = ${ans}.`,
      steps: ['SOH-CAH-TOA: sin = opp/hyp, cos = adj/hyp, tan = opp/adj', `Для A: opp = ${a}, adj = ${b}, hyp = ${c}`, `${fn} A = ${ans}`],
      diff: 2,
    }
  },
  r => {
    const rad = r.int(2, 8)
    const h = r.int(3, 12)
    return {
      question: `A right circular cylinder has a radius of ${rad} and a height of ${h}. What is its volume?`,
      ...options(`${rad * rad * h}π`, [`${2 * rad * h}π`, `${rad * h}π`, `${rad * rad * h * 2}π`]),
      explanation: `V = πr²h = π · ${rad * rad} · ${h} = ${rad * rad * h}π.`,
      steps: ['V = πr²h', `r² = ${rad * rad}`, `${rad * rad} · ${h} = ${rad * rad * h} → ${rad * rad * h}π`],
      diff: 1,
    }
  },
  r => {
    const x = r.pick([20, 25, 30, 35, 40, 50, 55, 60, 65, 70])
    return {
      question: `In a right triangle, sin(x°) = cos(k°). If x = ${x}, what is the value of k?`,
      ...options(90 - x, [x, 180 - x, 90 + x]),
      explanation: `sin x° = cos(90° − x°). Значит k = 90 − ${x} = ${90 - x}.`,
      steps: ['Острые углы прямоугольного треугольника в сумме 90°', `sin(x°) = cos(90° − x°)`, `k = ${90 - x}`],
      diff: 3,
    }
  },
]

// ---------- m13: окружности в координатах ----------
const m13: Template[] = [
  r => {
    const h = r.int(-6, 6)
    const k = r.int(-6, 6)
    const rad = r.int(2, 9)
    return {
      question: `What is the radius of the circle with equation (x ${sg(-h)})² + (y ${sg(-k)})² = ${rad * rad}?`,
      ...options(rad, [rad * rad, rad * 2, Math.abs(h) + Math.abs(k) || rad + 1]),
      explanation: `Уравнение окружности (x − h)² + (y − k)² = r². Здесь r² = ${rad * rad}, r = ${rad}.`,
      steps: ['Справа стоит r², а не r', `r = √${rad * rad} = ${rad}`],
      diff: 2,
    }
  },
  r => {
    const h = r.int(-6, 6)
    const k = r.int(-6, 6)
    const rad = r.int(2, 8)
    return {
      question: `A circle in the xy-plane has equation (x ${sg(-h)})² + (y ${sg(-k)})² = ${rad * rad}. What are the coordinates of its center?`,
      ...options(`(${h}, ${k})`, [`(${-h}, ${-k})`, `(${k}, ${h})`, `(${h}, ${-k})` === `(${h}, ${k})` ? `(${h + 1}, ${k})` : `(${h}, ${-k})`]),
      explanation: `В записи (x − h)² центр (h, k): знаки внутри скобок «наоборот». Центр (${h}, ${k}).`,
      steps: [`x ${sg(-h)} = x − (${h}) → h = ${h}`, `y ${sg(-k)} = y − (${k}) → k = ${k}`],
      diff: 2,
    }
  },
  r => {
    const h = r.int(-5, 5)
    const k = r.int(-5, 5)
    const rad = r.int(2, 7)
    const D = -2 * h
    const E = -2 * k
    const F = h * h + k * k - rad * rad
    return {
      question: `The equation x² + y² ${sg(D)}x ${sg(E)}y ${sg(F)} = 0 defines a circle in the xy-plane. What is the radius of the circle?`,
      ...options(rad, [rad * rad, Math.abs(F) || rad + 2, rad + 1]),
      explanation: `Выделим полные квадраты: (x ${sg(-h)})² + (y ${sg(-k)})² = ${h * h} + ${k * k} ${sg(-F)} = ${rad * rad}. Радиус ${rad}.`,
      steps: [`x² ${sg(D)}x = (x ${sg(-h)})² − ${h * h}`, `y² ${sg(E)}y = (y ${sg(-k)})² − ${k * k}`, `r² = ${h * h} + ${k * k} − (${F}) = ${rad * rad} → r = ${rad}`],
      diff: 3,
    }
  },
]

// ---------- m14: сложные текстовые задачи ----------
const m14: Template[] = [
  r => {
    const pairs = [[3, 6, 2], [4, 12, 3], [6, 12, 4], [5, 20, 4], [10, 15, 6], [12, 24, 8], [6, 3, 2], [20, 30, 12]]
    const [a, b, t] = r.pick(pairs)
    const who = r.pick([['Aliya', 'Dana'], ['Arman', 'Timur'], ['A large pump', 'A small pump']])
    return {
      question: `${who[0]} can finish a job alone in ${a} hours, and ${who[1]} can finish the same job alone in ${b} hours. Working together at these rates, how many hours will it take them to finish the job?`,
      ...options(t, [(a + b) / 2, a + b, Math.abs(a - b) || t + 1]),
      explanation: `За час они делают 1/${a} + 1/${b} = ${frac(a + b, a * b)} работы. Время = ${frac(a * b, a + b)} = ${t} ч.`,
      steps: [`Скорости: 1/${a} и 1/${b} работы в час`, `Вместе: ${frac(a + b, a * b)} в час`, `Время: 1 ÷ ${frac(a + b, a * b)} = ${t}`],
      diff: 3,
    }
  },
  r => {
    const n = r.int(5, 40)
    const s = 3 * n + 3
    return {
      question: `The sum of three consecutive integers is ${s}. What is the largest of the three integers?`,
      ...options(n + 2, [n, n + 1, n + 3]),
      explanation: `n + (n + 1) + (n + 2) = 3n + 3 = ${s} → n = ${n}. Наибольшее ${n + 2}.`,
      steps: ['Обозначь числа n, n + 1, n + 2', `3n + 3 = ${s} → n = ${n}`, `Наибольшее: ${n + 2}`],
      diff: 2,
    }
  },
  r => {
    const v1 = r.pick([10, 20, 40])
    const p1 = r.pick([10, 20, 30])
    const v2 = r.pick([10, 20, 30, 40])
    const p2 = r.pick([40, 50, 60, 70])
    const conc = (v1 * p1 + v2 * p2) / (v1 + v2)
    return {
      question: `${v1} liters of a ${p1}% salt solution are mixed with ${v2} liters of a ${p2}% salt solution. What is the percent of salt in the mixture?`,
      ...options(`${num(conc)}%`, [`${num((p1 + p2) / 2)}%`, `${p1 + p2}%`, `${num((v1 * p1 + v2 * p2) / 100)}%`]),
      explanation: `Соли: ${num((v1 * p1) / 100)} + ${num((v2 * p2) / 100)} = ${num((v1 * p1 + v2 * p2) / 100)} л в ${v1 + v2} л раствора. Это ${num(conc)}%.`,
      steps: [`Соль в первом: ${num((v1 * p1) / 100)} л; во втором: ${num((v2 * p2) / 100)} л`, `Всего соли ${num((v1 * p1 + v2 * p2) / 100)} л на ${v1 + v2} л`, `${num((v1 * p1 + v2 * p2) / 100)} ÷ ${v1 + v2} = ${num(conc)}%`],
      diff: 3,
    }
  },
]

const TEMPLATES: Record<string, Template[]> = { m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14 }

/** Сгенерированные задания для темы (по 6 вариантов каждого шаблона). */
export function mathExtra(unitId: string): Question[] {
  const t = TEMPLATES[unitId]
  if (!t) return []
  return build(unitId, Number(unitId.slice(1)) + 100, t, 6)
}

