# ipartnyor — вводная для фронтенд-разработчика

## 1. Что это

B2B SaaS: загрузка счетов/заявок, распознавание (OCR + LLM), таблица результатов, RAG-чат по документации.
Бэкенд — **FastAPI** (Python 3.12), фронт — **Vue 3 SPA** (Vite + TypeScript).

- Прод: **https://ipartnyor.ru**
- Репозиторий: `https://github.com/Machine-Magician/ipartnyor` (ветка `main`)
- Сервер: Ubuntu 24.04, Docker Compose, за Caddy (HTTPS)

## 2. Где лежит фронт

```
src/            — исходники Vue 3 SPA (FSD: app/pages/widgets/features/entities/shared)
public/         — статика, которая копируется в dist как есть
dist/           — production-сборка (создаётся `npm run build`)
```

На сервере собранный фронт лежит в `/opt/ipartnyor/frontend` и раздаётся отдельным контейнером
`ipartnyor-frontend` (Caddy, сеть `ml_network`).

## 3. Как запустить локально

```bash
npm ci
npm run dev
# http://localhost:5173
```

В dev-режиме `/api` проксируется на бэкенд. По умолчанию — `http://127.0.0.1:8000`; чтобы ходить в прод,
создай `.env.local`:

```
VITE_API_PROXY_TARGET=https://ipartnyor.ru
```

Сборка и предпросмотр:

```bash
npm run build
npm run preview
```

## 4. Аутентификация

- После входа сервер ставит **httponly-cookie** `ipartnyor_token` (JWT).
- Фронт не хранит токен в `localStorage` — только отправляет cookie (`credentials: "same-origin"`).
- `401` — сессии нет: показать экран входа.
- `403` — доступ ограничен: фронт показывает текст из `detail` (истёкший trial, лимит документов, неподтверждённая почта).

**Три способа получить доступ:**

| Способ | Эндпоинт | Особенность |
|---|---|---|
| Регистрация | `POST /api/register` | после регистрации нужен подтверждённый email |
| Вход | `POST /api/login` | обычный email + пароль |
| Демо на 24 ч | `POST /api/request-trial` `{email}` | приходит письмо со ссылкой на `/api/verify?token=...` |
| Вход по коду | `POST /api/demo-login` `{code}` | без почты, без лимитов (для партнёров) |

## 5. Контракт API

Все пути под `/api`. Формат — JSON, кроме загрузки файлов (`multipart/form-data`) и экспорта (`xlsx`).

### Авторизация
| Метод | Путь | Тело / параметры | Ответ |
|---|---|---|---|
| POST | `/api/register` | `{email, password}` | `{access_token, user}` + cookie |
| POST | `/api/login` | `{email, password}` | `{access_token, user}` + cookie |
| POST | `/api/logout` | — | `{status:"ok"}` |
| GET | `/api/me` | — | `{id, email}` |
| POST | `/api/request-trial` | `{email}` | `{status, message}` |
| GET | `/api/verify` | `?token=...` | `303` редирект на `/` + cookie |
| POST | `/api/demo-login` | `{code}` | `{access_token, user}` + cookie |

### Таблица (счета/заявки)
| Метод | Путь | Назначение |
|---|---|---|
| POST | `/api/table/upload` | загрузить файл(ы) на обработку |
| POST | `/api/table/ingest` | приём готового JSON (использует n8n) |
| GET | `/api/table/invoices` | список обработанных счетов |
| GET | `/api/table/export.xlsx` | выгрузка в Excel |
| POST | `/api/table/repairs/upload` | загрузить заявки |
| POST | `/api/table/repairs/ingest` | приём JSON заявок |
| GET | `/api/table/repairs` | список заявок |
| GET | `/api/table/repairs/export.xlsx` | выгрузка заявок в Excel |

### Прочее
| Метод | Путь | Назначение |
|---|---|---|
| POST | `/api/pdf/fix` | поворот/исправление PDF (multipart `file`) |
| POST | `/api/chat/confirm` | подтверждение действия в RAG-чате |
| GET/POST | `/api/notes` | список/создание заметок |
| GET/PUT/DELETE | `/api/notes/{id}` | заметка |

