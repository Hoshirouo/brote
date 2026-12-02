// Genera la versión de prueba para GitHub Pages en la carpeta docs/.
// Uso: node build.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';

const page = readFileSync('brote/index.html', 'utf8');
const favicon = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><path d="M14 25V13" fill="none" stroke="#2C7046" stroke-width="2" stroke-linecap="round"/><path d="M14 15.5C14 10.2 10.6 7 5 7c0 5.3 3.4 8.5 9 8.5Z" fill="#DAEADD" stroke="#2C7046" stroke-width="1.6"/><path d="M14 13c0-4.8 3.2-8 8.5-8 0 4.8-3.2 8-8.5 8Z" fill="#DAEADD" stroke="#2C7046" stroke-width="1.6"/></svg>'
);

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Brote: tu jardín con recordatorios de riego, diario de fotos, jardín en pixel art y enciclopedia de plantas. Versión de prueba.">
<meta name="theme-color" content="#2C7046">
<link rel="icon" href="${favicon}">
<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,-apple-system,"Segoe UI",sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>
<script src="local-runtime.js"></script>
</head>
<body>
${page}
</body>
</html>
`;

mkdirSync('docs', { recursive: true });
writeFileSync('docs/index.html', html);
copyFileSync('brote/local-runtime.js', 'docs/local-runtime.js');
writeFileSync('docs/.nojekyll', '');
console.log('Listo: docs/index.html y docs/local-runtime.js');
