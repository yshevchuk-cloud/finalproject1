const LEVELS_META = {
  grade5_6: '5–6 класи',
  grade7_9: '7–9 класи',
  grade10_11: '10–11 класи',
  uni_1: '1 курс ВНЗ'
};

const CURRICULUM_DATA = [
  {
    id: 'fractions_5',
    level: 'grade5_6',
    title: 'Звичайні дроби та частки',
    formulaPreview: 'y = (m / n) · x',
    essence: 'Дріб m/n показує, скільки рівних частин m взято від цілого, поділеного на n рівних частин.',
    details: 'Змінюючи чисельник m та знаменник n, ви бачите, як змінюється частка та нахил прямої пропорційності.',
    params: [
      { key: 'm', label: 'Чисельник m', min: 1, max: 10, step: 1, default: 3, color: 'term-a', hint: 'Кількість узятих частин.' },
      { key: 'n', label: 'Знаменник n', min: 1, max: 10, step: 1, default: 4, color: 'term-b', hint: 'На скільки частин поділено ціле.' }
    ],
    curves: [{ color: '#7ce3ff', fn: (x, p) => (p.m / p.n) * x }],
    derivative: (x, p) => p.m / p.n,
    renderFormula: (p) => `<div>Дріб = <span class="term-a">${p.m}</span> / <span class="term-b">${p.n}</span> = ${(p.m / p.n).toFixed(2)}</div><span class="formula-sub">У відсотках: ${((p.m / p.n) * 100).toFixed(1)}%</span>`,
    getInsights: (p) => ({
      insights: [
        { label: 'Вид дробу', val: p.m < p.n ? 'Правильний' : 'Неправильний' },
        { label: 'Десятковий вид', val: (p.m / p.n).toFixed(2) },
        { label: 'Ціла точка', val: `(${p.n}; ${p.m})` }
      ],
      note: `При x = ${p.n} графік проходить точно через точку (${p.n}; ${p.m}).`,
      points: [{ x: p.n, y: p.m, label: `(${p.n}; ${p.m})`, color: '#34d399' }]
    }),
    questions: [
      {
        q: 'Як зміниться дріб m/n, якщо знаменник n збільшити в 3 рази при незмінному m?',
        options: [
          { text: 'Зменшиться в 3 рази', correct: true },
          { text: 'Збільшиться в 3 рази', correct: false, reason: 'Знаменник показує, на скільки частин ділимо ціле: більше частин — менша частка.' }
        ]
      }
    ]
  },
  {
    id: 'percent_6',
    level: 'grade5_6',
    title: 'Відсотки та пропорційний приріст',
    formulaPreview: 'S(x) = S₀ · (1 + p/100 · x)',
    essence: 'Один відсоток (1%) — це одна сота частина величини (0.01).',
    details: 'Спостерігайте, як початкове значення S₀ зростає або зменшується залежно від відсотка p%.',
    params: [
      { key: 's0', label: 'Початкова база S₀', min: 1, max: 5, step: 0.5, default: 2, color: 'term-a', hint: 'Базова величина (100%).' },
      { key: 'p', label: 'Відсоток зміни p%', min: -50, max: 100, step: 10, default: 25, color: 'term-b', hint: 'Приріст (+) або знижка (-).' }
    ],
    curves: [{ color: '#7ce3ff', fn: (x, p) => p.s0 * (1 + (p.p / 100) * x) }],
    derivative: (x, p) => p.s0 * (p.p / 100),
    renderFormula: (p) => `<div>S(x) = <span class="term-a">${p.s0}</span> · (1 + <span class="term-b">${p.p}%</span> · x)</div><span class="formula-sub">Зміна за 1 крок: ${(p.s0 * p.p / 100).toFixed(2)}</span>`,
    getInsights: (p) => ({
      insights: [
        { label: 'Старт (x=0)', val: `${p.s0}` },
        { label: 'Через 1 крок', val: `${(p.s0 * (1 + p.p / 100)).toFixed(2)}` },
        { label: 'Тренд', val: p.p >= 0 ? 'Зростання' : 'Знижка' }
      ],
      note: `${Math.abs(p.p)}% від ${p.s0} дорівнює ${Math.abs(p.s0 * p.p / 100).toFixed(2)}.`,
      points: [{ x: 1, y: p.s0 * (1 + p.p / 100), label: `x=1`, color: '#fbbf24' }]
    }),
    questions: [
      {
        q: 'Ціну підвищили на 10%, а потім знизили на 10%. Якою стала ціна порівняно з початковою?',
        options: [
          { text: 'Меншою на 1% (0.99 від початкової)', correct: true },
          { text: 'Не змінилася', correct: false, reason: '10% знижки рахується вже від збільшеної ціни: 1.1 · 0.9 = 0.99.' }
        ]
      }
    ]
  },
  {
    id: 'coords_6',
    level: 'grade5_6',
    title: 'Координатна площина та симетрія',
    formulaPreview: 'A(x₀; y₀) ↔ A\'(-x₀; -y₀)',
    essence: 'Кожна точка на площині задається парою координат (x; y).',
    details: 'Досліджуйте координати точки та її центрально-симетричний образ.',
    params: [
      { key: 'x0', label: 'Абсциса x₀', min: -5, max: 5, step: 0.5, default: 3, color: 'term-a', hint: 'Зсув по горизонталі.' },
      { key: 'y0', label: 'Ордината y₀', min: -4, max: 4, step: 0.5, default: 2, color: 'term-b', hint: 'Зсув по вертикалі.' }
    ],
    curves: [{ color: 'rgba(124,227,255,0.35)', fn: (x, p) => (p.x0 !== 0 ? (p.y0 / p.x0) * x : 0) }],
    derivative: (x, p) => (p.x0 !== 0 ? p.y0 / p.x0 : 0),
    renderFormula: (p) => `<div>A(<span class="term-a">${p.x0}</span>; <span class="term-b">${p.y0}</span>)</div><span class="formula-sub">Відстань до початку координат: ${Math.hypot(p.x0, p.y0).toFixed(2)}</span>`,
    getInsights: (p) => ({
      insights: [
        { label: 'Точка A', val: `(${p.x0}; ${p.y0})` },
        { label: 'Симетрія X', val: `(${p.x0}; ${-p.y0})` },
        { label: 'Симетрія Y', val: `(${-p.x0}; ${p.y0})` }
      ],
      note: 'Центральна симетрія змінює знаки обох координат на протилежні.',
      points: [
        { x: p.x0, y: p.y0, label: `A(${p.x0};${p.y0})`, color: '#7ce3ff' },
        { x: -p.x0, y: -p.y0, label: `A'(${-p.x0};${-p.y0})`, color: '#fb7185' }
      ]
    }),
    questions: [
      {
        q: 'Які координати має точка, симетрична точці P(3; -4) відносно осі X?',
        options: [
          { text: '(3; 4)', correct: true },
          { text: '(-3; -4)', correct: false, reason: 'При симетрії відносно осі X координата x не змінюється, а y змінює знак.' }
        ]
      }
    ]
  },
  {
    id: 'linear_7',
    level: 'grade7_9',
    title: 'Лінійна функція та кутовий коефіцієнт',
    formulaPreview: 'y = kx + b',
    essence: 'Графік лінійної функції — пряма лінія з кутовим коефіцієнтом k та зсувом b.',
    details: 'Коефіцієнт k задає напрям та крутизну прямої, а b — точку перетину з віссю Y.',
    params: [
      { key: 'k', label: 'Нахил k', min: -3, max: 3, step: 0.25, default: 1.5, color: 'term-a', hint: 'k > 0 — зростання, k < 0 — спадання.' },
      { key: 'b', label: 'Зсув b', min: -4, max: 4, step: 0.5, default: 1, color: 'term-b', hint: 'Перетин з віссю Y.' }
    ],
    curves: [{ color: '#7ce3ff', fn: (x, p) => p.k * x + p.b }],
    derivative: (x, p) => p.k,
    renderFormula: (p) => `<div>y = <span class="term-a">${p.k}</span>x ${p.b >= 0 ? '+' : '-'} <span class="term-b">${Math.abs(p.b)}</span></div><span class="formula-sub">Кут нахилу: ${(Math.atan(p.k) * 180 / Math.PI).toFixed(1)}°</span>`,
    getInsights: (p) => ({
      insights: [
        { label: 'Поведінка', val: p.k > 0 ? 'Зростає' : (p.k < 0 ? 'Спадає' : 'Стала') },
        { label: 'Перетин Y', val: `(0; ${p.b})` },
        { label: 'Нуль функції', val: p.k !== 0 ? `x = ${(-p.b / p.k).toFixed(2)}` : 'Немає' }
      ],
      note: 'Прямі з однаковим коефіцієнтом k паралельні.',
      points: [{ x: 0, y: p.b, label: `(0; ${p.b})`, color: '#34d399' }]
    }),
    questions: [
      {
        q: 'Як поводиться графік y = -2x + 5?',
        options: [
          { text: 'Спадає, перетинає вісь Y у точці (0; 5)', correct: true },
          { text: 'Зростає, перетинає вісь Y у точці (0; -2)', correct: false, reason: 'k = -2 < 0 означає спадання, а b = 5 — перетин з віссю Y.' }
        ]
      }
    ]
  },
  {
    id: 'systems_8',
    level: 'grade7_9',
    title: 'Системи рівнянь та точки перетину',
    formulaPreview: 'y₁ = k₁x  ∩  y₂ = k₂x + b₂',
    essence: 'Розв\'язок системи двох рівнянь — це точка перетину їхніх графіків.',
    details: 'Керуйте параметрами двох прямих, щоб побачити точку перетину або паралельність.',
    params: [
      { key: 'k1', label: 'Нахил k₁', min: -2, max: 2, step: 0.5, default: 1, color: 'term-a', hint: 'Нахил першої прямої.' },
      { key: 'k2', label: 'Нахил k₂', min: -2, max: 2, step: 0.5, default: -1, color: 'term-b', hint: 'Нахил другої прямої.' },
      { key: 'b2', label: 'Зсув b₂', min: -3, max: 3, step: 0.5, default: 2, color: 'term-c', hint: 'Вертикальний зсув другої прямої.' }
    ],
    curves: [
      { color: '#7ce3ff', fn: (x, p) => p.k1 * x },
      { color: '#fbbf24', fn: (x, p) => p.k2 * x + p.b2 }
    ],
    derivative: (x, p) => p.k1,
    renderFormula: (p) => `<div><span class="term-a">y₁ = ${p.k1}x</span> &nbsp;|&nbsp; <span class="term-b">y₂ = ${p.k2}x + ${p.b2}</span></div><span class="formula-sub">Перетин дає розв'язок системи</span>`,
    getInsights: (p) => {
      if (Math.abs(p.k1 - p.k2) < 0.01) {
        return {
          insights: [{ label: 'Розв\'язків', val: p.b2 === 0 ? 'Безліч' : '0 (паралельні)' }, { label: 'Перетин', val: 'Немає' }, { label: 'Нахили', val: 'Рівні' }],
          note: 'При рівних k прямі паралельні і не перетинаються (якщо b₁ ≠ b₂).',
          points: []
        };
      }
      const ix = p.b2 / (p.k1 - p.k2);
      const iy = p.k1 * ix;
      return {
        insights: [{ label: 'Розв\'язків', val: '1 точка' }, { label: 'x', val: ix.toFixed(2) }, { label: 'y', val: iy.toFixed(2) }],
        note: `Точка (${ix.toFixed(2)}; ${iy.toFixed(2)}) — розв'язок системи.`,
        points: [{ x: ix, y: iy, label: `(${ix.toFixed(1)}; ${iy.toFixed(1)})`, color: '#fb7185' }]
      };
    },
    questions: [
      {
        q: 'Що є графічним розв\'язком системи двох лінійних рівнянь із двома змінними?',
        options: [
          { text: 'Координати точки перетину прямих', correct: true },
          { text: 'Лише точка перетину з віссю X', correct: false, reason: 'Розв\'язок системи має задовольняти обидва рівняння одночасно.' }
        ]
      }
    ]
  },
  {
    id: 'parabola_9',
    level: 'grade7_9',
    title: 'Квадратична функція (Парабола)',
    formulaPreview: 'y = ax² + bx + c',
    essence: 'Парабола — крива другого порядку з вершиною x₀ = -b/(2a).',
    details: 'Змінюйте коефіцієнти a, b, c та бачте в реальному часі вершину, напрям віток і нулі функції.',
    params: [
      { key: 'a', label: 'Коефіцієнт a', min: -3, max: 3, step: 0.25, default: 1, color: 'term-a', hint: 'a > 0 — вітки вгору; a < 0 — вниз.' },
      { key: 'b', label: 'Коефіцієнт b', min: -6, max: 6, step: 0.5, default: -2, color: 'term-b', hint: 'Горизонтальний зсув вершини.' },
      { key: 'c', label: 'Вільний член c', min: -5, max: 5, step: 0.5, default: -3, color: 'term-c', hint: 'Перетин з віссю Y.' }
    ],
    curves: [{ color: '#7ce3ff', fn: (x, p) => p.a * x * x + p.b * x + p.c }],
    derivative: (x, p) => 2 * p.a * x + p.b,
    renderFormula: (p) => `<div>y = <span class="term-a">${p.a}</span>x² ${p.b >= 0 ? '+' : '-'} <span class="term-b">${Math.abs(p.b)}</span>x ${p.c >= 0 ? '+' : '-'} <span class="term-c">${Math.abs(p.c)}</span></div><span class="formula-sub">Дискримінант D = ${(p.b * p.b - 4 * p.a * p.c).toFixed(2)}</span>`,
    getInsights: (p) => {
      if (Math.abs(p.a) < 0.05) {
        return { insights: [{ label: 'Тип', val: 'Пряма' }, { label: 'k', val: `${p.b}` }, { label: 'c', val: `${p.c}` }], note: 'При a = 0 графік вироджується у пряму.', points: [] };
      }
      const vx = -p.b / (2 * p.a);
      const vy = p.a * vx * vx + p.b * vx + p.c;
      const D = p.b * p.b - 4 * p.a * p.c;
      const pts = [{ x: vx, y: vy, label: `Вершина (${vx.toFixed(1)};${vy.toFixed(1)})`, color: '#7ce3ff' }];
      if (D > 0) {
        const x1 = (-p.b - Math.sqrt(D)) / (2 * p.a);
        const x2 = (-p.b + Math.sqrt(D)) / (2 * p.a);
        pts.push({ x: x1, y: 0, label: `x₁=${x1.toFixed(1)}`, color: '#fbbf24' });
        pts.push({ x: x2, y: 0, label: `x₂=${x2.toFixed(1)}`, color: '#fbbf24' });
      }
      return {
        insights: [
          { label: 'Вітки', val: p.a > 0 ? 'Вгору' : 'Вниз' },
          { label: 'Вершина', val: `(${vx.toFixed(1)}; ${vy.toFixed(1)})` },
          { label: 'Корені', val: D > 0 ? '2 корені' : (D === 0 ? '1 корінь' : 'Немає') }
        ],
        note: 'Знак дискримінанта D визначає кількість перетинів з віссю абсцис.',
        points: pts
      };
    },
    questions: [
      {
        q: 'Скільки дійсних коренів має квадратне рівняння, якщо вершина параболи вище осі X і вітки вгору?',
        options: [
          { text: 'Жодного (D < 0)', correct: true },
          { text: 'Два корені', correct: false, reason: 'Парабола лежить вище осі X і розширюється вгору, тому не перетинає вісь X.' }
        ]
      }
    ]
  },
  {
    id: 'trig_10',
    level: 'grade10_11',
    title: 'Тригонометричні хвилі (Синусоїда)',
    formulaPreview: 'y = A · sin(ωx + φ)',
    essence: 'Синусоїда описує періодичні коливання з амплітудою A та періодом T = 2π/ω.',
    details: 'Збільшуйте частоту ω, щоб стиснути хвилю по горизонталі.',
    params: [
      { key: 'a', label: 'Амплітуда A', min: 0.5, max: 3.5, step: 0.5, default: 2, color: 'term-a', hint: 'Розмах хвилі.' },
      { key: 'w', label: 'Частота ω', min: 0.5, max: 3, step: 0.5, default: 1, color: 'term-b', hint: 'Визначає період T = 2π/ω.' },
      { key: 'phi', label: 'Фаза φ', min: -3, max: 3, step: 0.5, default: 0, color: 'term-c', hint: 'Горизонтальний зсув.' }
    ],
    curves: [{ color: '#7ce3ff', fn: (x, p) => p.a * Math.sin(p.w * x + p.phi) }],
    derivative: (x, p) => p.a * p.w * Math.cos(p.w * x + p.phi),
    renderFormula: (p) => `<div>y = <span class="term-a">${p.a}</span> · sin(<span class="term-b">${p.w}</span>x + <span class="term-c">${p.phi}</span>)</div><span class="formula-sub">Період T = ${(2 * Math.PI / p.w).toFixed(2)}</span>`,
    getInsights: (p) => ({
      insights: [
        { label: 'Амплітуда', val: `±${p.a}` },
        { label: 'Період T', val: `${(2 * Math.PI / p.w).toFixed(2)}` },
        { label: 'Значення', val: `[${-p.a}; ${p.a}]` }
      ],
      note: 'Чим вища частота ω, тим коротший період коливань.',
      points: [{ x: (Math.PI / 2 - p.phi) / p.w, y: p.a, label: `Пік`, color: '#7ce3ff' }]
    }),
    questions: [
      {
        q: 'Як зміниться період y = sin(ωx), якщо ω збільшити вдвічі?',
        options: [
          { text: 'Зменшиться вдвічі', correct: true },
          { text: 'Збільшиться вдвічі', correct: false, reason: 'У формулі T = 2π / ω частота стоїть у знаменнику.' }
        ]
      }
    ]
  },
  {
    id: 'exp_11',
    level: 'grade10_11',
    title: 'Показникова функція та експонента',
    formulaPreview: 'y = aˣ + c',
    essence: 'Показникова функція моделює зростання або загасання.',
    details: 'При a > 1 функція зростає, при 0 < a < 1 — спадає, наближаючись до прямої y = c.',
    params: [
      { key: 'base', label: 'Основа a', min: 0.25, max: 3.5, step: 0.25, default: 2, color: 'term-a', hint: 'a > 1 — зростання; 0 < a < 1 — спадання.' },
      { key: 'c', label: 'Асимптота c', min: -3, max: 3, step: 0.5, default: 0, color: 'term-b', hint: 'Горизонтальний зсув.' }
    ],
    curves: [{ color: '#7ce3ff', fn: (x, p) => Math.pow(p.base, x) + p.c }],
    derivative: (x, p) => Math.pow(p.base, x) * Math.log(p.base),
    renderFormula: (p) => `<div>y = <span class="term-a">${p.base}</span><sup>x</sup> + <span class="term-b">${p.c}</span></div><span class="formula-sub">Асимптота: y = ${p.c}</span>`,
    getInsights: (p) => ({
      insights: [
        { label: 'Режим', val: p.base > 1 ? 'Зростання' : 'Загасання' },
        { label: 'Точка (0; y)', val: `(0; ${(1 + p.c).toFixed(1)})` },
        { label: 'Асимптота', val: `y = ${p.c}` }
      ],
      note: 'Графік наближається до асимптоти y = c.',
      points: [{ x: 0, y: 1 + p.c, label: `(0; ${(1 + p.c).toFixed(1)})`, color: '#34d399' }]
    }),
    questions: [
      {
        q: 'При якій основі a показникова функція y = aˣ зростає?',
        options: [
          { text: 'При a > 1', correct: true },
          { text: 'При 0 < a < 1', correct: false, reason: 'При 0 < a < 1 функція спадає.' }
        ]
      }
    ]
  },
  {
    id: 'derivative_11',
    level: 'grade10_11',
    title: 'Похідна та геометричний зміст дотичної',
    formulaPreview: 'f\'(x₀) = tg(α)',
    essence: 'Похідна в точці x₀ дорівнює кутовому коефіцієнту дотичної до графіка.',
    details: 'Переміщуйте точку дотику x₀ по кубічній кривій та спостерігайте за нахилом дотичної.',
    params: [
      { key: 'x0', label: 'Точка дотику x₀', min: -3, max: 3, step: 0.2, default: 1, color: 'term-a', hint: 'Координата x точки дотику.' },
      { key: 'kScale', label: 'Масштаб a', min: 0.1, max: 0.5, step: 0.05, default: 0.25, color: 'term-b', hint: 'Крутизна кубічної функції.' }
    ],
    curves: [
      { color: '#7ce3ff', fn: (x, p) => p.kScale * x ** 3 - 1.5 * x },
      { color: '#fbbf24', fn: (x, p) => {
        const y0 = p.kScale * p.x0 ** 3 - 1.5 * p.x0;
        const slope = 3 * p.kScale * p.x0 ** 2 - 1.5;
        return y0 + slope * (x - p.x0);
      }}
    ],
    derivative: (x, p) => 3 * p.kScale * x * x - 1.5,
    renderFormula: (p) => {
      const slope = 3 * p.kScale * p.x0 ** 2 - 1.5;
      return `<div>f'(${p.x0}) = <span class="term-a">${slope.toFixed(2)}</span></div><span class="formula-sub">Кутовий коефіцієнт дотичної k = f'(x₀)</span>`;
    },
    getInsights: (p) => {
      const y0 = p.kScale * p.x0 ** 3 - 1.5 * p.x0;
      const slope = 3 * p.kScale * p.x0 ** 2 - 1.5;
      return {
        insights: [
          { label: 'Похідна', val: slope.toFixed(2) },
          { label: 'Стан', val: Math.abs(slope) < 0.08 ? 'Екстремум' : (slope > 0 ? 'Зростає' : 'Спадає') },
          { label: 'Точка', val: `(${p.x0}; ${y0.toFixed(2)})` }
        ],
        note: 'В екстремумах похідна дорівнює нулю.',
        points: [{ x: p.x0, y: y0, label: `x₀=${p.x0}`, color: '#fbbf24' }]
      };
    },
    questions: [
      {
        q: 'Що означає f\'(x₀) > 0 на проміжку?',
        options: [
          { text: 'Функція зростає', correct: true },
          { text: 'Функція завжди додатна', correct: false, reason: 'Знак похідної визначає зростання або спадання.' }
        ]
      }
    ]
  },
  {
    id: 'limits_uni',
    level: 'uni_1',
    title: 'Границі функцій (1 курс ВНЗ)',
    formulaPreview: 'lim (x→0) sin(kx) / x = k',
    essence: 'Границя показує, до якого значення прямує функція поблизу точки.',
    details: 'Перша чудова границя розкриває невизначеність 0/0 при x → 0.',
    params: [
      { key: 'k', label: 'Параметр k', min: -3, max: 4, step: 0.5, default: 2, color: 'term-a', hint: 'Значення границі при x → 0.' }
    ],
    curves: [{ color: '#7ce3ff', fn: (x, p) => (Math.abs(x) < 0.001 ? p.k : Math.sin(p.k * x) / x) }],
    derivative: () => 0,
    renderFormula: (p) => `<div>lim<sub>x→0</sub> sin(<span class="term-a">${p.k}</span>x)/x = <span class="term-a">${p.k}</span></div><span class="formula-sub">Усувний розрив у точці (0; ${p.k})</span>`,
    getInsights: (p) => ({
      insights: [
        { label: 'У x=0', val: 'Невизначеність 0/0' },
        { label: 'Границя L', val: `${p.k}` },
        { label: 'При x → ∞', val: 'y → 0' }
      ],
      note: 'Зліва і справа крива сходиться до висоти k.',
      points: [{ x: 0, y: p.k, label: `lim = ${p.k}`, color: '#fb7185' }]
    }),
    questions: [
      {
        q: 'Чому дорівнює lim (x→0) sin(7x) / x?',
        options: [
          { text: '7', correct: true },
          { text: '1', correct: false, reason: 'За першою чудовою границею sin(kx)/x → k при x → 0.' }
        ]
      }
    ]
  },
  {
    id: 'integral_uni',
    level: 'uni_1',
    title: 'Визначений інтеграл (Площа під кривою)',
    formulaPreview: '∫ₐᵇ f(x) dx = F(b) - F(a)',
    essence: 'Визначений інтеграл обчислює площу криволінійної трапеції на відрізку [a; b].',
    details: 'Змінюйте межі a та b і дивіться, як змінюється зафарбована площа.',
    params: [
      { key: 'a', label: 'Нижня межа a', min: -3, max: 1, step: 0.5, default: -1, color: 'term-a', hint: 'Ліва межа інтегрування.' },
      { key: 'b', label: 'Верхня межа b', min: 0, max: 3.5, step: 0.5, default: 2, color: 'term-b', hint: 'Права межа інтегрування.' }
    ],
    curves: [{ color: '#7ce3ff', fn: (x) => 0.5 * x * x + 1 }],
    derivative: (x) => x,
    fillIntegral: true,
    renderFormula: (p) => {
      const F = (x) => (0.5 * x ** 3) / 3 + x;
      return `<div>∫<sub><span class="term-a">${p.a}</span></sub><sup><span class="term-b">${p.b}</span></sup> (0.5x²+1)dx = <span class="term-c">${(F(p.b) - F(p.a)).toFixed(2)}</span></div><span class="formula-sub">Первісна F(x) = x³/6 + x</span>`;
    },
    getInsights: (p) => {
      const F = (x) => (0.5 * x ** 3) / 3 + x;
      const area = F(p.b) - F(p.a);
      return {
        insights: [
          { label: 'Відрізок', val: `[${p.a}; ${p.b}]` },
          { label: 'Площа S', val: `${area.toFixed(2)}` },
          { label: 'Первісна', val: 'x³/6 + x' }
        ],
        note: 'Площа обчислюється як різниця значень первісної F(b) - F(a).',
        points: [
          { x: p.a, y: 0.5 * p.a ** 2 + 1, label: `a=${p.a}`, color: '#7ce3ff' },
          { x: p.b, y: 0.5 * p.b ** 2 + 1, label: `b=${p.b}`, color: '#fbbf24' }
        ]
      };
    },
    questions: [
      {
        q: 'Що геометрично означає визначений інтеграл від невід\'ємної функції на [a; b]?',
        options: [
          { text: 'Площу фігури під графіком на відрізку [a; b]', correct: true },
          { text: 'Довжину графіка на відрізку [a; b]', correct: false, reason: 'Інтеграл від функції f(x) задає площу під її кривою.' }
        ]
      }
    ]
  },
  {
    id: 'complex_uni',
    level: 'uni_1',
    title: 'Комплексні числа та площина Аргана',
    formulaPreview: 'z = a + bi,  i² = -1',
    essence: 'Комплексне число зображується вектором на площині (Re; Im) з модулем |z| = √(a² + b²).',
    details: 'Множення на уявну одиницю i повертає вектор на 90° проти годинникової стрілки.',
    params: [
      { key: 're', label: 'Дійсна частина Re(z)', min: -4, max: 4, step: 0.5, default: 3, color: 'term-a', hint: 'Горизонтальна вісь Re.' },
      { key: 'im', label: 'Уявна частина Im(z)', min: -3.5, max: 3.5, step: 0.5, default: 2, color: 'term-b', hint: 'Вертикальна вісь Im.' }
    ],
    curves: [],
    isComplexPlane: true,
    derivative: () => 0,
    renderFormula: (p) => {
      const mod = Math.hypot(p.re, p.im);
      const deg = (Math.atan2(p.im, p.re) * 180) / Math.PI;
      return `<div>z = <span class="term-a">${p.re}</span> ${p.im >= 0 ? '+' : '-'} <span class="term-b">${Math.abs(p.im)}i</span> | |z| = <span class="term-c">${mod.toFixed(2)}</span></div><span class="formula-sub">Аргумент φ = ${deg.toFixed(1)}°</span>`;
    },
    getInsights: (p) => ({
      insights: [
        { label: 'Модуль |z|', val: Math.hypot(p.re, p.im).toFixed(2) },
        { label: 'Кут φ', val: `${((Math.atan2(p.im, p.re) * 180) / Math.PI).toFixed(1)}°` },
        { label: 'Поворот z·i', val: `${-p.im} + ${p.re}i` }
      ],
      note: 'Рожевий вектор показує z · i (поворот на 90°).',
      points: [
        { x: p.re, y: p.im, label: `z(${p.re};${p.im})`, color: '#7ce3ff' },
        { x: -p.im, y: p.re, label: `z·i(${-p.im};${p.re})`, color: '#fb7185' }
      ]
    }),
    questions: [
      {
        q: 'Чому дорівнює модуль комплексного числа z = 6 + 8i?',
        options: [
          { text: '10', correct: true },
          { text: '14', correct: false, reason: 'Модуль дорівнює √(6² + 8²) = √100 = 10.' }
        ]
      }
    ]
  }
];

