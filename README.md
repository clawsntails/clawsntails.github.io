# Claws & Tails

Статический промосайт студии на Astro и Tailwind CSS 4. Vite входит в Astro и обслуживает локальный предпросмотр с автообновлением.

## Локальная разработка

Откройте папку `clawsntails.github.io` в VS Code. Для работы подойдёт актуальный Node.js 24 LTS. Рекомендуемые расширения проекта — Astro и Tailwind CSS IntelliSense.

Один раз установите зависимости из lock-файла, затем запустите сервер. Команды для PowerShell на Windows:

```powershell
npm.cmd ci
npm.cmd run dev
```

Откройте [локальный сайт](http://127.0.0.1:4321/). В VS Code сервер также запускается через **Tasks: Run Task** → **Astro: Start dev server**. Для остановки нажмите `Ctrl+C` в терминале сервера. На macOS и Linux используйте `npm`.

Чтобы проверить готовую сборку:

```powershell
npm.cmd run build
npm.cmd run preview
```

Итоговые файлы находятся в `dist/`.

## Страницы и материалы

- `src/pages/index.astro` — главная страница. Для новой страницы игры добавьте, например, `src/pages/games/kitty-vs-zombies.astro`.
- `src/layouts/SiteLayout.astro` — общий HTML-шаблон. Цвета и глобальные стили задаются в `src/styles/global.css`.
- Скриншоты для обработки Astro можно хранить в `src/assets/`. Файлы, которым нужен постоянный URL, кладите в `public/`. Например, `public/videos/trailer.mp4` будет доступен по `/videos/trailer.mp4`.
- Юридические страницы лежат в `src/pages/kitty-vs-zombies/` и доступны по `/kitty-vs-zombies/terms/` и `/kitty-vs-zombies/privacy/`. Их общие стили лежат в `public/kitty-vs-zombies/legal.css`.

## GitHub Pages

Выберите **GitHub Actions** в **Settings → Pages → Build and deployment → Source**. Проверьте, что в поле **Custom domain** указан `clawsntails.com`.

Workflow `.github/workflows/deploy.yml` собирает и публикует сайт при пуше в `main`. Его также можно запустить вручную через **Actions → Deploy to GitHub Pages → Run workflow**.
