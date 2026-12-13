# Выгрузка Figma (.fig → JSON)

Файл Figma «НГ сайт» (экспорт 2026-12-13 13:51 UTC, `figma-meta.json`) распакован и декодирован локально без Figma MCP.

- `extracted-design.json` — все страницы (Design, Internal Only Canvas, Components, User flow, Specification, References), фреймы, компоненты (вместе с вариантами), экземпляры (с применёнными переопределениями текста/цветов), переменные (`variables`: цвета, интервалы, типографика, вьюпорты, сетки). У каждого узла: `x,y,w,h` (относительно родителя), `fills` (HEX + имя переменной), `strokes`, `layout` (auto-layout), `text` (шрифт, размер, line-height, letter-spacing, выравнивание, символы).
- `../specification/specification.txt` — дословный текст Specification (`58:1512`).
- `../specification/design-comments.txt` — дословные комментарии дизайнера на макете.
- `../{desktop,tablet,mobile}/screens.md` — читаемый каталог всех экранов с абсолютными координатами.
- `tools/` — скрипты распаковки/декодирования (Node.js, `kiwi-schema`; запускались из `/workspace/fig-extract/` — зависимость в проект НЕ добавлялась): `decode.mjs` (canvas.fig → message.json), `tree.mjs` (дерево), `extract.mjs` (чистый JSON), `catalog.mjs` (screens.md).
- Исходный `.fig` и распакованные изображения в репозиторий не добавлены (бинарные); нужные ресурсы скопированы: `../assets/logo-garland.png` (гирлянда логотипа) и `../references/` (8 референсов).

Строки в тексте Figma используют U+2028 как перенос строки.
