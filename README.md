# Конструктор блоков

Учебный мини-сайт: на страницу добавляются блоки (заголовок, текст, кнопка). Элементы создаются в JavaScript через **нативный DOM**.

## Демо

https://timmakh.github.io/dom-color-converter/

## Что показывает по DOM

- `document.querySelector` — находим поля и контейнеры
- `document.createElement` — создаём `div`, `h3`, `p`, `button`, `li`
- `appendChild` — вставляем блоки на страницу и в список
- `remove` — удаляем блок
- `addEventListener` — клики по кнопкам
- `classList.add` / `classList.remove` — прячем надпись «пусто»
- `dataset` — тип блока и номер
- `textContent` — текст без innerHTML

## Запуск

```
npx serve .
```

Открыть ссылку из консоли (нужен сервер из‑за модулей).

## Структура

```
index.html
css/style.css
js/blocks.js   — сборка одного блока
js/main.js     — кнопки и список
```

## Автор

Tim Makh. Практика по DOM, колледж.