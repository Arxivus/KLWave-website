# KL Wave — Backend API

Backend сайта и Telegram Mini App — единая экосистема с общей PostgreSQL, пользователями, заявками и расчётом стоимости.

Исходники: `backend/`  
Переиспользованный код Mini App: `services/costCalculator`, `integrations/telegramNotify`, `integrations/yougile*`, модели `brief`, `userBase`, `sendLeadPayload`.

---

## Быстрый старт

```bash
cd backend
cp .env.example .env
npm install
npm run db:create
npm run db:migrate
npm run dev
```

Сервер по умолчанию: `http://localhost:3000`

Сайт и Mini App используют **одну** PostgreSQL: `kl_wave_miniapp`.  
`DATABASE_URL` в `backend/.env` должен совпадать с `C:/KL-Wave-tg-miniapp/backend/.env`.

---

## Структура БД

### `users`

| Поле | Тип | Описание |
|------|-----|----------|
| `id` | SERIAL PK | Идентификатор |
| `email` | TEXT UNIQUE | Email для входа |
| `password_hash` | TEXT | bcrypt-хеш пароля |
| `role` | `user_role` ENUM | `USER` (текущая), `COMPANY_ADMIN`, `KLWAVE_EMPLOYEE` (зарезервированы) |
| `telegram_id` | BIGINT UNIQUE | Связь с Telegram (опционально) |
| `name` | TEXT | Имя |
| `phone` | TEXT | Телефон |
| `company_name` | TEXT | Компания |
| `created_at` | TIMESTAMPTZ | Дата регистрации |
| `updated_at` | TIMESTAMPTZ | Дата обновления профиля |

### `refresh_tokens`

| Поле | Тип | Описание |
|------|-----|----------|
| `id` | SERIAL PK | |
| `user_id` | FK → `users` | Владелец |
| `token_hash` | TEXT UNIQUE | SHA-256 хеш refresh token |
| `expires_at` | TIMESTAMPTZ | Срок действия |
| `created_at` | TIMESTAMPTZ | |

### `calculator_briefs` (новый калькулятор)

| Поле | Тип | Описание |
|------|-----|----------|
| `id` | SERIAL PK | |
| `task_index` | INTEGER | Индекс задачи в costForm (0, 1, 2…) |
| `selected_options` | JSONB | Массив массивов selectedText по шагам |
| `quantity` | INTEGER | Количество (для per-device pricing) |
| `calculated_cost` | INTEGER | Оценка в ₽ |
| `created_at` | TIMESTAMPTZ | |

### `contact_submissions` (заявки)

| Поле | Тип | Описание |
|------|-----|----------|
| `id` | SERIAL PK | ID заявки |
| `calculator_brief_id` | FK → `calculator_briefs` | Выборы калькулятора |
| `brief_payload` | JSONB | Сырой JSON / legacy-бриф |
| … | | остальные поля без изменений |

Таблица **`briefs` удалена** — старые записи перенесены в `brief_payload` (`source: legacy_brief`).

---

## Авторизация

### JWT Access Token

- Заголовок: `Authorization: Bearer <accessToken>`
- Срок: `JWT_ACCESS_EXPIRES_IN` (по умолчанию `15m`)
- Payload: `{ userId, role }`

### Refresh Token

- Выдаётся при регистрации и входе
- Хранится в БД как SHA-256 хеш
- Срок: `JWT_REFRESH_EXPIRES_IN` (по умолчанию `7d`)
- Ротация при `POST /api/auth/refresh`

### Роли

| Роль | Статус |
|------|--------|
| `USER` | Активна — регистрация и ЛК |
| `COMPANY_ADMIN` | Зарезервирована |
| `KLWAVE_EMPLOYEE` | Зарезервирована |

---

## calculateCost

Единый сервис из Mini App: `backend/src/services/costCalculator/`.

### Формула