const STORE_KEY = 'aether_math_os_v1';

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function makeWeekAttendance() {
  const arr = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    arr.push({
      date: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString('uk-UA', { weekday: 'short' }),
      visits: i === 0 ? 1 : 0
    });
  }
  return arr;
}

const defaultStore = {
  user: null,
  completedTopics: [],
  topicStats: {},
  history: [],
  attendance: makeWeekAttendance()
};

let store = JSON.parse(localStorage.getItem(STORE_KEY)) || structuredClone(defaultStore);

(function trackToday() {
  if (!store.attendance || store.attendance.length !== 7) store.attendance = makeWeekAttendance();
  const todayItem = store.attendance.find((d) => d.date === todayStr());
  if (todayItem) {
    if (todayItem.visits === 0) todayItem.visits = 1;
  } else {
    store.attendance.shift();
    store.attendance.push({
      date: todayStr(),
      label: new Date().toLocaleDateString('uk-UA', { weekday: 'short' }),
      visits: 1
    });
  }
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
})();

function saveStore() {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
  updateHudStepper();
  updateAvatarBadge();
  renderProfile();
}

const state = {
  activeTopic: CURRICULUM_DATA[5],
  params: {},
  showKeyPoints: true,
  showTangent: false,
  hoverX: 0,
  qIdx: 0,
  qAnswered: false,
  levelFilter: 'all',
  search: '',
  modalIcon: '◈'
};

