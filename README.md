# Конвертер цветов

Небольшой сайт для учебы: меняем цвет между форматами **HEX** и **RGB**.  
JavaScript работает с DOM без библиотек (только `querySelector`, `addEventListener`, `textContent`, `style`).

## Ссылка на сайт

https://timmakh.github.io/dom-color-converter/

## Что делает

- поле HEX и три поля R, G, B
- при вводе в одном месте обновляются остальные
- блок предпросмотра и стандартный `input type="color"`

## Технологии

HTML, CSS, JavaScript (модули `import` / `export`).

## Как запустить у себя

В папке проекта:

```
npx serve .
```

Потом открыть адрес из консоли (например http://localhost:3000).

## Файлы

- `index.html` — страница
- `css/style.css` — оформление
- `js/color.js` — формулы перевода
- `js/main.js` — обработка событий и DOM

## Автор

Tim Makh, 2025. Задание по DOM для колледжа.