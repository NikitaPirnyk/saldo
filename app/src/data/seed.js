// Демо-данные «Сальдо» на 26 декабря 2026 года.
// Суммы подобраны так, чтобы доходы, расходы, остаток и категории сходились.

export const STARTING_BALANCE = 86000;
export const PERIOD_LABEL = 'Декабрь 2026';
export const PREV_EXPENSE = 59500;
export const TODAY_ISO = '2026-12-26';
export const DEFAULT_MONTH = TODAY_ISO.slice(0, 7);

export const MONTH_HISTORY = [
  { label: 'июл', income: 84, expense: 49 },
  { label: 'авг', income: 90, expense: 52 },
  { label: 'сен', income: 87, expense: 50 },
  { label: 'окт', income: 92, expense: 56 },
  { label: 'ноя', income: 94, expense: 59.5 }
];

export const SEED_OPERATIONS = [
  {
    "id": "op1",
    "type": "expense",
    "title": "Продукты",
    "note": "Продукты на неделю",
    "category": "food",
    "date": "2026-12-26",
    "time": "12:40",
    "amount": 2460
  },
  {
    "id": "op2",
    "type": "expense",
    "title": "Кофейня",
    "note": "Завтрак",
    "category": "cafe",
    "date": "2026-12-26",
    "time": "09:15",
    "amount": 390
  },
  {
    "id": "op3",
    "type": "expense",
    "title": "Такси",
    "note": "Дорога на работу",
    "category": "transport",
    "date": "2026-12-26",
    "time": "08:20",
    "amount": 540
  },
  {
    "id": "op4",
    "type": "income",
    "title": "Зарплата",
    "note": "Доход",
    "category": "income",
    "date": "2026-12-25",
    "time": "18:00",
    "amount": 68500
  },
  {
    "id": "op5",
    "type": "expense",
    "title": "Жильё",
    "note": "Квартира",
    "category": "housing",
    "date": "2026-12-25",
    "time": "11:30",
    "amount": 18500
  },
  {
    "id": "op6",
    "type": "expense",
    "title": "Аптека",
    "note": "Витамины",
    "category": "health",
    "date": "2026-12-25",
    "time": "10:45",
    "amount": 1240
  },
  {
    "id": "op7",
    "type": "expense",
    "title": "Кино",
    "note": "Вечерний сеанс",
    "category": "fun",
    "date": "2026-12-23",
    "time": "20:30",
    "amount": 700
  },
  {
    "id": "op8",
    "type": "expense",
    "title": "Метро",
    "note": "Проезд",
    "category": "transport",
    "date": "2026-12-23",
    "time": "08:45",
    "amount": 80
  },
  {
    "id": "op9",
    "type": "expense",
    "title": "Интернет",
    "note": "Домашний интернет",
    "category": "housing",
    "date": "2026-12-22",
    "time": "10:00",
    "amount": 690
  },
  {
    "id": "op10",
    "type": "income",
    "title": "Фриланс",
    "note": "Проект для студии",
    "category": "income",
    "date": "2026-12-22",
    "time": "15:30",
    "amount": 12700
  },
  {
    "id": "op11",
    "type": "income",
    "title": "Кэшбэк",
    "note": "Возврат по карте",
    "category": "income",
    "date": "2026-12-19",
    "time": "12:05",
    "amount": 1500
  },
  {
    "id": "op12",
    "type": "income",
    "title": "Проценты",
    "note": "Вклад «Копилка»",
    "category": "income",
    "date": "2026-12-05",
    "time": "09:00",
    "amount": 13500
  },
  {
    "id": "op13",
    "type": "expense",
    "title": "Супермаркет",
    "note": "Закупка на неделю",
    "category": "food",
    "date": "2026-12-24",
    "time": "18:10",
    "amount": 3200
  },
  {
    "id": "op14",
    "type": "expense",
    "title": "Продукты",
    "note": "Овощи и фрукты",
    "category": "food",
    "date": "2026-12-20",
    "time": "11:20",
    "amount": 2890
  },
  {
    "id": "op15",
    "type": "expense",
    "title": "Пятёрочка",
    "note": "Базовые продукты",
    "category": "food",
    "date": "2026-12-17",
    "time": "19:05",
    "amount": 2460
  },
  {
    "id": "op16",
    "type": "expense",
    "title": "Рынок",
    "note": "Молочные продукты",
    "category": "food",
    "date": "2026-12-13",
    "time": "10:40",
    "amount": 2560
  },
  {
    "id": "op17",
    "type": "expense",
    "title": "Проездной",
    "note": "Метро на месяц",
    "category": "transport",
    "date": "2026-12-23",
    "time": "09:05",
    "amount": 3200
  },
  {
    "id": "op18",
    "type": "expense",
    "title": "Такси",
    "note": "Домой",
    "category": "transport",
    "date": "2026-12-18",
    "time": "19:35",
    "amount": 850
  },
  {
    "id": "op19",
    "type": "expense",
    "title": "Бензин",
    "note": "Полный бак",
    "category": "transport",
    "date": "2026-12-14",
    "time": "12:15",
    "amount": 1850
  },
  {
    "id": "op20",
    "type": "expense",
    "title": "Автобус",
    "note": "Дорога на учёбу",
    "category": "transport",
    "date": "2026-12-09",
    "time": "08:30",
    "amount": 600
  },
  {
    "id": "op21",
    "type": "expense",
    "title": "Такси",
    "note": "Встреча с друзьями",
    "category": "transport",
    "date": "2026-12-04",
    "time": "18:50",
    "amount": 730
  },
  {
    "id": "op22",
    "type": "expense",
    "title": "Кофейня",
    "note": "Капучино",
    "category": "cafe",
    "date": "2026-12-24",
    "time": "09:10",
    "amount": 240
  },
  {
    "id": "op23",
    "type": "expense",
    "title": "Кофе с коллегами",
    "note": "После планёрки",
    "category": "cafe",
    "date": "2026-12-21",
    "time": "14:00",
    "amount": 600
  },
  {
    "id": "op24",
    "type": "expense",
    "title": "Обед в кафе",
    "note": "Бизнес-ланч",
    "category": "cafe",
    "date": "2026-12-15",
    "time": "13:30",
    "amount": 850
  },
  {
    "id": "op25",
    "type": "expense",
    "title": "Кофейня",
    "note": "С собой",
    "category": "cafe",
    "date": "2026-12-16",
    "time": "18:15",
    "amount": 420
  },
  {
    "id": "op26",
    "type": "expense",
    "title": "Пекарня",
    "note": "Завтрак",
    "category": "cafe",
    "date": "2026-12-11",
    "time": "13:30",
    "amount": 1900
  },
  {
    "id": "op27",
    "type": "expense",
    "title": "Кафе",
    "note": "Встреча с подругой",
    "category": "cafe",
    "date": "2026-12-06",
    "time": "17:30",
    "amount": 2000
  },
  {
    "id": "op28",
    "type": "expense",
    "title": "Стоматология",
    "note": "Профилактика",
    "category": "health",
    "date": "2026-12-20",
    "time": "10:30",
    "amount": 1800
  },
  {
    "id": "op29",
    "type": "expense",
    "title": "Аптека",
    "note": "Пластырь и бинт",
    "category": "health",
    "date": "2026-12-08",
    "time": "12:00",
    "amount": 860
  },
  {
    "id": "op30",
    "type": "expense",
    "title": "Боулинг",
    "note": "С друзьями",
    "category": "fun",
    "date": "2026-12-19",
    "time": "19:20",
    "amount": 1870
  },
  {
    "id": "op31",
    "type": "expense",
    "title": "Кино",
    "note": "Новый фильм",
    "category": "fun",
    "date": "2026-12-12",
    "time": "20:30",
    "amount": 720
  },
  {
    "id": "op32",
    "type": "expense",
    "title": "Концерт",
    "note": "Билет",
    "category": "fun",
    "date": "2026-12-12",
    "time": "21:00",
    "amount": 520
  }
];

export function cloneSeed() {
  return SEED_OPERATIONS.map(op => ({ ...op }));
}