function updateHudStepper() {
  const doneCount = store.completedTopics.length;
  const total = CURRICULUM_DATA.length;
  document.getElementById('hudStepCounter').innerText = `${String(doneCount).padStart(2, '0')} / ${total}`;

  const dotsWrap = document.getElementById('hudStepDots');
  dotsWrap.innerHTML = CURRICULUM_DATA.map((_, idx) => `<span class="step-dot ${idx < doneCount ? 'filled' : ''}"></span>`).join('');
}

function updateAvatarBadge() {
  const icon = document.getElementById('headerAvatarIcon');
  const dot = document.getElementById('authStatusDot');
  const heroBtn = document.getElementById('heroAuthActionBtn');

  if (store.user) {
    icon.innerText = store.user.icon;
    dot.classList.add('online');
    heroBtn.innerText = `Кабінет: ${store.user.nickname} →`;
  } else {
    icon.innerText = '◈';
    dot.classList.remove('online');
    heroBtn.innerText = 'Реєстрація через пошту';
  }
}

/* ==================== РЕЄСТРАЦІЯ ТА ПРОФІЛЬ ==================== */
document.getElementById('accountIconBtn').addEventListener('click', () => {
  if (!store.user) document.getElementById('authModal').classList.remove('hidden');
  else switchView('profile');
});

