# portafolio-jg

**En producción: https://juanko.com**

Portafolio personal estático — 5 vistas (Lobby, Info, Work, Resume, 404) con i18n ES/EN, más los
portafolios anteriores archivados en [`/v2/`](https://juanko.com/v2/) (2026, generado con `scripts/archivar-version.sh`) y [`/v1/`](https://juanko.com/v1/) (2025).

**Stack:** vanilla JS + [Vite 8](https://vite.dev) (multi-página) + CSS por capas. Sin framework ni dependencias de runtime.

## Requisitos

| Herramienta | Versión |
|---|---|
| Node.js | **22** (recomendado, igual que CI) o 20.19+ |
| npm | 10+ |

## Instalación

```bash
npm ci        # instala exactamente lo de package-lock.json
# o
npm install
```

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción → `dist/` |
| `npm run preview` | Sirve `dist/` localmente (preview del build) |
| `npm run lint` | ESLint + Prettier (check) |
| `npm run format` | Prettier (write) sobre todo el repo |
| `npm test` | Ejecuta los tests de Vitest |
| `npm run cv:pdf` | Regenera el PDF del CV imprimiendo `/resume` (ES + EN) |
| `npm run deploy` | Publica en producción (lint + test + build + rsync) |

## Despliegue local

### 1. Servidor de desarrollo

```bash
npm run dev
```

Abre http://localhost:5173. Recarga automática (HMR) al guardar.

### 2. Build de producción

```bash
npm run build
```

Genera `dist/` con los 4 HTML, el archivo `v1/` y los assets con hash. Es exactamente lo que se sube a producción (ver *Despliegue en producción*).

### 3. Preview del build

```bash
npm run build && npm run preview
```

Sirve `dist/` en http://localhost:4173. Útil para verificar el bundle final antes de desplegar (mismo routing que `dev`).

### URLs locales

| Vista | Dev (`:5173`) | Preview (`:4173`) |
|---|---|---|
| Lobby | `/` | `/` |
| Info | `/info.html` | `/info.html` |
| Work | `/work.html` | `/work.html` |
| Resume | `/resume.html` | `/resume.html` |
| 404 | `/404.html` | `/404.html` |
| Archivo v1 | `/v1/index.html` | `/v1/index.html` |

> Las páginas enlazan a `/info.html` y `/work.html`. Las URLs limpias `/info` y `/work` las resuelve nginx en producción (ver `deploy/nginx.conf`).
>
> El archivo v1 se enlaza como `/v1/index.html`, no como `/v1/`: el dev server de Vite resuelve el directorio contra el `index.html` de la raíz y el enlace quedaría roto en desarrollo. En nginx funcionan las dos formas.

## QA

```bash
npm run lint   # ESLint + Prettier
npm test       # Vitest (tests de componentes, i18n, datos)
```

- **ESLint** (`eslint.config.js`): reglas recomendadas + `eqeqeq` (smart) + `prefer-const`; sin `no-unused-vars` para args/vars prefijados con `_`.
- **Prettier** (`.prettierrc.json`): dobles comillas, punto y coma, tab 2, `printWidth` 80. Ignora `*.md`, `dist/`, `node_modules/`, `referencia/`, `downloads/`, `.playwright-mcp/` y `public/v1/` (`.prettierignore`). El v1 está ahí porque es un archivo histórico: se conserva byte a byte como salió del servidor.
- **Vitest** (`tests/`): integridad de datos, i18n, LangToggle, colofón, currículum, hero-canvas, smoke.
- **CI** (`.github/workflows/ci.yml`): en `main`/PR → Node 22 → `npm ci` → `lint` → `test` → `build`.

## Pruebas manuales

Checklist recomendado antes de desplegar (útil para la fase de cambios UX/UI):

- [ ] **Lobby** (`/`): hero canvas reactivo al mouse (y autopiloto + toque en móvil), botones Info/Work, badges, footer.
- [ ] **Info** (`/info.html`): título, badge `¡HOLA!`, bloques SOBRE MÍ / EMAIL / FOCUS / EXTRA / RESUMEN / ON THE WEB / COLOFÓN, retrato, y el enlace `VERSIÓN ANTERIOR` del colofón hacia `/v1/`.
- [ ] **Work** (`/work.html`): lista de proyectos, expandir/colapsar detail, carrusel (scroll + flechas), bloque LET'S TALK.
- [ ] **Resume** (`/resume.html`): raíl (descarga, contacto, stack) + cuerpo, `?lang=en` fuerza el idioma, el botón descarga un PDF de **una sola página**, y `Cmd+P` da esa misma maqueta paginada (y al salir del diálogo la página vuelve a su aspecto oscuro).
- [ ] **404**: ruta desconocida muestra glitch `ERROR 404` + botón `Volver a /Lobby`.
- [ ] **LangToggle ES/EN**: cambia todo el texto, persiste (localStorage), sincronizado en nav.
- [ ] **Responsive**: móvil / tablet / desktop (p. ej. 375px, 768px, 1280px).
- [ ] **Favicon / OG**: icono en pestaña, `og-image.png` al compartir.
- [ ] **Consolas**: sin errores en devtools (JS/CSS).

> Para QA visual se usa Playwright MCP (artefactos en `.playwright-mcp/`, fuera del repo).

## Estructura

```
.
├── index.html info.html work.html            # entradas MPA
├── resume.html 404.html
├── vite.config.js                            # build MPA (5 entradas) → dist/
│                                             # + plugin `work-media` (ver abajo)
├── scripts/
│   ├── cv-pdf.sh                             # build + preview + imprime los dos idiomas
│   └── print-pdf.mjs                         # /resume → PDF de una página, vía CDP
├── deploy/
│   ├── nginx.conf                            # config de producción (Oracle)
│   ├── publish.sh                            # build + rsync (`npm run deploy`)
│   └── oracle.md                             # runbook del servidor
├── public/                                   # assets estáticos (copiados a dist/)
│   ├── favicon.svg apple-touch-icon.png
│   ├── og.svg og-image.png                   # Open Graph
│   ├── img/retrato.jpg                       # placeholder (Unsplash)
│   ├── img/work/<slug>/                      # capturas y clips de cada proyecto
│   ├── cv/juan-gutierrez-cv-{es,en}.pdf      # generado con `npm run cv:pdf`
│   └── v1/index.html                         # portafolio anterior, archivado
├── src/
│   ├── css/
│   │   ├── base/    (tokens, reset, typography)
│   │   ├── components/ (nav, hero, footer, lang-toggle, layout)
│   │   └── pages/   (lobby, info, work, resume, notfound)
│   └── js/
│       ├── components/ (page, nav, hero-canvas, footer, lang-toggle, colofon,
│       │               project-list, project-card, carousel)
│       ├── data/projects.js                  # única fuente de datos de Work
│       ├── i18n/    (index.js + locales es.json / en.json)
│       └── pages/   (index, info, work, resume, 404)
├── tests/                                    # Vitest
└── .github/workflows/ci.yml                  # CI: lint + test + build
```

## El PDF del CV

El PDF descargable de `/resume` **no se maqueta aparte**: se genera imprimiendo esa misma
página. La maqueta de papel es la clase `is-paper` de `src/css/pages/resume.css`, y sirve a
los dos destinos:

| Destino | Cómo se activa | Resultado |
|---|---|---|
| Descarga | `?pdf=1` | **una sola página** de 210 mm de ancho por el alto que haga falta |
| `Cmd+P` del visitante | evento `beforeprint` | la misma maqueta, paginada en el papel que elija |

```bash
npm run cv:pdf
```

Construye, sirve `dist/` en `:4173` y lanza `scripts/print-pdf.mjs` por idioma → `public/cv/`.
El resultado se versiona en git.

Ese script habla con Chrome por CDP en vez de usar `--print-to-pdf` porque hace falta
**esperar**: la página necesita las fuentes cargadas para medir su altura real, inyectar su
`@page` y anunciarlo en `data-pdf-alto-mm`. Con la bandera de línea de comandos Chrome
imprimía cuando se le acababa el tiempo virtual, llegara o no la medida — y el mismo comando
daba una página en un idioma y un A4 partido en dos en el otro.

**Si se toca el contenido del CV o el diseño de la página, hay que volver a ejecutarlo y
commitear los PDF**, o la descarga se queda con la versión anterior.

## Capturas de los proyectos

El carrusel de cada proyecto se llena solo con lo que haya en su carpeta. Para añadir una
captura a Loomcast basta con dejar el fichero aquí:

```
public/img/work/loomcast/06.jpg
```

No hay que tocar `projects.js` ni ninguna lista: el plugin `work-media` de `vite.config.js`
lee `public/img/work/<slug>/` y expone el módulo virtual `virtual:work-media`. Se hace en el
build porque el sitio es estático y el navegador no puede listar un directorio; en desarrollo,
añadir o borrar un fichero recarga la página.

- La carpeta debe llamarse igual que el `slug` del proyecto en `projects.js`.
- Formatos: `jpg`, `jpeg`, `png`, `webp`, `avif` para imagen; `mp4` y `webm` para vídeo.
- **El orden del carrusel es el del nombre del fichero**, en orden natural (`2.jpg` va antes
  que `10.jpg`). Renombrar es la forma de reordenar.
- Si una carpeta está vacía o no existe, ese proyecto simplemente no monta carrusel.

### Diapositivas animadas

Una diapositiva puede ser un vídeo, que es la forma de enseñar una animación —la entrada de una
portada, un menú que se abre— sin que haya que ir al sitio a verla. **Los ficheros que comparten
nombre son una sola diapositiva**, no varias:

```
public/img/work/cuquita/01.mp4     el clip
public/img/work/cuquita/01.jpg     su cartel
```

El `.jpg` no sale como diapositiva aparte: es el `poster` del vídeo, y es lo que se ve mientras
el clip no arranca. Si alguna vez conviene un `01.webm`, entra en la misma diapositiva como
fuente alternativa y el navegador elige (el webm va primero, porque el `<source>` que gana es el
primero que se sabe reproducir).

Los clips van **mudos, en bucle y sin `autoplay`**: los arranca el carrusel al desplegar la
tarjeta y los para al plegarla, así que una tarjeta cerrada no descarga ni reproduce nada. Con
`prefers-reduced-motion` no arrancan y se quedan en el cartel.

> Sobre el formato: en estas capturas —una foto quieta con una pantalla moviéndose dentro— **x264
> sale más pequeño que VP9**, así que hoy solo se publica `mp4`. Medido sobre el clip de entrada de
> Cuquita: mp4 crf 26 → 233 KB, frente a 460 / 331 / 270 KB en VP9 con crf 34, 40 y 44.

### Dimensiones

**Manda la altura, no el ancho**, así que puedes mezclar proporciones en el mismo carrusel: cada
imagen conserva la suya y todas quedan alineadas arriba y abajo. La diapositiva mide **350 px de
alto** en escritorio y **156 px** en móvil, y a 2× (pantallas retina) eso pide **700 px de alto**
en el fichero. Anchos resultantes en escritorio:

| Proporción | Fichero recomendado | Ocupa en pantalla |
|---|---|---|
| 16:10 | 1600×1000 | 560×350 |
| 3:2 (los placeholders) | 1600×1067 | 525×350 |
| 1:1 (cuadrada) | 1000×1000 | 350×350 |
| 9:16 (captura de móvil) | 700×1244 | 197×350 |

Con **700 px de alto** vas sobrado en cualquier caso; más allá solo pesa. Dos avisos:

- Las capturas de móvil salen como una tira estrecha (197 px de ancho): se ven, pero pierden
  fuerza al lado de una apaisada. Por eso las de Cuquita van compuestas de tres en tres dentro
  de un lienzo 16:10, sobre una foto del local — igual que las de MenuUnfolded.
- **Un vídeo tiene que traer los lados pares** (h264 con `yuv420p` lo exige): el lienzo de los
  clips es 1120×700 y no 1119×700 como el de los jpg.
- El reset aplica `max-width: 100%` a las imágenes, así que algo más ancho que la pista se
  recorta (`object-fit: cover`) en lugar de deformarse. En móvil la pista mide ~292 px, lo que
  admite hasta 16:9 sin recorte.

## Despliegue en producción

El sitio vive en una instancia **Oracle Cloud** y lo sirve **nginx** desde `/var/www/portafolio`.
El build se hace **siempre en local**: el servidor no tiene Node, y con ~950 MB de RAM un
`vite build` allí acabaría en OOM.

```bash
npm run deploy
```

Ese comando encadena lint → tests → build → `rsync --delete` → comprobación de la URL. Para
ensayar sin tocar nada:

```bash
npm run deploy -- --dry-run
```

Otras opciones: `--skip-checks`, `--help`, y `DEPLOY_HOST` / `DEPLOY_PATH` / `DEPLOY_URL` por
entorno. **No hace falta recargar nginx** al publicar: son ficheros estáticos.

El script se niega a publicar si faltan páginas en el build o si el destino no es escribible. No es
paranoia: va con `--delete`, así que un `dist/` a medias vaciaría el sitio.

### Piezas

| Fichero | Para qué |
|---|---|
| [`deploy/publish.sh`](deploy/publish.sh) | El script de publicación |
| [`deploy/nginx.conf`](deploy/nginx.conf) | Config de producción: TLS, `www` → apex, HTTP/2, gzip, cabeceras de seguridad, caché, URLs limpias y `error_page 404` |
| [`deploy/oracle.md`](deploy/oracle.md) | **Runbook**: inventario, alta inicial, rollback, TLS, troubleshooting y las trampas de esta máquina |

Si algo falla en producción, empieza por `deploy/oracle.md`. Su sección *Trampas de esta máquina*
recoge los cinco fallos que ya nos costaron tiempo una vez.

### Rollback

El portafolio anterior sigue en `/var/www/juanko.com/` en el servidor. Volver atrás es cambiar el
`root` de nginx y recargar; el comando exacto está en el runbook.
