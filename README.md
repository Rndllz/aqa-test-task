# aqa-test-task

Автотесты для тестового приложения https://qa-a.recruitment.mediamarslab.com/ (Playwright + TypeScript).

## Важно

Каждый запрос к API (кроме `POST /api/applications`) требует заголовок `X-Access-Key`.
Через обычный браузер без dev tools в приложение не зайти — ключ нужно передавать программно,
что и делает `playwright.config.ts` через `extraHTTPHeaders`.

## Установка

```bash
npm install
npx playwright install
cp .env.example .env
```

Заполни `.env`:
- `X_ACCESS_KEY`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` — выдаются один раз на `/vacancy-application.html`.
- `ANALYTICS_BASIC_USER` / `ANALYTICS_BASIC_PASSWORD` — Basic Auth для `GET /api/analytics/events` (см. задание).

## Запуск

```bash
npm test          # все тесты
npm run test:ui   # только UI
npm run test:api  # только API
npm run report    # HTML-отчёт последнего прогона
```