document.getElementById('heroAuthActionBtn').addEventListener('click', () => {
  if (!store.user) document.getElementById('authModal').classList.remove('hidden');
  else switchView('profile');
});

document.getElementById('openAuthModalBtn').addEventListener('click', () => document.getElementById('authModal').classList.remove('hidden'));
document.getElementById('closeAuthModalBtn').addEventListener('click', () => document.getElementById('authModal').classList.add('hidden'));

document.querySelectorAll('#modalIconPicker .icon-choice').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#modalIconPicker .icon-choice').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.modalIcon = btn.dataset.icon;
  });
});

document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  store.user = {
    email: document.getElementById('regEmailInput').value.trim(),
    nickname: document.getElementById('regNickInput').value.trim(),
    icon: state.modalIcon
  };
  saveStore();
  document.getElementById('authModal').classList.add('hidden');
  switchView('profile');
});

document.getElementById('saveProfileCustomizeBtn').addEventListener('click', () => {
  if (!store.user) {
    document.getElementById('authModal').classList.remove('hidden');
    return;
  }
  const nick = document.getElementById('editNicknameInput').value.trim();
  if (nick) store.user.nickname = nick;
  saveStore();
});

document.querySelectorAll('#iconPicker .icon-choice').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#iconPicker .icon-choice').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    if (store.user) {
      store.user.icon = btn.dataset.icon;
      saveStore();
    }
  });
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  store.user = null;
  saveStore();
});