```
subtotal = base_price[projectType]
         + Σ add_price[audience]
         + Σ add_price[functions]
calculatedCost = round(subtotal × multiplier[deadlines])
```

Коэффициенты читаются из `backend/storage/coefficients.xlsx` (кэш по `mtime`).

### Endpoints

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/calculatedCost` | Совместимость с Mini App |
| GET | `/api/calculatedCost` | То же для сайта |

**Параметры (приоритет `briefJson`):**

- `briefJson` — URI-encoded JSON-массив `[type, audience, functions, deadlines]`
- или OpenAPI: `type`, `audience[]`, `functions[]`, `deadlines`

**Пример запроса:**

```http
GET /api/calculatedCost?type=Веб-приложение&audience=Клиенты%20(внешние)&functions=Авторизация&deadlines=Средне%20(1-3%20месяца)
```

**Пример ответа:**

```json
{ "calculatedCost": 850000 }
```

**Ошибка:**

```json
{ "code": "COEFF_MISSING_KEY", "message": "Не найдена базовая цена..." }
```

---

## Endpoints

### Auth

| Метод | Путь | Auth | Описание |
|-------|------|------|----------|
| POST | `/api/auth/register` | — | Регистрация |
| POST | `/api/auth/login` | — | Вход |
| POST | `/api/auth/refresh` | — | Обновление access token |
| POST | `/api/auth/logout` | — | Отзыв refresh token |

**POST `/api/auth/register`**

Запрос:

```json
{
  "email": "user@example.com",
  "password": "securepass123",
  "name": "Артём Конышев"
}
```

Ответ `201`:

```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "role": "USER",
    "telegramId": null,
    "name": "Артём Конышев",
    "phone": null,
    "companyName": null,
    "createdAt": "2026-06-08T12:00:00.000Z"
  },
  "accessToken": "eyJ...",
  "refreshToken": "a1b2c3..."
}
```

**POST `/api/auth/login`**

Запрос:

```json
{ "email": "user@example.com", "password": "securepass123" }
```

Ответ `200` — как при регистрации.

**POST `/api/auth/refresh`**

```json
{ "refreshToken": "a1b2c3..." }
```

---

### Профиль

| Метод | Путь | Auth |
|-------|------|------|
| GET | `/profile`, `/api/profile` | Bearer |
| PATCH | `/profile`, `/api/profile` | Bearer |

**PATCH `/api/profile`**

```json
{
  "name": "Артём Конышев",
  "phone": "+7 900 000-00-00",
  "companyName": "KL Wave",
  "telegramId": 123456789
}
```

Ответ:

```json
{ "user": { "id": 1, "email": "user@example.com", "role": "USER", ... } }
```

---

### Заявки (личный кабинет)

| Метод | Путь | Auth |
|-------|------|------|
| GET | `/applications`, `/api/applications` | Bearer |
| GET | `/applications/:id`, `/api/applications/:id` | Bearer |
| POST | `/applications`, `/api/applications` | Bearer |

**GET `/api/applications?limit=50&offset=0`**

```json
{
  "items": [
    {
      "id": 42,
      "name": "Артём Конышев",
      "companyName": "KL Wave",
      "phone": "+7 900 000-00-00",
      "email": "user@example.com",
      "comment": null,
      "status": "NEW",
      "source": "website_application",
      "calculatedCost": 850000,
      "calculatorBriefId": 7,
      "calculatorBrief": {
        "id": 7,
        "taskIndex": 0,
        "selectedOptions": [["Веб-приложение"], ["Авторизация"]],
        "quantity": 1,
        "calculatedCost": 850000
      },
      "createdAt": "2026-06-08T12:00:00.000Z"
    }
  ],
  "total": 1,
  "limit": 50,
  "offset": 0
}
```

**POST `/api/applications`** — `UserBase` + опционально `calculatorBrief` (новый калькулятор) или legacy `brief`:

```json
{
  "name": "Артём Конышев",
  "companyName": "KL Wave",
  "phone": "+7 900 000-00-00",
  "additionally": "Нужна консультация",
  "calculatorBrief": {
    "taskIndex": 0,
    "selectedOptions": [["Веб-приложение"], ["Авторизация"]],
    "quantity": 1,
    "calculatedCost": 850000
  }
}
```

Ответ `201`:

```json
{
  "success": true,
  "applicationId": 42,
  "calculatorBriefId": 7,
  "calculatedCost": 850000,
  "integrations": {
    "telegramSent": true,
    "yougileQueued": true
  }
}
```

---

### Форма обратной связи (сайт)

| Метод | Путь | Auth |
|-------|------|------|
| POST | `/api/feedback` | Опционально (если Bearer — привязывается `user_id`) |

Структура запроса (соответствует `FeedbackForm` на фронте):

```json
{
  "name": "Фамилия Имя Отчество",
  "phone": "+7 900 000-00-00",
  "email": "client@example.com",
  "comment": "Интересует разработка Mini App"
}
```

Ответ `201`:

```json
{
  "success": true,
  "applicationId": 43,
  "message": "Заявка принята",
  "integrations": {
    "telegramSent": true,
    "yougileQueued": false
  }
}
```

Ошибка валидации `400`:

```json
{ "errors": ["email must be a valid email address"] }
```

---

### Совместимость с Telegram Mini App

| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/api/get` | Проверка API |
| POST | `/api/send` | Отправка лида (массив `brief` или объект) |
| POST | `/sendContacts` | OpenAPI-алиас |
| GET | `/calculatedCost` | Расчёт стоимости |
| GET | `/health` | Healthcheck |

