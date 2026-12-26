// Семантические токены «Сальдо». Используются превью и Figma-плагином.
export const C = {
  bg: '#F4F6FB',
  surface: '#FFFFFF',
  ink: '#111C33',
  'ink-2': '#4D5B76',
  'ink-3': '#637087',
  border: '#E3E8F1',
  'border-strong': '#C9D3E4',
  accent: '#2456E6',
  'accent-deep': '#1B3FBF',
  'accent-soft': '#EAF0FF',
  'accent-border': '#C7D6FF',
  cyan: '#0B8FA8',
  'cyan-soft': '#E6F7FD',
  'cyan-ink': '#08758D',
  positive: '#0F7A55',
  'positive-soft': '#E5F5EE',
  danger: '#BE3340',
  'danger-soft': '#FDECEE',
  'danger-border': '#F4C9CE',
  warning: '#9C5A12',
  'warning-soft': '#FFF1DC',
  navy: '#071B45',
  'hero-sub': '#EAF0FF',
  'chart-1': '#2E56E8',
  'chart-2': '#0B8FA8',
  'chart-3': '#6A7DE8',
  'chart-4': '#B7791F',
  'chart-5': '#1E8A63',
  'chart-6': '#7C67C5'
};

export const CATEGORY_COLORS = [C['chart-1'], C['chart-2'], C['chart-3'], C['chart-4'], C['chart-5'], C['chart-6']];

export const R = {
  xs: 8, sm: 12, md: 16, lg: 20, xl: 24, '2xl': 28, '3xl': 32, '4xl': 40, '5xl': 56,
};

export const FONT = { family: 'Inter', regular: 'Regular', medium: 'Medium', semibold: 'Semi Bold', bold: 'Bold' };

export const WEIGHT_TO_STYLE = { 400: 'Regular', 500: 'Medium', 600: 'Semi Bold', 700: 'Bold' };

const descriptions = {
  bg: 'Фон приложения - светлый холодный нейтральный.',
  surface: 'Поверхность карточек и полей на светлом фоне.',
  ink: 'Основной текст и финансовые суммы.',
  'ink-2': 'Вторичный текст, подписи и неактивные элементы.',
  'ink-3': 'Третичный текст и placeholder на белой поверхности.',
  border: 'Тонкая обводка карточек и полей.',
  'border-strong': 'Усиленная обводка контролов.',
  accent: 'Основной акцент, ссылки и активные состояния.',
  'accent-deep': 'Глубокий синий для нажатия и тёмного конца градиента.',
  'accent-soft': 'Мягкая подложка выбранных элементов.',
  'accent-border': 'Обводка выбранного элемента и фокуса.',
  cyan: 'Графический акцент, линия расходов.',
  'cyan-soft': 'Подложка иконок транспорта.',
  'cyan-ink': 'Текст и иконки на голубой подложке.',
  positive: 'Доход и успешное состояние.',
  'positive-soft': 'Подложка успешного состояния.',
  danger: 'Ошибка и удаление.',
  'danger-soft': 'Подложка ошибки.',
  'danger-border': 'Обводка опасного действия.',
  warning: 'Предупреждение и категория «Кафе».',
  'warning-soft': 'Тёплая подложка иконок кафе.',
  navy: 'Тёмно-синий вспомогательный цвет.',
  'hero-sub': 'Вторичный текст на синем градиенте.',
  'chart-1': 'Категория «Жильё» и первая серия.',
  'chart-2': 'Категория «Продукты» и вторая серия.',
  'chart-3': 'Категория «Транспорт».',
  'chart-4': 'Категория «Кафе».',
  'chart-5': 'Категория «Здоровье».',
  'chart-6': 'Категория «Развлечения».',
};

export function buildDtcg() {
  const color = { $type: 'color', $description: 'Семантическая палитра «Сальдо». Все значения проверены на контраст на этапе дизайна.' };
  for (const [name, value] of Object.entries(C)) {
    color[name] = { $value: value, $description: descriptions[name] || 'Семантический цвет.' };
  }
  const fontSize = { $type: 'dimension', $description: 'Типографическая шкала Inter.' };
  Object.entries({ micro: 10, caption: 11, small: 12, body: 14, lead: 16, h3: 20, h2: 24, h1: 32, display: 36, hero: 52 }).forEach(([name, px]) => {
    fontSize[name] = { $value: `${px}px`, $description: `Размер Inter ${px}px.` };
  });
  const spacing = { $type: 'dimension', $description: 'Ритм на базе 4px.' };
  Object.entries({ '0': 0, '1': 4, '2': 8, '3': 12, '4': 16, '5': 20, '6': 24, '7': 28, '8': 32, '10': 40, '14': 56 }).forEach(([name, px]) => {
    spacing[name] = { $value: `${px}px`, $description: `Шаг сетки ${px}px.` };
  });
  const radius = { $type: 'dimension', $description: 'Скругления поверхностей.' };
  Object.entries({ sm: 12, md: 16, lg: 20, xl: 24, '2xl': 28, full: 999 }).forEach(([name, px]) => {
    radius[name] = { $value: `${px}px`, $description: `Радиус ${px}px.` };
  });
  return {
    $schema: 'https://design-tokens.github.io/community-group/format/',
    $description: 'Дизайн-токены «Сальдо» - персональный финансовый трекер. Семантический слой: цвета, размеры, ритм, скругления.',
    color, fontSize, spacing, radius,
    font: {
      family: { $type: 'fontFamily', $value: ['Inter', 'Arial', 'sans-serif'], $description: 'Основное семейство интерфейса.' },
      weight: {
        regular: { $type: 'fontWeight', $value: 400, $description: 'Обычное начертание.' },
        medium: { $type: 'fontWeight', $value: 500, $description: 'Среднее начертание.' },
        semibold: { $type: 'fontWeight', $value: 600, $description: 'Полужирное начертание.' },
        bold: { $type: 'fontWeight', $value: 700, $description: 'Жирное начертание для сумм.' }
      }
    },
    motion: {
      fast: { $type: 'duration', $value: '120ms', $description: 'Быстрая обратная связь.' },
      base: { $type: 'duration', $value: '180ms', $description: 'Переходы контролов.' },
      slow: { $type: 'duration', $value: '240ms', $description: 'Появление панелей.' }
    }
  };
}
