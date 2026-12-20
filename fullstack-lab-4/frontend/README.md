# CommentClassifier (ЛР №4)

Веб-приложение для анализа пользовательских отзывов: определение, какой он (положительный / отрицательный) и классификация по категориям (персонал, скорость, качество, общий).

Во время работы реализована аутентификация и авторизация на основе пары токенов **access token (JWT) + refresh token** (с хранением хешей в PostgreSQL и возможностью отзыва при выходе), а также защита приватных API-маршрутов и клиентских экранов.

## Стек технологий

- **Backend:** Python, FastAPI, SQLAlchemy, PostgreSQL, Pydantic, `python-jose`, `passlib[bcrypt]`
- **Frontend:** React, TypeScript, Vite, React Router DOM
- **Контроль версий:** Github

## Реализованная функциональность (ЛР №4)

- **Регистрация и вход:** пароли хранятся в PostgreSQL в виде bcrypt-хешей.
- **Два токена:**
  - `access_token` (JWT, срок действия — 15 минут) для доступа к защищённому API;
  - `refresh_token` (срок действия — 7 дней, в БД хранится SHA-256 хеш) для обновления `access_token` с ротацией.
- **Защита маршрутов:**
  - приватные эндпоинты `/comments` доступны только авторизованному пользователю;
  - каждый пользователь может просматривать, изменять и удалять только свои комментарии;
  - на frontend приватные страницы (`/`, `/analyze`, `/history`) обёрнуты в `ProtectedRoute`.
- **Выход из системы (`logout`):** очистка токенов на клиенте (`localStorage`) и отзыв `refresh_token` в БД (`is_revoked = true`).

## Структура проекта

```text
fullstack-lab-4/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── deps.py               # Проверка Bearer JWT (get_current_user)
│   │   │   └── routes/
│   │   │       ├── auth.py           # /auth/register, /login, /refresh, /logout, /me
│   │   │       └── comments.py       # Защищённый CRUD для комментариев
│   │   ├── core/
│   │   │   ├── config.py             # Загрузка переменных окружения
│   │   │   └── security.py           # bcrypt-хеширование и работа с JWT
│   │   ├── db/session.py             # Подключение к PostgreSQL и сессии SQLAlchemy
│   │   ├── models/                   # User, Comment, RefreshToken
│   │   ├── schemas/                  # Pydantic-схемы запросов и ответов
│   │   ├── services/                 # auth_service, comment_service, classifier
│   │   └── main.py                   # Точка входа FastAPI и настройка CORS
│   ├── .env.example                  # Пример конфигурации без секретов
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── app/                      # App, MainLayout, ProtectedRoute
│       ├── entities/                 # auth (AuthContext), comment (типы, карточка)
│       ├── features/                 # auth-form, comment-analyze, comment-filter
│       ├── pages/                    # Dashboard, Analyze, History, Login
│       └── shared/                   # api/http.ts (автообновление токена), ui/
└── docs/screenshots/