---

## Интеграции

### Telegram

- Модуль: `backend/src/integrations/telegramNotify.js`
- Env: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
- Вызывается после сохранения любой заявки
- Без env — тихий пропуск (`skippedReason: missing_env`)

### YouGile CRM

- Модули: `yougileAuth`, `yougileCrmTask`, `yougileTaskChat`, `yougileQueue`
- Env: `YOUGILE_API_URL`, `YOUGILE_API_KEY` (или login/password/companyId), `YOUGILE_CRM_COLUMN_ID`, `YOUGILE_INBOX_TASK_ID`
- Создаёт задачу в колонке CRM + опционально сообщение в чат «входящие»
- Ошибки CRM **не откатывают** сохранение в PostgreSQL

---

## Переменные окружения

См. `backend/.env.example`:

| Переменная | Назначение |
|------------|------------|
| `PORT` | Порт HTTP-сервера |
| `DATABASE_URL` | PostgreSQL `kl_wave_miniapp` (как в Mini App) |
| `CORS_ORIGINS` | Разрешённые origin |
| `JWT_ACCESS_SECRET` | Секрет access JWT |
| `JWT_REFRESH_SECRET` | Секрет refresh JWT |
| `COEFFICIENTS_XLSX_PATH` | Путь к Excel коэффициентов |
| `TELEGRAM_*` | Уведомления |
| `YOUGILE_*` | CRM |

---

## Обработка ошибок

| Код | Ситуация |
|-----|----------|
| 400 | Ошибки валидации (`errors: string[]`) |
| 401 | Невалидный/просроченный JWT |
| 409 | Email уже занят / telegramId занят |
| 500 | Ошибка БД или сервера |
| 503 | Файл коэффициентов недоступен (`COEFF_FILE_MISSING`) |

Интеграции Telegram/YouGile логируют ошибки, но не меняют HTTP-статус успешного сохранения заявки.

---

## Миграции

Файлы: `backend/db/migrations/`

1. `001` — `briefs`, `contact_submissions` (как в Mini App)
2. `002` — `brief_payload`
3. `003` — `users`, `refresh_tokens`
4. `004` — расширение заявок (`user_id`, `email`, `status`, `source`, …)

```bash
npm run db:migrate
```
