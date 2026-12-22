// Демонстрационные данные студии «МАССИВ».
// Все названия, цены, адреса и контакты вымышлены.

const WOODS = {
  oak:    { name: 'Дуб',   chip: '#C89B6A', top: '#D3A670', face: '#C08F55', dark: '#A5763F', tint: '#EDE0CB' },
  ash:    { name: 'Ясень', chip: '#D8C7A6', top: '#E0D2B4', face: '#D2C09C', dark: '#B9A377', tint: '#F0E9DA' },
  walnut: { name: 'Орех',  chip: '#7C5233', top: '#9A6A44', face: '#82542F', dark: '#6A4224', tint: '#E5D6C2' },
  pine:   { name: 'Сосна', chip: '#E0B368', top: '#E8C078', face: '#DBAE5F', dark: '#C29243', tint: '#F2E5C8' },
};

const CATEGORIES = [
  { id: 'all',     label: 'Все' },
  { id: 'tables',  label: 'Столы' },
  { id: 'seats',   label: 'Стулья и кресла' },
  { id: 'storage', label: 'Хранение' },
  { id: 'bedroom', label: 'Спальня' },
  { id: 'benches', label: 'Лавки и табуреты' },
];

const PRODUCTS = [
  {
    id: 'granite', name: 'Гранит', sub: 'обеденный стол', ill: 'table',
    cat: 'tables', wood: 'oak', dims: '180 × 90 × 75 см', price: 128000, badge: 'Хит', pop: 1,
    variants: [
      { label: '140 см', price: 98000 },
      { label: '180 см', price: 128000 },
      { label: '220 см', price: 156000 },
    ],
    desc: 'Столешница цельноламельная, соединения шиповые — стол не разболтается со временем и переживёт переезды.',
  },
  {
    id: 'volna', name: 'Волна', sub: 'журнальный стол', ill: 'coffee',
    cat: 'tables', wood: 'ash', dims: '110 × 60 × 35 см', price: 54000, pop: 5,
    variants: [{ label: 'Стандарт', price: 54000 }],
    desc: 'Лёгкий стол с заокруглёнными кромками. Ясень светлый и упругий, хорошо держит форму ножек.',
  },
  {
    id: 'rub', name: 'Руб', sub: 'стул', ill: 'chair',
    cat: 'seats', wood: 'oak', dims: '45 × 50 × 82 см', price: 21500, pop: 3,
    variants: [
      { label: 'Без подушки', price: 21500 },
      { label: 'С подушкой', price: 24500 },
    ],
    desc: 'Спинка из трёх планок, сечение ножек 40 мм. Сиденье отшлифовано до 400-й гритности — без заусенцев.',
  },
  {
    id: 'tenet', name: 'Тенет', sub: 'кресло', ill: 'armchair',
    cat: 'seats', wood: 'walnut', dims: '78 × 80 × 74 см', price: 96000, badge: 'Новинка', pop: 2,
    variants: [
      { label: 'Масло-воск', price: 96000 },
      { label: 'Тонировка «графит»', price: 102000 },
    ],
    desc: 'Цельнодеревянный каркас из ореха и съёмная подушка. Покрытие можно обновить самим без мастера.',
  },
  {
    id: 'polosa', name: 'Полоса', sub: 'буфет', ill: 'sideboard',
    cat: 'storage', wood: 'oak', dims: '180 × 45 × 80 см', price: 142000, pop: 6,
    variants: [
      { label: '120 см', price: 118000 },
      { label: '180 см', price: 142000 },
    ],
    desc: 'Две секции, регулируемые полки, фасады на скрытых петлях. Задняя стенка решётчатая — кабели уходят внутрь.',
  },
  {
    id: 'stupeni', name: 'Ступени', sub: 'полки, набор из трёх', ill: 'shelf',
    cat: 'storage', wood: 'ash', dims: '120 × 25 × 90 см', price: 38000, pop: 8,
    variants: [{ label: 'Набор из трёх', price: 38000 }],
    desc: 'Полки разной длины в одной плоскости. Крепёж и бумажный шаблон разметки — в комплекте.',
  },
  {
    id: 'tihy', name: 'Тихий час', sub: 'кровать', ill: 'bed',
    cat: 'bedroom', wood: 'pine', dims: '160 × 200 × 90 см', price: 89000, pop: 7,
    variants: [
      { label: '140 × 200', price: 79000 },
      { label: '160 × 200', price: 89000 },
      { label: '180 × 200', price: 97000 },
    ],
    desc: 'Щитовое изголовье, царговые соединения. Сосна тёплого тона, покрыта бесцветным маслом.',
  },
  {
    id: 'brevno', name: 'Бревно', sub: 'лавка', ill: 'bench',
    cat: 'benches', wood: 'oak', dims: '120 × 35 × 45 см', price: 32000, pop: 9,
    variants: [{ label: 'Стандарт', price: 32000 }],
    desc: 'Цельный дубовый брус: на торцах видны годовые кольца. Подходит к столу «Гранит».',
  },
  {
    id: 'kub', name: 'Куб', sub: 'тумба', ill: 'nightstand',
    cat: 'bedroom', wood: 'walnut', dims: '45 × 40 × 50 см', price: 27500, pop: 10,
    variants: [{ label: 'Стандарт', price: 27500 }],
    desc: 'Один ящик на деревянных направляющих, без металлической фурнитуры.',
  },
  {
    id: 'opora', name: 'Опора', sub: 'табурет', ill: 'stool',
    cat: 'benches', wood: 'ash', dims: '35 × 35 × 45 см', price: 14000, pop: 4,
    variants: [{ label: 'Стандарт', price: 14000 }],
    desc: 'Три косые ноги и кольцевая тяга. Устойчив на неровном полу, ставится друг на друга.',
  },
];