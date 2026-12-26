# Сальдо

Персональный финансовый трекер: учёт расходов и доходов, категории (базовые и свои),
журнал операций и аналитика (структура трат и динамика за шесть месяцев).

Приложение работает без сервера: операции и категории хранятся в браузере (IndexedDB + localStorage).

**Демо:** https://nikitapirnyk.github.io/saldo/

## Стек

- React 19, Vite 8, React Router 7, CSS с дизайн-токенами, Context API
- Vitest (модульные тесты), Playwright (сценарий E2E)
- GitHub Pages (Actions)

## Запуск

Нужен Node.js 20+.

```bash
cd app
npm ci
npm run dev        # http://127.0.0.1:5173
```

```bash
npm run build      # сборка в app/dist
npm run preview    # http://127.0.0.1:4173
npm test           # модульные тесты
npm run test:e2e   # сценарий E2E
```

Можно запустить REST-сервер: `npm run api` (порт 3001) и задать `VITE_API_URL`.

## Структура

```
app/              React-приложение
  src/            api, components, context, data, lib, pages, styles
  mock-api/       опциональный REST-сервер для разработки
design/           макеты, UI-кит, токены и экспорт в Figma
docs/             учебные задания и комплект документов
```

## Публикация

Workflow `.github/workflows/pages.yml` собирает `app` с `VITE_BASE=/saldo/` и публикует на GitHub Pages.
Для прямых ссылок копия `index.html` кладётся в `404.html`.

Сайт: https://nikitapirnyk.github.io/saldo/