`/api/table/ingest` и `/api/table/repairs/ingest` защищены заголовком `X-Ingest-Token` (значение — `INGEST_TOKEN` из `.env`), это интеграция с n8n, не для браузера.

## 6. Ошибки

Формат ошибок FastAPI:

```json
{ "detail": "Пробный доступ истёк. Оформите подписку, чтобы продолжить." }
```

Коды:

- `400` — неверные данные (сюда же недействительная ссылка trial);
- `401` — не авторизован / неверный пароль / неверный код;
- `403` — доступ ограничен (trial истёк, лимит, почта не подтверждена);
- `409` — email уже зарегистрирован;
- `500` — внутренняя ошибка (смотреть логи контейнера).

## 7. Правила работы

1. **Не менять контракты API** (`/api/...`, имена полей) без согласования — на них завязаны n8n-интеграции.
2. **Не хранить секреты во фронте** (ключи, токены, пароли). Всё, что чувствительное, — только на сервере.
3. Язык интерфейса — русский; текст ошибки API берётся из `detail` через общий `getApiErrorMessage`.
4. Фронт — Vue 3 SPA на Vite с FSD-структурой; сборка обязательна (`npm run build`), `dist/` в git не коммитится.
5. Мобильная вёрстка — приветствуется, текущий CSS минимальный.

## 8. Деплой

Прод: **https://ipartnyor.ru**
Сервер: `root@82.147.89.74` (доступ по SSH-ключу).

### 8.1. Фронт (SPA)

```bash
npm ci
npm run build
rsync -az --delete dist/ root@82.147.89.74:/opt/ipartnyor/frontend/
```

`rsync --delete` удаляет старые хэшированные ассеты. Контейнер `ipartnyor-frontend` после деплоя
перезапускать не нужно — Caddy читает файлы с диска.

Проверка:

```bash
curl -I https://ipartnyor.ru/
curl -I https://ipartnyor.ru/invoices
curl -I https://ipartnyor.ru/api/me   # 401 — API доступен через прокси
```

`index.html` отдаётся с `Cache-Control: no-cache`, `/assets/*` — с `immutable`, поэтому после деплоя
достаточно обычного обновления страницы.

### 8.2. Caddy

Конфиг: `/opt/proxy/Caddyfile`. Схема маршрутов:

```caddyfile
ipartnyor.ru, www.ipartnyor.ru {
    encode gzip

    handle /api/* {
        reverse_proxy ipartnyor:8000
    }

    handle /docs* {
        reverse_proxy ipartnyor:8000
    }

    handle /openapi.json {
        reverse_proxy ipartnyor:8000
    }

    handle /health {
        reverse_proxy ipartnyor:8000
    }

    handle /static/* {
        reverse_proxy ipartnyor:8000
    }

    handle {
        reverse_proxy ipartnyor-frontend:80
    }
}
```

После изменения конфига:

```bash
ssh root@82.147.89.74
cp /opt/proxy/Caddyfile /opt/proxy/Caddyfile.bak-$(date +%Y%m%d-%H%M%S)
docker exec proxy caddy validate --config /etc/caddy/Caddyfile
docker restart proxy
```

### 8.3. Бэкенд

```bash
cd /opt/ipartnyor
git pull
docker compose up -d --build
```

## 9. Что не передавать в переписке

- `.env` (там JWT_SECRET, SMTP-пароль, INGEST_TOKEN);
- доступы к серверу и пароли — только через менеджер паролей;
- ключи DeepSeek/Replicate.

## 10. Чек-лист приёмки нового дизайна

- [ ] вход по email+паролю, регистрация, выход;
- [ ] блок «Получить доступ на 24 часа» работает (письмо приходит);
- [ ] блок «Войти по коду» работает;
- [ ] баннеры `403` отображаются человеческим текстом;
- [ ] загрузка счёта → строка появляется в таблице;
- [ ] выгрузка Excel открывается;
- [ ] мобильная ширина 375 px без горизонтального скролла;
- [ ] никаких секретов в JS/HTML.