/* ==================== КАТАЛОГ ТА ЛАБОРАТОРІЯ ==================== */
function renderTopics() {
  const q = state.search.toLowerCase();
  const list = CURRICULUM_DATA.filter((t) => {
    const okLvl = state.levelFilter === 'all' || t.level === state.levelFilter;
    const okTxt = t.title.toLowerCase().includes(q) || t.essence.toLowerCase().includes(q);
    return okLvl && okTxt;
  });

  document.getElementById('topicsGrid').innerHTML = list
    .map((t) => {
      const done = store.completedTopics.includes(t.id);
      const st = store.topicStats[t.id];
      const warn = st && st.errors > 0 && !done;
      return `
        <article class="glass-module topic-card" data-open="${t.id}">
          <div class="module-top-line"></div>
          <div>
            <div class="topic-head">
              <span class="mono-tag">${LEVELS_META[t.level]}</span>
              <span class="state-tag ${done ? 'done' : (warn ? 'warn' : '')}">
                ${done ? '✓ ЗАСВОЄНО' : (warn ? `⚠ ПОМИЛОК: ${st.errors}` : 'ДОСЛІДИТИ')}
              </span>
            </div>
            <h3 style="margin: 10px 0 8px;">${t.title}</h3>
            <p class="muted">${t.essence}</p>
          </div>
          <div class="formula-chip">${t.formulaPreview}</div>
        </article>
      `;
    })
    .join('');

  document.querySelectorAll('[data-open]').forEach((el) => {
    el.addEventListener('click', () => openLesson(el.dataset.open));
  });
}

