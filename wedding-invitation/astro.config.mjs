import { defineConfig } from 'astro/config';

// Статическая сборка: сайт размещается на Vercel, анкета будет обращаться
// к отдельному обработчику Google Apps Script.
export default defineConfig({
  output: 'static'
});
