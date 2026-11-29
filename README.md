# Конструктор страницы

Простое учебное приложение: на страницу можно накидать блоки (заголовок, текст, кнопка), выбрать блок мышкой, поменять текст или удалить.  
Всё на **нативном DOM**: `createElement`, `appendChild`, `remove`, `replaceChildren`, `addEventListener`, `classList`, `dataset`, `textContent`.

## Демо

https://timmakh.github.io/dom-color-converter/

(репозиторий пока с старым названием, внутри уже этот проект)

## Запуск

```
npx serve .
```

## Структура

| Файл | Зачем |
|------|--------|
| `index.html` | разметка |
| `css/style.css` | стили |
| `js/blocks.js` | создание блоков |
| `js/main.js` | события и работа с DOM |

## Технологии

HTML, CSS, JavaScript (ES-модули). Без React, jQuery и т.п.

## Автор

Tim Makh — задание по DOM для колледжа.