function openLesson(topicId) {
  const topic = CURRICULUM_DATA.find((t) => t.id === topicId) || CURRICULUM_DATA[0];
  state.activeTopic = topic;
  state.params = {};
  topic.params.forEach((p) => (state.params[p.key] = p.default));
  state.qIdx = 0;

  document.getElementById('lessonLevelLabel').innerText = LEVELS_META[topic.level].toUpperCase();
  document.getElementById('lessonTitle').innerText = topic.title;
  document.getElementById('lessonEssence').innerText = topic.essence;
  document.getElementById('lessonDetails').innerText = topic.details;

  renderSliders();
  renderQuiz();
  switchView('lesson');
  drawLab();
}

function renderSliders() {
  const box = document.getElementById('slidersList');
  box.innerHTML = '';

  state.activeTopic.params.forEach((p) => {
    const div = document.createElement('div');
    div.className = 'slider-item';
    div.innerHTML = `
      <div class="slider-top">
        <span class="${p.color}">${p.label}</span>
        <span id="sval-${p.key}">${state.params[p.key]}</span>
      </div>
      <input type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${state.params[p.key]}" />
      <div class="slider-hint">${p.hint}</div>
    `;
    div.querySelector('input').addEventListener('input', (e) => {
      state.params[p.key] = parseFloat(e.target.value);
      document.getElementById(`sval-${p.key}`).innerText = state.params[p.key];
      drawLab();
    });
    box.appendChild(div);
  });
}

function drawLab() {
  const topic = state.activeTopic;
  const p = state.params;

  document.getElementById('liveFormulaDisplay').innerHTML = topic.renderFormula(p);
  const { insights, note, points } = topic.getInsights(p);
  document.getElementById('lessonInsightNote').innerText = note;
  document.getElementById('labMetricsStrip').innerHTML = insights
    .map((m) => `<div class="metric-box"><span>${m.label}</span><strong>${m.val}</strong></div>`)
    .join('');

  const canvas = document.getElementById('labCanvas');
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const w = rect.width, h = rect.height, cx = w / 2, cy = h / 2, scale = 38;
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(124, 227, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let x = cx % scale; x < w; x += scale) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = cy % scale; y < h; y += scale) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

  ctx.strokeStyle = 'rgba(180, 220, 255, 0.3)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();

  if (topic.isComplexPlane) {
    ctx.fillStyle = '#8ea5c7';
    ctx.font = '12px "JetBrains Mono", monospace';
    ctx.fillText('Re(z)', w - 48, cy - 8);
    ctx.fillText('Im(z)', cx + 8, 18);

    points.forEach((pt) => {
      ctx.save();
      ctx.strokeStyle = pt.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + pt.x * scale, cy - pt.y * scale);
      ctx.stroke();
      ctx.restore();
    });
  }

  if (topic.fillIntegral && topic.curves.length) {
    const fn = topic.curves[0].fn;
    const x1 = Math.min(p.a, p.b), x2 = Math.max(p.a, p.b);
    ctx.save();
    ctx.fillStyle = 'rgba(124, 227, 255, 0.2)';
    ctx.beginPath();
    ctx.moveTo(cx + x1 * scale, cy);
    for (let x = x1; x <= x2; x += 0.05) ctx.lineTo(cx + x * scale, cy - fn(x, p) * scale);
    ctx.lineTo(cx + x2 * scale, cy);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  topic.curves.forEach((curve) => {
    ctx.save();
    ctx.strokeStyle = curve.color;
    ctx.lineWidth = 3;
    ctx.shadowColor = curve.color;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    let started = false;
    for (let px = 0; px <= w; px += 2) {
      const mx = (px - cx) / scale;
      const my = curve.fn(mx, p);
      const py = cy - my * scale;
      if (py < -200 || py > h + 200 || Number.isNaN(py)) { started = false; continue; }
      if (!started) { ctx.moveTo(px, py); started = true; } else { ctx.lineTo(px, py); }
    }
    ctx.stroke();
    ctx.restore();
  });

  if (state.showTangent && topic.curves.length) {
    const x0 = state.hoverX;
    const y0 = topic.curves[0].fn(x0, p);
    const k = topic.derivative(x0, p);
    ctx.save();
    ctx.strokeStyle = '#fbbf24';
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, cy - (y0 + k * (-cx / scale - x0)) * scale);
    ctx.lineTo(w, cy - (y0 + k * (cx / scale - x0)) * scale);
    ctx.stroke();
    ctx.restore();
  }

  if (state.showKeyPoints) {
    points.forEach((pt) => {
      const px = cx + pt.x * scale;
      const py = cy - pt.y * scale;
      if (px < 0 || px > w || py < 0 || py > h) return;
      ctx.save();
      ctx.fillStyle = pt.color;
      ctx.shadowColor = pt.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillStyle = '#f2f7ff';
      ctx.fillText(pt.label, px + 10, py - 10);
      ctx.restore();
    });
  }
}

