# Север — лендинг ателье

Сайт ателье городской одежды «Север». Пять секций: шапка, первый экран, коллекция, манифест с вопросами и форма записи. Интерфейс собран из библиотеки [sever-ui-kit](https://github.com/dnm-emu/sever-ui-kit): меню, кнопки, вкладки, карточки, аккордеон, поля и модальные окна. Переключатель в шапке меняет светлую и тёмную тему.

## Запуск

```bash
npm install
npm run dev
```

Сайт откроется на http://localhost:5173.

Сборка:

```bash
npm run build
```

Готовые файлы лежат в `dist`.

## Зависимость

`sever-ui-kit` подключён в `package.json` как GitHub-пакет:

```json
"sever-ui-kit": "github:dnm-emu/sever-ui-kit"
```

Публичный пакет: https://github.com/dnm-emu/sever-ui-kit

Стили библиотеки импортируются в `src/main.tsx`.

## Деплой

- Лендинг: https://dnm-emu.github.io/sever-landing/
- Репозиторий: https://github.com/dnm-emu/sever-landing
- Storybook библиотеки: https://dnm-emu.github.io/sever-ui-kit/
