// Категории расходов, палитра и 32 иконки для пользовательских категорий.

export const CATEGORY_PALETTE = [
  {
    "id": "blue",
    "label": "Синий",
    "color": "#2E56E8",
    "ink": "#2456E6",
    "soft": "#EAF0FF"
  },
  {
    "id": "cyan",
    "label": "Бирюзовый",
    "color": "#0B8FA8",
    "ink": "#08758D",
    "soft": "#E6F7FD"
  },
  {
    "id": "violet",
    "label": "Сиреневый",
    "color": "#7C67C5",
    "ink": "#6A55B0",
    "soft": "#F2EFFF"
  },
  {
    "id": "amber",
    "label": "Янтарный",
    "color": "#B7791F",
    "ink": "#9C5A12",
    "soft": "#FFF1DC"
  },
  {
    "id": "green",
    "label": "Зелёный",
    "color": "#1E8A63",
    "ink": "#0F7A55",
    "soft": "#E5F5EE"
  },
  {
    "id": "indigo",
    "label": "Индиго",
    "color": "#6A7DE8",
    "ink": "#4A5DD8",
    "soft": "#EEF0FF"
  },
  {
    "id": "coral",
    "label": "Коралловый",
    "color": "#C8574D",
    "ink": "#9C3D36",
    "soft": "#FCEDEC"
  },
  {
    "id": "sky",
    "label": "Небесный",
    "color": "#2C86C9",
    "ink": "#1B6B9E",
    "soft": "#E8F3FC"
  }
];

export const CATEGORIES = [
  {
    "id": "housing",
    "label": "Жильё",
    "color": "#2E56E8",
    "ink": "#2456E6",
    "soft": "#EAF0FF",
    "paletteId": "blue",
    "icon": "home"
  },
  {
    "id": "food",
    "label": "Продукты",
    "color": "#0B8FA8",
    "ink": "#08758D",
    "soft": "#E6F7FD",
    "paletteId": "cyan",
    "icon": "basket"
  },
  {
    "id": "transport",
    "label": "Транспорт",
    "color": "#6A7DE8",
    "ink": "#4A5DD8",
    "soft": "#EEF0FF",
    "paletteId": "indigo",
    "icon": "bus"
  },
  {
    "id": "cafe",
    "label": "Кафе",
    "color": "#B7791F",
    "ink": "#9C5A12",
    "soft": "#FFF1DC",
    "paletteId": "amber",
    "icon": "coffee"
  },
  {
    "id": "health",
    "label": "Здоровье",
    "color": "#1E8A63",
    "ink": "#0F7A55",
    "soft": "#E5F5EE",
    "paletteId": "green",
    "icon": "heart"
  },
  {
    "id": "fun",
    "label": "Развлечения",
    "color": "#7C67C5",
    "ink": "#6A55B0",
    "soft": "#F2EFFF",
    "paletteId": "violet",
    "icon": "film"
  }
];

export const INCOME_CATEGORY = { id: 'income', label: 'Доход', color: '#0F7A55', ink: '#0F7A55', soft: '#E5F5EE', icon: 'briefcase' };

export const CATEGORY_ICON_NAMES = ["home","basket","coffee","bus","heart","film","wallet","briefcase","receipt","target","gift","book","music","gamepad","plane","car","pet","phone","laptop","dumbbell","graduation","star","calendar","clock","chart","info","lock","search","filter","plus","check","list"];
export const CATEGORY_ICON_LABELS = {
  "home": "Дом",
  "basket": "Корзина",
  "coffee": "Кофе",
  "bus": "Автобус",
  "heart": "Сердце",
  "film": "Кино",
  "wallet": "Кошелёк",
  "briefcase": "Портфель",
  "receipt": "Чек",
  "target": "Цель",
  "gift": "Подарок",
  "book": "Книга",
  "music": "Музыка",
  "gamepad": "Геймпад",
  "plane": "Самолёт",
  "car": "Машина",
  "pet": "Животное",
  "phone": "Телефон",
  "laptop": "Ноутбук",
  "dumbbell": "Спорт",
  "graduation": "Образование",
  "star": "Звезда",
  "calendar": "Календарь",
  "clock": "Часы",
  "chart": "График",
  "info": "Информация",
  "lock": "Замок",
  "search": "Поиск",
  "filter": "Фильтр",
  "plus": "Плюс",
  "check": "Галочка",
  "list": "Список"
};

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
export const PALETTE_BY_ID = Object.fromEntries(CATEGORY_PALETTE.map(p => [p.id, p]));

export function cloneDefaultCategories() {
  return CATEGORIES.map(c => ({ ...c }));
}

export function paletteFor(id) {
  return PALETTE_BY_ID[id] || CATEGORY_PALETTE[0];
}

export function getCategory(id, type = 'expense', categories = CATEGORIES) {
  if (id === 'income' || type === 'income') return (categories || CATEGORIES).find(c => c.id === 'income') || INCOME_CATEGORY;
  return (categories || CATEGORIES).find(c => c.id === id) || (categories || CATEGORIES)[0] || CATEGORIES[0];
}

export function categoryLabel(op, categories = CATEGORIES) {
  return op.type === 'income' ? 'Доход' : getCategory(op.category, 'expense', categories).label;
}

export function categoryIconLabel(icon) {
  return CATEGORY_ICON_LABELS[icon] || 'Иконка';
}