document.getElementById('labCanvas').addEventListener('mousemove', (e) => {
  const rect = e.target.getBoundingClientRect();
  const x = (e.clientX - rect.left - rect.width / 2) / 38;
  state.hoverX = x;
  const fn = state.activeTopic.curves[0]?.fn;
  const y = fn ? fn(x, state.params) : 0;
  document.getElementById('cursorCoords').innerText = `X: ${x.toFixed(2)} | Y: ${y.toFixed(2)}`;
  if (state.showTangent) drawLab();
});

function renderQuiz() {
  const topic = state.activeTopic;
  const q = topic.questions[state.qIdx % topic.questions.length];
  state.qAnswered = false;

  document.getElementById('quizCounter').innerText = `Завдання ${(state.qIdx % topic.questions.length) + 1} з ${topic.questions.length}`;
  document.getElementById('quizPrompt').innerText = q.q;

  const fb = document.getElementById('quizFeedbackBox');
  fb.classList.add('hidden');
  fb.classList.remove('ok');

  const box = document.getElementById('quizChoices');
  box.innerHTML = '';

  q.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerText = opt.text;
    btn.addEventListener('click', () => {
      if (state.qAnswered) return;
      state.qAnswered = true;
      box.querySelectorAll('button').forEach((b) => (b.disabled = true));

      if (!store.topicStats[topic.id]) store.topicStats[topic.id] = { attempts: 0, errors: 0 };
      store.topicStats[topic.id].attempts += 1;

      fb.classList.remove('hidden');
      if (opt.correct) {
        btn.classList.add('correct');
        fb.classList.add('ok');
        document.getElementById('feedbackHeading').innerText = '✓ Вірно! Тему зараховано.';
        document.getElementById('feedbackBody').innerText = 'Ви точно пов\'язали формулу та її візуальну модель.';
        if (!store.completedTopics.includes(topic.id)) store.completedTopics.push(topic.id);
      } else {
        btn.classList.add('wrong');
        store.topicStats[topic.id].errors += 1;
        q.options.forEach((o, i) => { if (o.correct) box.children[i].classList.add('correct'); });
        document.getElementById('feedbackHeading').innerText = '⚠ Пояснення помилки:';
        document.getElementById('feedbackBody').innerText = opt.reason;
      }

      store.history.unshift({
        time: new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' }),
        topic: topic.title,
        q: q.q,
        ok: opt.correct,
        note: opt.correct ? 'Вірна відповідь' : opt.reason
      });

      saveStore();
      renderTopics();
    });
    box.appendChild(btn);
  });
}

function renderProfile() {
  if (store.user) {
    document.getElementById('profileEmailLabel').innerText = store.user.email;
    document.getElementById('profileNicknameDisplay').innerText = store.user.nickname;
    document.getElementById('profileBigAvatar').innerText = store.user.icon;
    document.getElementById('editNicknameInput').value = store.user.nickname;
    document.getElementById('profileBioText').innerText = 'Профіль синхронізовано. Прогрес та відвідуваність зберігаються.';
  } else {
    document.getElementById('profileEmailLabel').innerText = 'Гість · Потрібна реєстрація';
    document.getElementById('profileNicknameDisplay').innerText = 'Дослідник';
    document.getElementById('profileBigAvatar').innerText = '◈';
    document.getElementById('profileBioText').innerText = 'Зареєструйтеся через пошту, щоб закріпити нікнейм та іконку.';
  }

  const pct = Math.round((store.completedTopics.length / CURRICULUM_DATA.length) * 100);
  const attempts = Object.values(store.topicStats).reduce((a, b) => a + b.attempts, 0);
  const errors = Object.values(store.topicStats).reduce((a, b) => a + b.errors, 0);
  const acc = attempts === 0 ? 0 : Math.round(((attempts - errors) / attempts) * 100);
  const activeDays = store.attendance.filter((d) => d.visits > 0).length;

  const weak = [];
  Object.entries(store.topicStats).forEach(([id, st]) => {
    if (st.errors > 0) {
      const t = CURRICULUM_DATA.find((x) => x.id === id);
      if (t) weak.push(`<li><strong>${t.title}</strong> (${LEVELS_META[t.level]}) — помилок: ${st.errors}.</li>`);
    }
  });

  document.getElementById('kpiCoursePct').innerHTML = `${pct}<span>%</span>`;
  document.getElementById('kpiCourseSub').innerText = `${store.completedTopics.length} з ${CURRICULUM_DATA.length} тем`;
  document.getElementById('kpiAccuracyPct').innerHTML = `${acc}<span>%</span>`;
  document.getElementById('kpiStreakDays').innerHTML = `${activeDays}<span>дн</span>`;
  document.getElementById('kpiAttentionCount').innerText = weak.length;

  document.getElementById('weakTopicsList').innerHTML = weak.length
    ? weak.join('')
    : '<li>Критичних прогалин поки немає. Продовжуйте дослідження!</li>';

  document.getElementById('historyList').innerHTML = store.history.length
    ? store.history.slice(0, 15).map((h) => `
        <div class="history-entry ${h.ok ? '' : 'err'}">
          <div class="mono-tag">${h.time} // ${h.topic}</div>
          <div><strong>${h.q}</strong></div>
          <div class="muted">${h.note}</div>
        </div>
      `).join('')
    : '<p class="muted">Історія спроб поки порожня.</p>';

  renderProgressChart();
  renderAttendanceChart();
}

