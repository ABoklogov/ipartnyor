# ipartnyor — вводная для фронтенд-разработчика

## 1. Что это

B2B SaaS: загрузка счетов/заявок, распознавание (OCR + LLM), таблица результатов, RAG-чат по документации.
Бэкенд — **FastAPI** (Python 3.12), фронт сейчас — **серверные Jinja-шаблоны + vanilla JS** (без сборки).

- Прод: **https://ipartnyor.ru**
- Репозиторий: `https://github.com/Machine-Magician/ipartnyor` (ветка `main`)
- Сервер: Ubuntu 24.04, Docker Compose, за Caddy (HTTPS)

## 2. Где лежит фронт

```
templates/index.html   — разметка (Jinja, но почти чистый HTML)
static/app.js          — вся клиентская логика (vanilla JS, ~13 КБ)
static/style.css       — стили
static/samples/        — примеры файлов
```

Сборки нет: файлы отдаются как есть. После правок достаточно обновить `static/` и перезапустить контейнер.

## 3. Как запустить локально

```bash
git clone https://github.com/Machine-Magician/ipartnyor.git
cd ipartnyor
cp .env.example .env      # заполнить минимум JWT_SECRET
docker compose up --build
# http://localhost:8000
```

Для живой правки фронта без пересборки — в `docker-compose.yml` добавить:

```yaml
    volumes:
      - ./static:/app/static
      - ./templates:/app/templates
```

Тогда `app.js`/`style.css` правятся на лету (обновление — Ctrl+F5).

## 4. Аутентификация

- После входа сервер ставит **httponly-cookie** `ipartnyor_token` (JWT).
- Фронт не хранит токен в `localStorage` — только отправляет cookie (`credentials: "same-origin"`).
- `401` — сессии нет: показать экран входа.
- `403` — доступ ограничен: в `app.js` уже есть баннер с текстами про истёкший trial, лимит документов и неподтверждённую почту.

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
3. Язык интерфейса — русский, тексты ошибок уже сформулированы в `app.js` (`friendlyAuthError`).
4. `static/app.js` — один файл; при разрастании можно разбивать на модули, но без сборщика (ES-модули браузер поддержит).
5. Мобильная вёрстка — приветствуется, текущий CSS минимальный.

## 8. Деплой

```bash
git push origin feature/...
# после мержа в main на сервере:
cd /opt/ipartnyor
git pull            # или scp изменённых файлов
docker compose up -d --build
```

Если фронт переедет в отдельный контейнер (SPA на React/Vue), схема будет такой:

```
Caddy:  /      → frontend:80
        /api   → ipartnyor:8000
```

В этом случае нужен отдельный `Dockerfile` со сборкой и маршрут в `/opt/proxy/Caddyfile`.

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
