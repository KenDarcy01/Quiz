// Copies the app (the play/ folder) into www/, the folder Capacitor packs into the iOS and Android apps.
// The game is native only (Ken, 2026-12-29): its page is play/app.html, which becomes www/index.html here,
// and _config.yml keeps it and its scripts off the website. GitHub Pages still serves the landing page,
// the policy pages, the /account/ page for email links and the browser watch page at /play/watch.html.
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const FILES = [
  'styles.css', 'manifest.webmanifest', 'watch.html', 'fonts',
  'js', 'icons', 'media', 'questions/questions.csv',
];

rmSync('www', { recursive: true, force: true });
mkdirSync('www/questions', { recursive: true });
for (const f of FILES) cpSync(`play/${f}`, `www/${f}`, { recursive: true });
cpSync('play/app.html', 'www/index.html');
console.log('Copied the app (play/) into www/');
