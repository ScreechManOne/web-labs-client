# TaskFlow — клієнтська частина

Клієнт системи управління задачами TaskFlow (ЛР 4–6 з ОК «Вебпрограмування»), що працює з сервером [web-labs-api](https://github.com/ScreechManOne/web-labs-api) (ЛР 1–3).

**Автор:** Подзюбанчук Тимур Артемович, група ІПЗ-41 · GitHub: [ScreechManOne](https://github.com/ScreechManOne)

## Демо
- Клієнт (Vercel): https://web-labs-client.vercel.app
- Сервер (Render): https://taskflow-api-tu3a.onrender.com · Swagger: https://taskflow-api-tu3a.onrender.com/api-docs
- Безкоштовний сервер Render засинає без запитів: перший вхід може тривати до хвилини.
- Тестовий вхід: `timur@taskflow.local` / `Password123` (адміністратор: `admin@taskflow.local` / `Password123`)

## Предметна область і мета
TaskFlow допомагає невеликим командам вести проєкти та задачі: канбан-дошка, призначення виконавців, коментарі, сповіщення й оновлення в реальному часі.

## Можливості
**Сервер:** реєстрація/вхід (JWT + refresh-ротація, Argon2id), ролі USER/MODERATOR/ADMIN, CRUD користувачів, проєктів, задач, коментарів, файловий сервіс, пошук/фільтри/пагінація, Socket.io (кімнати, сповіщення з типами й пріоритетами, онлайн-статус, відновлення пропущених подій), Swagger.

**Клієнт:**
- ЛР4: Vite + React 19 + TypeScript, Tailwind CSS 4 (власна тема через `@theme`, темний режим), React Router, Axios з інтерсепторами, ESLint + Prettier, ErrorBoundary, аліас `@/`, змінні середовища, хелпери форматування, компоненти Button / Input / Card / Badge / Loading, Header / Footer / Layout.
- ЛР5: вхід і реєстрація (React Hook Form + Zod 4), Zustand зі `persist` (`auth-storage`), Protected Routes з поверненням на початкову сторінку, дашборд, CRUD користувачів (список, створення, редагування, видалення з підтвердженням, деталі), TanStack Query, пагінація, пошук з debounce, сортування, toast-сповіщення, skeleton-завантаження, breadcrumbs, адаптивний сайдбар.
- ЛР6: Socket.io-клієнт (`useSocketConnection`, `useSocketEvent`), дзвіночок сповіщень (до 50, лічильник непрочитаних), онлайн-статус, оновлення списку користувачів у реальному часі (`users:changed`), модальні діалоги, вкладки, випадаючий список з пошуком (Headless UI), канбан-дошка з drag and drop (dnd-kit, миша і клавіатура), графік (Recharts — лише в чанку дашборду), нескінченна прокрутка задач, завантаження аватара з попереднім переглядом і обрізанням, календар термінів, rich text редактор (Tiptap, lazy), анімації (motion), code splitting, PWA з офлайн-режимом, SEO/Open Graph, CI/CD (GitHub Actions → Vercel), тести (Vitest + Testing Library).

## Технології
React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · React Router 8 · Axios · TanStack Query 5 · Zustand 5 · React Hook Form + Zod 4 · Socket.io-client · Headless UI 2 · dnd-kit · Recharts 3 · react-easy-crop · react-day-picker · Tiptap · motion · vite-plugin-pwa · Vitest 5.

Сервер: Node.js 24 LTS · Express 5 · PostgreSQL 14+ · Prisma 7 · JWT · Argon2id · Multer · Swagger · helmet · express-rate-limit · Socket.io.

## Локальний запуск
**Сервер** (репозиторій web-labs-api):
```bash
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma generate
npm run db:seed
npm run dev            # http://localhost:3000
```
**Клієнт:**
```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3000/api, VITE_SOCKET_URL=http://localhost:3000
npm run dev            # http://localhost:5173
npm run build && npm run preview   # перевірка PWA/офлайн
```

## Розгортання
- **Клієнт — Vercel:** імпорт репозиторію; змінні `VITE_API_URL`, `VITE_SOCKET_URL`; `vercel.json` перенаправляє всі шляхи на `index.html`. Автодеплой — GitHub Actions (`.github/workflows/deploy.yml`, секрети `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`; Git-інтеграцію Vercel вимкнути, щоб не було подвійних деплоїв). Альтернатива — `netlify.toml`.
- **Сервер — Render:** build `npm ci && npx prisma generate`, start `node src/server.js`, pre-deploy `npx prisma migrate deploy`. Після деплою клієнта задати на сервері `FRONTEND_URL` і перезапустити.

| Змінна | Де | Призначення |
|---|---|---|
| VITE_API_URL | клієнт | адреса REST API |
| VITE_SOCKET_URL | клієнт | адреса Socket.io (без /api) |
| DATABASE_URL | сервер | PostgreSQL |
| JWT_SECRET, REFRESH_TOKEN_SECRET | сервер | секрети токенів |
| JWT_EXPIRES_IN, REFRESH_TOKEN_EXPIRES_IN | сервер | строк дії токенів |
| FRONTEND_URL | сервер | CORS і Socket.io |
| UPLOAD_DIR, MAX_FILE_SIZE | сервер | файловий сервіс |

## Структура
```
src/
├── components/
│   ├── common/      — Button, Input, Card, Badge, Loading, FormField, Skeleton, Table, Pagination,
│   │                  Breadcrumbs, ErrorBoundary, ConfirmDialog, Tabs, SearchSelect, NotificationBell,
│   │                  OnlineStatus, KanbanBoard, StatsChart, ImageUpload, DatePicker, RichTextEditor
│   ├── layout/      — Header, Footer, Sidebar, Layout
│   └── ProtectedRoute.tsx
├── pages/           — Home, About, NotFound, Login, Register, Dashboard, UsersList, UserForm,
│                      UserDetail, Tasks, TaskDetail, Profile
├── services/        — api.ts (Axios + інтерсептори), *.service.ts, socket.ts
├── stores/          — authStore, notificationStore, onlineStore (Zustand)
├── schemas/         — auth.schema.ts, user.schema.ts (Zod)
├── hooks/           — useTheme, useDebounce, useSocket
├── types/           — api.types.ts
├── utils/           — format.ts, errors.ts
├── constants/
└── test/            — setup.ts і тести
```
Сервер: див. README репозиторію web-labs-api.

## Скріншоти
| | |
|---|---|
| Головна | ![Головна](screenshots/home.png) |
| Дашборд з канбан-дошкою | ![Дашборд](screenshots/dashboard.png) |
| Стрічка задач (пошук, нескінченна прокрутка) | ![Задачі](screenshots/tasks.png) |
| CRUD користувачів | ![Користувачі](screenshots/users.png) |
| Форма створення з валідацією | ![Форма](screenshots/user-create.png) |
| Оновлення в реальному часі (два вікна) | ![Realtime](screenshots/realtime.png) |
| Темна тема | ![Темна тема](screenshots/dark.png) |

## Продуктивність (Lighthouse, розгорнута версія)
Замір: Lighthouse 13.7 через [PageSpeed Insights](https://pagespeed.web.dev/analysis/https-web-labs-client-vercel-app/d9n7vhuo37emzr6za68b4j?form_factor=mobile), мобільний профіль (Moto G Power, повільний 4G), 08.12.2026.

| Performance | Accessibility | Best Practices | SEO | Initial JS (gzip) | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| 99 | 100 | 100 | 91 | ≈ 181 КБ | 0,9 с | 2,0 с | 10 мс | 0 |

INP у лабораторному замірі Lighthouse не вимірюється (потрібні реальні взаємодії користувачів); його лабораторний відповідник — Total Blocking Time. Початковий JS: `react` 81,3 КБ + `index` 99,7 КБ (gzip, з `vite build`); решта сторінок завантажується ліниво (`React.lazy`).

![Lighthouse](screenshots/lighthouse.png)

## Безпека
JWT access-токен (15 хв) + refresh-токен з ротацією і виявленням повторного використання; паролі — Argon2id; CORS лише для `FRONTEND_URL`; валідація даних на сервері й клієнті (Zod); Prisma захищає від SQL-ін'єкцій; React екранує виведення (XSS); helmet; rate limiting для API, входу та WebSocket-подій. Секрети не зберігаються у `VITE_*` змінних.

## Документація API
Swagger: `/api/docs` (та `/api-docs`) на сервері; WebSocket-події — у README сервера.

## Тестування
```bash
npm run lint
npm test          # Vitest: NotificationBell, ConfirmDialog, UsersListPage
npm run build
```
Сервер: `npm test` (node:test + supertest: auth, files, socket).
