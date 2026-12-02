# Brote

Prototipo de una app botánica: tu jardín con recordatorios de riego, un diario de fotos por planta, un jardín en pixel art que crece con tus cuidados, una comunidad de fotos reales y una enciclopedia de plantas.

**Pruébala:** https://hoshirouo.github.io/brote/

## Versión de prueba

Esta versión funciona sin cuentas ni servidor: las plantas, los riegos y las fotos se guardan solo en el navegador de quien la usa (IndexedDB). Por eso:

- Cada persona ve únicamente su propio jardín y sus publicaciones.
- La identificación de plantas con IA todavía no está conectada; para probar el flujo se elige la especie de una lista.
- Desde **Perfil → Datos de prueba** se puede borrar todo y empezar de cero.

## Archivos

| Archivo | Qué es |
|---|---|
| `brote/index.html` | La app completa (HTML, CSS y JavaScript). |
| `brote/local-runtime.js` | Guarda los datos en el navegador para la versión de prueba. Es la pieza que se cambiará al conectar un servidor real. |
| `build.mjs` | Arma la carpeta `docs/` que publica GitHub Pages. |
| `docs/` | El sitio publicado. Se genera; no se edita a mano. |

## Actualizar el sitio

```
node build.mjs
git add -A
git commit -m "Describe el cambio"
git push
```

GitHub Pages publica el contenido de `docs/` en la rama `main` y tarda uno o dos minutos en actualizarse.