function renderProgressChart() {
  const canvas = document.getElementById('progressChartCanvas');
  if (!canvas) return;
  const rect = canvas.parentElement.getBoundingClientRect();
  if (rect.width === 0) return;

  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const w = rect.width, h = rect.height;
  ctx.clearRect(0, 0, w, h);

  const lvls = ['grade5_6', 'grade7_9', 'grade10_11', 'uni_1'];
  const lbls = ['5–6 кл', '7–9 кл', '10–11 кл', '1 курс'];
  const vals = lvls.map((l) => {
    const all = CURRICULUM_DATA.filter((t) => t.level === l);
    const done = all.filter((t) => store.completedTopics.includes(t.id));
    return Math.round((done.length / all.length) * 100);
  });

  const padL = 44, padR = 26, padT = 26, padB = 36;
  const pw = w - padL - padR, ph = h - padT - padB;

  ctx.strokeStyle = 'rgba(124, 227, 255, 0.1)';
  ctx.fillStyle = '#526787';
  ctx.font = '11px "JetBrains Mono", monospace';
  [0, 50, 100].forEach((p) => {
    const y = padT + ph - (p / 100) * ph;
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    ctx.fillText(`${p}%`, 8, y + 4);
  });

  const pts = vals.map((v, i) => ({
    x: padL + (i / (vals.length - 1)) * pw,
    y: padT + ph - (v / 100) * ph,
    v,
    lbl: lbls[i]
  }));

  const grad = ctx.createLinearGradient(0, padT, 0, padT + ph);
  grad.addColorStop(0, 'rgba(124, 227, 255, 0.35)');
  grad.addColorStop(1, 'rgba(59, 130, 246, 0.02)');

  ctx.beginPath();
  ctx.moveTo(pts[0].x, padT + ph);
  pts.forEach((pt) => ctx.lineTo(pt.x, pt.y));
  ctx.lineTo(pts[pts.length - 1].x, padT + ph);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = '#7ce3ff';
  ctx.lineWidth = 3;
  ctx.shadowColor = '#7ce3ff';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  pts.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
  ctx.stroke();
  ctx.shadowBlur = 0;

  pts.forEach((pt) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7ce3ff';
    ctx.fillText(`${pt.v}%`, pt.x - 14, pt.y - 10);
    ctx.fillStyle = '#8ea5c7';
    ctx.fillText(pt.lbl, pt.x - 20, h - 10);
  });
}

function renderAttendanceChart() {
  const canvas = document.getElementById('attendanceChartCanvas');
  if (!canvas) return;
  const rect = canvas.parentElement.getBoundingClientRect();
  if (rect.width === 0) return;

  const dpr = window.devicePixelRatio || 1;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const w = rect.width, h = rect.height;
  ctx.clearRect(0, 0, w, h);

  const data = store.attendance;
  const maxV = Math.max(4, ...data.map((d) => d.visits));
  const padL = 28, padR = 24, padT = 26, padB = 36;
  const pw = w - padL - padR, ph = h - padT - padB;
  const barW = (pw / data.length) * 0.5;

  ctx.font = '11px "JetBrains Mono", monospace';

  data.forEach((d, idx) => {
    const slotW = pw / data.length;
    const x = padL + idx * slotW + (slotW - barW) / 2;
    const bh = Math.max(6, (d.visits / maxV) * ph);
    const y = padT + ph - bh;

    const grad = ctx.createLinearGradient(0, y, 0, padT + ph);
    grad.addColorStop(0, d.visits > 0 ? '#7ce3ff' : 'rgba(124, 227, 255, 0.14)');
    grad.addColorStop(1, d.visits > 0 ? 'rgba(59, 130, 246, 0.25)' : 'rgba(124, 227, 255, 0.04)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, bh, 6);
    ctx.fill();

    ctx.fillStyle = d.visits > 0 ? '#f2f7ff' : '#526787';
    ctx.fillText(`${d.visits}`, x + barW / 2 - 4, y - 8);
    ctx.fillStyle = '#8ea5c7';
    ctx.fillText(d.label, x + barW / 2 - 10, h - 10);
  });
}

document.getElementById('simulateVisitBtn').addEventListener('click', () => {
  const last = store.attendance[store.attendance.length - 1];
  if (last) last.visits += 1;
  saveStore();
});

function switchView(name) {
  document.querySelectorAll('.view-section').forEach((s) => s.classList.remove('active'));
  document.getElementById(`view-${name}`).classList.add('active');
  document.querySelectorAll('.hud-tab').forEach((b) => b.classList.toggle('active', b.dataset.view === name));

  if (name === 'curriculum') renderTopics();
  if (name === 'lesson') drawLab();
  if (name === 'profile') renderProfile();
}

document.querySelectorAll('[data-view]').forEach((el) => el.addEventListener('click', () => switchView(el.dataset.view)));
document.querySelectorAll('[data-jump-level]').forEach((card) => {
  card.addEventListener('click', () => {
    state.levelFilter = card.dataset.jumpLevel;
    document.querySelectorAll('#levelChips .hud-chip-btn').forEach((c) => c.classList.toggle('active', c.dataset.level === state.levelFilter));
    switchView('curriculum');
  });
});

document.querySelectorAll('#levelChips .hud-chip-btn').forEach((chip) => {
  chip.addEventListener('click', () => {
    state.levelFilter = chip.dataset.level;
    document.querySelectorAll('#levelChips .hud-chip-btn').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    renderTopics();
  });
});

document.getElementById('searchTopicInput').addEventListener('input', (e) => {
  state.search = e.target.value;
  renderTopics();
});

document.getElementById('chkKeyPoints').addEventListener('change', (e) => { state.showKeyPoints = e.target.checked; drawLab(); });
document.getElementById('chkTangent').addEventListener('change', (e) => { state.showTangent = e.target.checked; drawLab(); });
document.getElementById('btnResetParams').addEventListener('click', () => openLesson(state.activeTopic.id));
document.getElementById('btnNextQuestion').addEventListener('click', () => { state.qIdx += 1; renderQuiz(); });
document.getElementById('btnCompleteTopic').addEventListener('click', () => {
  if (!store.completedTopics.includes(state.activeTopic.id)) {
    store.completedTopics.push(state.activeTopic.id);
    saveStore();
    renderTopics();
  }
});

window.addEventListener('resize', () => {
  if (document.getElementById('view-lesson').classList.contains('active')) drawLab();
  if (document.getElementById('view-profile').classList.contains('active')) renderProfile();
});

updateHudStepper();
updateAvatarBadge();
renderTopics();
renderProfile();