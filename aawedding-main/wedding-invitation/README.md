# Свадебный сайт — Александр и Алиса

Проект на Astro 5. Публикация через GitHub Pages.

## Публикация

Репозиторий: `elissstyle/aawedding`.
Проект находится в папке `wedding-invitation/`.
Сайт собирается GitHub Actions из этой папки и публикуется по адресу:

`https://elissstyle.github.io/aawedding/`

В `astro.config.mjs` уже настроены `site` и `base: '/aawedding'`. Не удаляйте `base`: он нужен для корректной загрузки стилей, изображений, музыки, видео и favicon на GitHub Pages.

## Фотографии

Все фотографии уже находятся в `public/images/`. Для замены сохраняйте имена файлов и формат WebP:

- `cover.webp` — фото пары на обложке.
- `winter-background.webp` — фон обложки.
- `bow.webp` — зелёный атласный бант.
- `rings.webp` — обручальные кольца.
- `thuja-cover.webp` — ветка туи на обложке.
- `thuja-intro.webp` — ветка туи в блоке приглашения.
- `thuja-calendar.webp` — ветка туи в календаре.
- `thuja-facts.webp` — ветка туи в блоке важных фактов.
- `gallery-01.webp` … `gallery-05.webp` — фотографии галереи.
- `venue-01.webp` … `venue-03.webp` — фотографии Марьяж Холла.
- `dress-tulle.webp` — фатин в блоке дресс-кода.
- `final.webp` — финальная фотография пары.

## Видео

В `public/video/` уже находится `Proposal.mp4` — горизонтальное видео «Как это было».

Загрузите туда второй файл с точным именем `invitation.mp4` — вертикальное видео «Видеоприглашение». Сейчас этого файла в архиве нет, поэтому второй видеоплеер появится, но не сможет воспроизвести ролик, пока вы не добавите файл.

Рекомендуемый экспорт обоих видео: MP4, кодек H.264, звук AAC. Не используйте HEVC/H.265 — он может не воспроизводиться в браузерах.

## Музыка

`public/audio/let-it-snow.mp3` — музыка для винилового проигрывателя.

## Google Таблицы

Адрес Google Apps Script прописан в `src/config/wedding.ts`. Рабочий серверный код находится в `apps-script/Code.gs`. Не меняйте endpoint, если не разворачиваете новую версию Apps Script.

## Запуск локально

Установите Node.js 22 или новее, затем выполните в папке `wedding-invitation/`:

```bash
npm install
npm run dev
```

Production-сборка:

```bash
npm run build
```
