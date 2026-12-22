# MEMORIA — Registro del proyecto portafolio

Archivo de continuidad: leerlo al empezar cualquier sesión nueva.

## Estado actual
- **EN PRODUCCIÓN:** https://juanko.com sirve el portafolio nuevo desde el 03/09/2026 (T6.8). Rollback en `deploy/oracle.md`.
- **Fase:** 5 **completa** (T5.1–T5.4 ✅) + **pasada de rediseño** (R1–R9 ✅, commits `542e602` y `e0d1a16`). Siguiente: **Fase 6 — Deploy en `juanko.com` + cierre** (replanteada el 02/09 con el servidor ya inventariado; ver `plan.md` §7).
- **Última actualización:** 07/09/2026. **`/resume` está en producción** desde ese día.
- **Fase 8 (07/09/2026):** copy nuevo del bonus del colofón y **currículum en web en `/resume`** (5ª vista MPA), con enlace en el footer y PDF descargable **generado desde la propia página** (`npm run cv:pdf`). La fuente de verdad del CV pasa a ser `resume.*` en los locales; el PDF de `cv/` (fuera del repo) queda como material histórico.
- **Destino fijado:** `https://juanko.com` en la raíz de la instancia Oracle `ssh juankoweb` (168.75.106.115), que ya sirve MindCheck y el portafolio antiguo. DNS y certificado TLS de `juanko.com`+`www` ya existen: no hace falta tocar el registrador para publicar.
- **T6.2 ✅:** `canonical`/`og:*`/`twitter:image` ya apuntan a `https://juanko.com`. El despliegue ya no tiene bloqueantes de contenido.
- **Fase 7 cerrada.** El usuario añadió las reglas ICMP (T7.6b) y rotó la `OPENAI_API_KEY` (T7.7) el 03/09/2026. Queda abierto solo **T7.6c**: cuatro DNS huérfanos siguen apuntando al servidor y dan error de certificado.
- **Ojo con los IDs:** la Fase 6 se renumeró el 02/09/2026 en orden de ejecución (T6.1–T6.11). El commit `941adbf` habla de «T6.3» refiriéndose al README, que ahora es **T6.1**. Tabla de equivalencias al final de la Fase 6 en `plan.md`.
- **Fase 9 (21/09/2026):** **Cuquita Restaurant** entra en `/work` y el carrusel aprende a montar vídeo. Es el primer proyecto cuyo valor está en cómo se mueve, así que sus diapositivas se reproducen en vez de ser capturas fijas: nueve en total, tres de ellas clips. El fondo de las composiciones lo eligió el usuario (`referencia/cuquita-bg.png`, el plato con la sopa y el arroz).
- **Cómo actualizar:** editar "Estado actual" + añadir fila en "Log" al terminar cada tarea (1 commit = 1 tarea, `T#.# desc`).

## Decisiones tomadas (no reabrir sin motivo)
| # | Decisión | Motivo |
|---|---|---|
| 1 | Vite **vanilla** (sin framework), **multi-página** | Portfolio estático, ligero, sin dependencias |
| 2 | 4 vistas: `/` Lobby, `/info` Aboutme, `/work` Work+detail, `404` | Estructura de la referencia fayemi.design |
| 3 | **Sin** página secreta `/256` | Petición del usuario |
| 4 | Idioma: **ES primero** (texto cerrado en `plan.md` §4), **EN después** (T5.2) | i18n JSON por idioma |
| 5 | `SHOUTS` de la ref → sustituido por `EXTRA` (idiomas, disponibilidad, carnet B) | Sin premios/citas aún |
| 6 | Botones: MenuUnfolded → `Site vivo` + `Repo`; Loomcast, NuxoAsist, MindCheck → `Repo` | Solo MenuUnfolded tiene URL pública |
| 7 | Hero: **canvas generativo** reactivo al mouse (sin Three.js). Desde R7, **autopiloto** (curva de Lissajous) cuando no hay ratón + respuesta al toque | Visual pendiente; el canvas es el vehículo. En móvil no hay `pointermove`, así que sin autopiloto quedaba inerte |
| 8 | Imágenes: **Unsplash** descargadas a `public/img/` | Placeholders hasta tener las reales |
| 9 | Git: **GitHub público** | Petición del usuario |
| 10 | QA: ESLint + Prettier + Vitest (tests clave) | Buenas prácticas sin sobrecargar |
| 11 | Deploy: **instancia Oracle Cloud** (nginx + build estático) | Infra del usuario |
| 12 | `cv/`, `brand/`, `referencia/` **fuera del repo público** (`.gitignore`) | CV = datos personales; referencia = material de un sitio de terceros |
| 13 | Vite **8.x**: entradas MPA en `input` de primer nivel de `vite.config.js` | Así documenta Vite 8 (`build.rollupOptions` quedó proxy de `rolldownOptions`) |
| 14 | Google Fonts: **Playfair Display** (display serif) + **Inter** (body) + **JetBrains Mono** (mono) | Equivalencias de Suisse Works/Intl/Mono de la ref (T1.2 adelantado a tokens.css) |
| 15 | ~~Paleta verde de la ref: bg `#080808`, glow `#90ff21`~~ → **sustituida en `542e602` por paleta espresso cálida**: bg `#20150e`, panel `#2c1c12`, superficie `#4f382a`, glow `#ff6a3c`, texto `#f3ece1`, crema `#f0ebe4` | La verde era calco de fayemi.design; la cálida es identidad propia. La crema define los bloques de acento (About Me, Let's Talk, footer) |
| 16 | Hero: **sin imagen Unsplash** de base; glow radial CSS como sustituto | Una cara genérica no encaja con el grid abstracto; el glow mantiene la estética de la ref |
| 17 | i18n: `data-i18n` = texto único (`textContent`); **`data-list`** = array (renderiza `<li>` en `apply()`) | Listas planas (FOCUS/EXTRA) sin hardcode ni render manual; los bloques estructurados (RESUMEN/COLOFÓN) se construyen en `info.js` |
| 18 | SEO: base canonical/OG = **`https://juanko.com`** (fijada en T6.2; antes placeholder `juanko6.github.io/portafolio`) | `twitter:site` omitido (sin handle X confirmado) |
| 19 | OG image: **SVG fuente** (`og.svg`) → raster `og-image.png` 1200×630 vía `sips` (macOS nativa) | No hay rsvg/imagemagick/sharp/PIL; `sips` convierte SVG a tamaño nativo sin padding (a diferencia de `qlmanage`, que lo hace cuadrado) |
| 20 | Reloj CET **retirado** del header (R6) y sus ficheros **borrados** en T6.10 | Petición del usuario. Al no importarlo nadie, Vite nunca lo metió en el bundle: borrarlo no cambió nada en producción |
| 21 | Bloque **crema** (`.cream-section` en `layout.css`) como recurso de acento compartido: About Me en `/info`, Let's Talk en `/work` | Rompe el muro oscuro sin inventar un componente por página |
| 22 | Carrusel: **bucle circular continuo** derecha→izquierda, arranca al expandir la tarjeta. Sin pausa al pasar el ratón | La pausa por hover lo congelaba: al desplegar, el carrusel aparece bajo el cursor y `mouseenter` lo paraba |
| 23 | La posición del carrusel se acumula en una variable JS, no releyendo `scrollLeft` | El navegador cuantiza `scrollLeft` al escribirlo; realimentar ese valor desvía la velocidad |
| 24 | Commits **solo a nombre del autor** (sin `Co-Authored-By`) y directos a `main`, sin ramas intermedias | Petición del usuario |
| 25 | El portafolio nuevo vive en la **raíz de `juanko.com`**; el antiguo (un solo HTML) se **versiona en el repo** como `public/v1/index.html` y se sirve en `/v1/`, enlazado desde el **colofón** | Petición del usuario. Meterlo en `public/` lo deja en git y lo despliega el mismo rsync, sin regla extra de nginx. El colofón es la nota de cierre de la página (créditos de autoría, tipografía, herramientas): el sitio de un portafolio para decir «esta es la versión anterior» |
| 26 | Publicación: **build en local + `rsync`** con `deploy/publish.sh`; sin GitHub Actions de deploy | El servidor no tiene Node y solo quedan ~300 MB de RAM libres sin swap: compilar allí no es viable. Manual = sin secretos ni claves de deploy en GitHub |
| 27 | **memearena se borra entero** del servidor (contenedor, datos, dos configs de nginx y su certificado) | Proyecto de la universidad ya terminado. Su `memearena.juanko.com` además apuntaba por error a `:3000`, que es el frontend de MindCheck. Rompe `memearena-ionic.vercel.app`: impacto aceptado |
| 28 | El despliegue va a `/var/www/portafolio` y **`/var/www/juanko.com/` se conserva** hasta pasar el smoke test | Rollback en un paso: devolver el `root` anterior y recargar nginx |
| 29 | El colofón se extrae a `components/colofon.js` (antes eran funciones locales de `info.js`) | `info.js` es una entrada de página: monta y construye al importarse, así que no se puede importar en un test. El componente sí |
| 30 | El enlace al v1 apunta a **`/v1/index.html`**, no a `/v1/` | El dev server de Vite resuelve `/v1/` al lobby nuevo (fallback al `index.html` raíz), así que en desarrollo el enlace quedaba roto. En nginx funcionarían las dos formas. Además el resto del sitio ya enlaza `/info.html` y `/work.html` |
| 31 | `public/v1/` en `.prettierignore` | Es un archivo histórico: se conserva byte a byte como salió del servidor, salvo los dos metadatos de SEO |
| 32 | `http2` va como opción del `listen` y **solo en el server de `juanko.com`** | nginx **1.18**: `http2 on;` no existe (es 1.25.1+). La opción del `listen` es del socket :443, no del `server`: una vez basta, dos dan `duplicate listen options` y tumban toda la config. Primero se omitió porque la declaraba `mindcheck.juanko.com`; al borrar ese bloque en T6.7 el sitio cayó a HTTP/1.1 y hubo que añadirla |
| 33 | **HSTS activado el 28/11/2026** (`max-age=15768000`, sin `includeSubDomains`) | Estuvo comentado desde el estreno porque se cachea meses y es difícil de revertir. Se activa al confirmarse el sitio estable, y a raíz de los CV en PDF que enlazaban a `http://juanko.com/`: el 301 llevaba a HTTPS, pero ese primer salto en claro hacía saltar el aviso del lector de PDF y de los antivirus. Sigue sin `includeSubDomains` por `bitacora`, `cuquita` y `sivit.juanko.com`. Va repetido en los tres `location` con `add_header` propio, o `/cv/*.pdf` y `/assets/` se servirían sin él |
| 34 | **MindCheck se borra del servidor** (02/09/2026), no solo memearena | Decisión del usuario: apenas se usaba y prefiere redesplegarlo con calma más adelante. Se rescató únicamente el `.env`; base de datos y 51 MB de PDFs subidos se dan por perdidos. El código está en `github.com/juanko6/MindCheck` |
| 35 | Los secretos rescatados viven **fuera del repo**, en `~/Documents/mindcheck-env-backup-2026-09-02.env` (chmod 600) | El repo del portafolio es público: ahí no puede entrar un `.env` con `OPENAI_API_KEY`, `SECRET_KEY` y `MAIL_PASSWORD`. Conviene rotar la clave de OpenAI |
| 36 | **UFW no protege los puertos publicados por Docker** | Docker mete DNAT en `nat/PREROUTING`: el tráfico va por `FORWARD` y nunca pasa por `INPUT`, donde vive UFW. Si vuelve MindCheck, publicar como `127.0.0.1:puerto:puerto`; confiar en reglas de UFW es confiar en nada |
| 37 | `docker` y `containerd` **desactivados** mientras no haya contenedores | Consumían 136 MB de los 956 de la máquina para no ejecutar nada. Siguen instalados: `sudo systemctl enable --now docker` los devuelve |
| 38 | Hardening hecho **con la máquina vacía**, no antes | Tras retirar MindCheck y memearena no había nada que romper: el reinicio por kernel solo tumbaba el portafolio v1 durante 40 s. Era la ventana de menor riesgo |
| 39 | `publish.sh` **se niega a publicar** si faltan páginas del build o el destino no es escribible | Va con `rsync --delete`: un `dist/` vacío o a medias vaciaría el servidor. El guardián cuesta cinco líneas y evita el único fallo irreversible del script |
| 40 | `.DS_Store` **excluido en el rsync**, no borrado de `public/` | Vite copia `public/` entera y macOS los regenera solos: borrarlos sería una batalla perdida. La exclusión es el arreglo duradero, y además evita publicar los nombres de ficheros del directorio |

## Fuentes del proyecto
- `referencia/` — HTML guardado + 4 screenshots de fayemi.design (estilo objetivo)
- `cv/CV-JuanGutierrez-experiencia-completa.pdf` — fuente de los textos (ES)
- `brand/*.ai` — ficheros de marca (Adobe Illustrator, aún no extraídos)

## Pendiente / abierto
**Fase 6 cerrada el 03/09/2026** (detalle completo en `plan.md` §3 y §7): **T6.1** README, **T6.2** dominio, **T6.3** archivo v1, **T6.4** nginx, **T6.5** publish.sh, **T6.6** oracle.md, **T6.7** vaciado del servidor, **T6.8** despliegue, **T6.9** README, **T6.10** limpieza del reloj, **T6.11** capturas reales.
- **Retrato del colofón**: sigue siendo el placeholder de Unsplash. Es lo único que queda de T6.11, y depende de una foto del usuario. El «bust 3D» del enunciado original ya no aplica: el hero acabó siendo un canvas de partículas.
- **URL de Loomcast** (si aparece) → actualizar `projects.js`.
- **nginx: la regla de caché con vídeos está en el repo pero NO aplicada en el servidor** (T9.6, 21/09/2026). Hasta que se copie y se recargue, los `.mp4` de Cuquita se sirven sin `Cache-Control` y se re-descargan en cada visita (~700 KB). La receta está en `deploy/oracle.md` §3.
- **Cuquita: `site` sigue en `null`.** El sitio está desplegado en `cuquita.juanko.com` esperando la aprobación del cliente, y el dominio final será `cuquitarestaurant.co` (ya es el `canonical` de su HTML). Cuando se apruebe, poner la URL buena y ajustar el test «solo MenuUnfolded expone Site vivo».
- ~~**Cuquita: fondo de las composiciones**~~ **resuelto el 21/09/2026**: el usuario pasó la foto y las diapositivas 01, 02 y 04 se remontaron con ella. El original vive en `referencia/cuquita-bg.png`, que está fuera del repo público. **No dejarlo en `public/img/work/cuquita/`**: ahí el plugin lo tomaría como una diapositiva más.
- ~~Verificación pendiente en dispositivo real~~ **hecha el 03/09/2026**: el usuario confirmó que el móvil se ve bien en un teléfono físico. Sigue vigente la limitación de fondo: el panel del navegador del entorno de desarrollo congela `rAF` y los observers, así que las animaciones no se pueden dar por verificadas ahí.

### Capturas y carrusel (T6.11, 03/09/2026)

- **El carrusel lee la carpeta, no una lista.** `public/img/work/<slug>/` con cuantas imágenes se
  quiera; el plugin `work-images` de `vite.config.js` las descubre y las sirve por el módulo
  virtual `virtual:work-images`. Tuvo que ser en el build: el sitio es estático y el navegador no
  puede listar un directorio. **No se puede usar `import.meta.glob` sobre `public/`** — Vite lo
  prohíbe expresamente—, de ahí el plugin. El orden es el del nombre del fichero.
- **Bug que esto destapó:** `project-card.js` monta el carrusel siempre, y con la lista vacía
  `Math.ceil(MIN_SLIDES / 0)` da `Infinity`: el bucle que crea las diapositivas colgaba la pestaña.
  Antes era imposible (las rutas estaban escritas a mano); ahora una carpeta vacía es un caso real.
  Blindado en `carousel.js` y cubierto por `tests/carousel.test.js`.
- **El carrusel manda por altura, no por ancho.** Era ancho fijo + `aspect-ratio: 16/10`, que
  recortaba a 16:10 cualquier proporción distinta. Ahora altura fija (350 px escritorio / 156 móvil)
  y ancho automático, así conviven cuadradas y apaisadas.
- **Segundo bug, del mismo cambio:** `reset.css` aplica `max-width: 100%` a las imágenes. Con altura
  fija y ancho automático, cualquier imagen más ancha que la pista se **aplastaba** en vez de
  recortarse. Se detectó midiendo: en móvil una 16:10 salía 292×216 en lugar de 250×156. Se arregló
  devolviendo `object-fit: cover`, que con ancho automático no hace nada y solo actúa en ese caso.
  **Límite práctico: no pasar de 1,85:1**, que es lo que admite la pista del móvil (292/156).
- **Dimensiones:** 700 px de alto (el 2× de los 350 de pantalla). Las 35 llegaron a 1001 px y
  26,6 MB; a 700 px con calidad JPEG 82 quedan en 5,7 MB (**−79 %**). Originales sin tocar en
  `downloads/compuestas-originales/`.
- **Las flechas** avanzaban siempre el ancho de la primera imagen. Con anchos variables eso ya no
  es una diapositiva, así que `step()` mide la que asoma por el borde izquierdo.

### Vídeo en el carrusel (T9.1–T9.3, 21/09/2026)

- **Un medio es un grupo de ficheros que comparten nombre**, no un fichero. `01.mp4` y `01.jpg`
  son una diapositiva de vídeo con su cartel. Es lo que permite tener cartel y varios formatos sin
  inventar una lista aparte, y por eso el plugin pasó de `work-images` a `work-media` y el módulo
  virtual exporta `{ kind, sources, poster }` en vez de rutas sueltas.
- **Sin `autoplay`.** Los clips los arranca `start()` y los para `stop()`, que es lo que ya ataba
  el desplazamiento a desplegar la tarjeta. Una tarjeta plegada no descarga ni reproduce nada, y
  con `prefers-reduced-motion` —donde `start()` no hace nada— el clip se queda en el cartel. Salía
  gratis: el enganche ya existía.
- **Chrome pausa el vídeo mudo con la pestaña de fondo** («video-only background media was paused
  to save power») **y al volver no lo reanuda**. El bucle de la pista sí vuelve solo, porque rAF se
  reanuda, así que el síntoma era una tarjeta abierta con los clips congelados y todo lo demás
  moviéndose. De ahí el enganche a `visibilitychange`. Esto también explica por qué en el panel del
  navegador del entorno —que está oculto— los clips no se ven nunca: ahí no es un fallo.
- **Trampa de Playwright que costó una vuelta entera:** `recordVideo.size` es el lienzo del vídeo,
  y Playwright dibuja la página a su tamaño **CSS** y rellena de gris lo que sobre. Pedir
  `viewport × deviceScaleFactor` (390×844 a escala 2 → 780×1688) daba clips con la página en el
  cuadrante superior izquierdo y el resto gris. Peor aún: en una hoja de contacto ese gris se
  confunde con el separador entre fotogramas, así que pasó desapercibido hasta el montaje.
- **h264 con `yuv420p` exige lados pares**, así que el lienzo de los clips es 1120×700 y no
  1119×700 como el de los jpg. Un píxel no se ve y el carrusel manda por altura.
- **VP9 no gana aquí.** El carrusel admite `webm` y lo pondría delante del mp4, pero no se publica
  ninguno: estas tomas son una foto quieta con una pantalla moviéndose dentro, y x264 salta mejor
  los bloques que no cambian. Clip 01: mp4 crf 26 → 233 KB; VP9 con crf 34, 40 y 44 → 460, 331 y
  270 KB, y el de 44 ya se ve peor. Medido, no supuesto.
- **Las capturas de móvil hay que componerlas.** La diapositiva manda por altura (350 px en
  escritorio), así que un vertical solo mediría 72 px de ancho. Van de tres en tres sobre una foto
  del local, en un lienzo 16:10, igual que las de MenuUnfolded. Las de escritorio no: 1440×900 ya
  es 16:10 y reducirlo es exacto.
- **El fondo de las composiciones es material de origen, no publicado.** Va a `referencia/`, que
  está en el `.gitignore`. Dentro de `public/img/work/<slug>/` el plugin lo tomaría como una
  diapositiva más, porque ahí todo lo que tenga extensión de imagen o vídeo entra al carrusel.
- **Los scripts de captura y montaje no están en el repo** (viven en el scratchpad de la sesión).
  Dependen de Playwright y de ffmpeg, que no son dependencias del portafolio, y lo que se commitea
  es el resultado — igual que con las capturas de T6.11.

## Convenciones
- 1 commit = 1 tarea del `plan.md` (mensajes: `T#.# descripción`).
- Todo texto visible → `data-i18n` + locales JSON (cero hardcode).
- `src/js/data/projects.js` = única fuente de datos de Work.
- CSS por capas: tokens → componentes → páginas.
- Actualizar `memoria.md` al cerrar cada tarea o al tomar una decisión nueva.
- Si se toca `/resume` (contenido o diseño): `npm run cv:pdf` y commitear los PDF de `public/cv/`.

## Log
| Fecha | Tarea | Nota |
|---|---|---|
| 30/08/2026 | Plan | `plan.md` aprobado (fase 0–6). `memoria.md` creado. |
| 30/08/2026 | T0.1 | `git init` (main), `.gitignore`, commit inicial con plan + memoria. |
| 30/08/2026 | T0.2 | Vite 8 MPA vanilla: 4 entradas (`input` primer nivel), `package.json`. |
| 30/08/2026 | T0.3 | ESLint 10 flat config + Prettier; `npm run lint` verde (md excluido del check). |
| 30/08/2026 | T0.4 | Vitest 4 + test de humo (verifica las 4 entradas MPA). |
| 30/08/2026 | T0.5 | Carpetas `src/` según plan + CSS base (reset, tokens con paleta de la ref, tipografías) + favicon. |
| 30/08/2026 | T0.6 | Repo público `juanko6/portafolio` + push. cv/brand/referencia ignorados. |
| 30/08/2026 | T0.7 | CI GitHub Actions (lint + test + build, Node 22). |
| 30/08/2026 | T1.1–T1.2 | tokens + tipografías ya existían desde T0.5; cerradas aquí. |
| 30/08/2026 | T1.3 | `i18n/index.js` (t/apply/setLang) + `es.json` (todo §4) + 5 tests. |
| 30/08/2026 | T1.5 | `Clock` CET (`getClockParts` puro + `mount`) + `clock.css` + 3 tests. |
| 30/08/2026 | T1.6 | `Nav` (nombre+label, slot reloj, slot lang, `Back` solo no-lobby) + `nav.css`. |
| 30/08/2026 | T1.4 | `Page` (shell nav+clock+footer), `footer`, `layout.css`, `app.css` (agregador) + cableado de los 4 HTML (1 `<link>` + `<script type="module">`). lint/test/build verdes. |
| 31/08/2026 | T2.1 | `HeroCanvas`: grid de partículas (26px gap) con spring physics + reactividad al mouse. `createGrid`/`displacement` exportados (testables). 4 tests. |
| 31/08/2026 | T2.2 | Polish hero: glow radial `::before` (Unsplash descartada — cara genérica no encaja), scanlines + flicker `::after`, glitch jitter 120ms cada 4.2s. `prefers-reduced-motion` respeta todo. |
| 31/08/2026 | T2.3 | Sección meta: badges (★ FS 26) + desc mono uppercase + STATUS (label glow + texto). `statusLabel` añadido a es.json. |
| 31/08/2026 | T2.4 | CTA `Info`/`Work` grandes: `--font-display` (Playfair), `clamp(2rem,6vw,4.5rem)`, glow radial `::after` al hover. |
| 31/08/2026 | T2.5–T2.6 | T2.5: footer ya inyectado por Page (no-op). T2.6: media queries 48em/30em — CTA apilados, hero compacto, meta column. Fix: `--color-text-dim`→`--color-muted`. |
| 31/08/2026 | T3.1 | `info.css` (head: badge + título display + sub mono) + `@import` en `app.css` + `info.js` head. `es.json` reestructurado (`sobreMi`/`email` → objetos `{title,text}`). |
| 31/08/2026 | T3.2 | Bloques SOBRE MÍ / EMAIL / FOCUS / EXTRA. `apply()` centraliza `data-list` (renderiza `<li>`); `info.js` usa helper `section()`. |
| 31/08/2026 | T3.3 | Bloques RESUMEN (split "·" → título bold + sub mono " / ") + ON THE WEB (enlaces inline " , " reutilizando `LINKS` exportado de `footer.js`). |
| 31/08/2026 | T3.4 | Bloque COLOFÓN (desarrollo + tipografía split ": " + retrato + bonus) + retrato placeholder Unsplash → `public/img/retrato.jpg` (1400×2100). |
| 31/08/2026 | T3.5 | Responsive info (media 48em: gap/padding + retrato 100%). Footer ya inyectado por Page (verificado: 3 enlaces + back-to-top OK). CI verde. |
| 31/08/2026 | T4.1 | `data/projects.js` (4 proyectos: MenuUnfolded, Loomcast, NuxoAsist, MindCheck) + `tests/projects.test.js` (5 tests de integridad: campos, urls, imágenes). |
| 31/08/2026 | T4.2 | `ProjectList` (head: título + count + años + sub) + `project-card.js` head + `work.css` base + `@import` en `app.css`. |
| 31/08/2026 | T4.3 | `ProjectCard` acciones: `Repo` / `Site vivo` (solo MenuUnfolded) / `Expand` (chevron). `es.json` `project.collapse`. Fix tokens CSS heredados de T4.2. |
| 31/08/2026 | T4.4 | Detail expandido (ABOUT/ROL/EXTRA) + toggle `hidden` + `carousel.js` (fila flex) + 12 capturas Unsplash → `public/img/work/`. CSS detail. |
| 01/09/2026 | T4.5 | Carrusel horizontal: scroll-snap + flechas prev/next (`.is-disabled`). Fixes: re-sync al cargar imgs + resize; `width` en vez de `flex-basis` (bug: resolvía a 1280px). Verificado: 560px, scrollable, flechas OK. |
| 01/09/2026 | T4.6 | Bloque `LET'S TALK` (chip + display + email inline `mailto`) + responsive work. Fix: `.work-card__detail[hidden]{display:none}` (el `display:flex` del detail anula el atributo `hidden` → todos los details salían visibles). Verificado desktop+mobile (collapse/expand, carousel full-bleed, flechas ocultas en touch). |
| 01/09/2026 | T5.1 | Página 404: glitch `ERROR 404` + `Volver a /Lobby`. `deploy/nginx.conf` (gzip, cabeceras seguridad, caché assets/imagen, URLs limpias `/info` `/work`, `error_page 404`). |
| 01/09/2026 | T5.2 | i18n EN: `en.json` completo + proyectos bilingües (`projects.js`) + re-render por idioma (`apply()` con `data-i18n`/`data-list`). |
| 01/09/2026 | T5.3 | `LangToggle` ES/EN: segmented control montado en nav tras el reloj, `aria-pressed`, sync vía `getLang()` + listener `i18n:change`, expone `stop()`. `tests/lang-toggle.test.js` (5 tests). |
| 01/09/2026 | T5.4 | SEO: meta por página (description/author/robots/theme-color/canonical + OG + Twitter, `summary_large_image`, locale es_ES/en_US) en `index`/`info`/`work`; `404` = `noindex`. OG image: `public/og.svg` (1200×630) → `og-image.png` vía `sips`. Favicon: `apple-touch-icon.png` 180×180 (iOS no usa SVG). **TODO(T6):** base canonical/og = `juanko6.github.io/portafolio` (placeholder) → sustituir por dominio Oracle. |
| 02/09/2026 | R1 | Paleta espresso cálida (`542e602`): tokens marrón/naranja/crema + arreglos de layout en nav y footer. |
| 02/09/2026 | R2–R9 | Rediseño (`e0d1a16`). **Bug raíz:** `nav.js` y `lang-toggle.js` no añadían `c-nav`/`c-lang` → todo su CSS estaba muerto (header sin padding, ES/EN sin control segmentado). Work: tarjetas como paneles, fuera el botón circular, detalle bajo los botones, carrusel circular. Info: crema solo en About Me (el resto quedaba oscuro sobre oscuro). Footer: márgenes + sangre inferior. Header: una línea en iPhone 12 (el salto forzado estaba en 26em = 416px, por eso se partía). Hero: autopiloto + toque. Textos: «visión de producto», nota nueva, correo `juanko.dev@gmail.com`. |
| 02/09/2026 | Docs | `plan.md` y `memoria.md` puestos al día (Fase 5 estaba sin marcar; paleta, textos y componentes desfasados). README commiteado (T6.3). |
| 02/09/2026 | Fase 6 | Replanteada con el servidor inventariado por SSH (ver `plan.md` §7). Decisiones nuevas: raíz de `juanko.com`, v1 archivado en `public/v1/` + enlace en el colofón, publicación por `rsync` desde local, memearena se borra. Hallazgo: `memearena.juanko.com` proxeaba a `:3000` = frontend de MindCheck, no memearena. |
| 02/09/2026 | Fase 6 | Renumerada en orden de ejecución (T6.1–T6.11). El README pasa de T6.3 a **T6.1**; el despliegue, de T6.2 a **T6.8**; `oracle.md`, de T6.1 a **T6.6**; la limpieza del reloj, de T6.5 a **T6.10**; las imágenes, de T6.4 a **T6.11**. Tabla de equivalencias al final de la fase en `plan.md`. |
| 02/09/2026 | T6.2 | Dominio definitivo: `canonical`, `og:url`, `og:image` y `twitter:image` → `https://juanko.com` en `index`/`info`/`work` (12 URLs) y fuera los `TODO(T6)`. `404.html` no llevaba ninguna (es `noindex`). Cerrado `TIPOGRAFÍA: [TBD]` del colofón → `Playfair Display · Inter · JetBrains Mono` en ES y EN. Verificado en el navegador: el colofón parte bien por `": "` en los dos idiomas. |
| 02/09/2026 | T6.3 | Portafolio v1 traído del servidor por `scp` (md5 verificado) a `public/v1/index.html`, con dos únicos retoques: `noindex, follow` y `canonical`/`og:url` → `/v1/`. Colofón extraído a `components/colofon.js` con `colofonField(key, href)`; campo nuevo `VERSIÓN ANTERIOR: v1 · 2025` en ES/EN + `.info__colofon-link` en CSS. `tests/colofon.test.js` (6 tests, 36 en total). Verificado en el navegador: el clic en el colofón lleva a `/v1/index.html` y la página archivada carga con `noindex`. |
| 02/09/2026 | T6.4 | `deploy/nginx.conf` reescrito para producción: redirección 80→443, bloque `www`→apex, TLS del cert existente y `root /var/www/portafolio`. Tres arreglos sobre la versión de T5.1: `try_files … =404` (la página 404 se servía con estado **200**), `^~ /assets/` (el regex de imágenes le ganaba a las rutas con hash) y las cabeceras de seguridad repetidas en los bloques de caché, porque un `location` con `add_header` propio descarta los heredados. Sintaxis validada con `nginx -t -c` sobre una config de prueba en `/tmp` del servidor, sin tocar la viva. El enrutado (`/v1/`, `/info`, estado 404 real) queda por verificar en el smoke test de T6.8: no hay nginx en el Mac. |
| 02/09/2026 | T6.7 | Servidor vaciado: fuera memearena **y MindCheck**. Docker a cero (contenedores, imágenes, volúmenes y caché de build), `~/MindCheck` y `~/memearena` borrados, 4 configs de nginx y 4 certificados retirados. Disco 16 → 8,8 GB; RAM disponible 303 → 524 MB. **Hallazgo:** las reglas `DENY` de UFW para 3000/8000 nunca filtraron nada — Docker publica con DNAT en `nat/PREROUTING` y el tráfico va por `FORWARD`, sin pasar por `INPUT`, que es donde está UFW; lo que bloqueaba 5432/8090 era la security list de Oracle. **Efecto colateral detectado y corregido:** el bloque de MindCheck era el único que declaraba `http2`, así que al borrarlo `juanko.com` cayó a HTTP/1.1; añadido a `deploy/nginx.conf` y revalidado con `nginx -t`. |
| 02/09/2026 | Fase 7 | Hardening: swap de 2 GB (`swappiness=10`), 24 paquetes actualizados + reinicio al kernel `6.8.0-1060-oracle`, `rpcbind`/`nfs-common` purgados, `PermitRootLogin no` por drop-in y `docker`/`containerd` desactivados. La máquina pasa de escuchar 7 puertos a **3** (22/80/443) y de 303 a **618 MB** de RAM disponible. `unattended-upgrades` tenía el lock de dpkg al empezar: se esperó a que terminara en vez de matarlo. El cambio de SSH se validó con `sshd -t` y con una conexión nueva **antes** de reiniciar. |
| 02/09/2026 | T7.6 | Red de Oracle saneada. Había **dos VCN duplicadas** (mismo nombre, mismo CIDR `10.0.0.0/16`, misma fecha): la viva y una vacía desde abril de 2025, que era la que aportaba las reglas ICMP. Para distinguirlas sin adivinar se consultó el servicio de metadatos de la instancia (`curl -H "Authorization: Bearer Oracle" 169.254.169.254/opc/v2/vnics/`): su `vnicId` coincidía exactamente con el OCID del primer error de borrado, lo que probaba cuál era cuál. Borrada la huérfana (hay que vaciar la route table y borrar el internet gateway **antes** de que OCI deje terminar la VCN) y quitadas las reglas de 3000/8000. Pendiente reponer las dos ICMP, que se fueron con la VCN borrada. |
| 03/09/2026 | T6.5 | `deploy/publish.sh` (lint + test + build + `rsync -az --delete`, con `--dry-run`, `--skip-checks`, `--help` y destino configurable por entorno) + `npm run deploy`. Guardián previo: exige las 5 páginas del build, `dist/assets/` y un destino escribible antes de tocar nada remoto. **Hallazgos:** la instancia no tenía `rsync` (instalado 3.2.7) y `.DS_Store` se estaba colando en el build vía `public/` (excluido). En macOS no hay rsync real sino **openrsync**: no documenta `--delete` en su ayuda pero sí lo implementa, verificado con un ensayo que reportó `*deleting`. Probado en seco contra el servidor: 5 páginas, assets, imágenes y `v1/`, sin ningún `.DS_Store`. |
| 03/09/2026 | T6.6 | `deploy/oracle.md`: runbook completo (inventario, publicación, alta inicial, validación de config sin tocar la viva, rollback por `root` de nginx, TLS y troubleshooting). Lo que más valor tiene son las dos secciones finales: «Trampas de esta máquina» —las cinco que nos mordieron en esta sesión— y «Qué NO hacer» (no compilar en el servidor, no contenedorizar un sitio estático, no cambiar a Caddy, no activar HSTS todavía). TLS verificado: `certbot renew --dry-run` correcto; certbot 1.21.0 de apt, timer dos veces al día. El ensayo tarda minutos en esta máquina y bloquea otros `certbot` mientras corre. |
| 03/09/2026 | T6.8 | **Desplegado.** `npm run deploy` (28 ficheros) + `nginx.conf` instalado sobre copia de seguridad, con `nginx -t` encadenado antes del reload. Smoke test completo en verde: las 6 rutas a `HTTP/2 200`, `/noexiste` devolviendo **404 real** (el arreglo de T6.4), redirecciones `http→https` y `www→apex`, HTTP/2 recuperado, gzip, las tres cabeceras de seguridad también dentro de `/assets/` (la repetición del `add_header` funciona), caché `immutable` a un año en assets y 7 días en imágenes, y el enlace del colofón resolviendo a `/v1/index.html`. Verificado en navegador a 1280×900 y móvil emulado; **no** en teléfono físico. `/var/www/juanko.com/index.html` se conserva como rollback. |
| 03/09/2026 | T6.9 | README al día: sección «Despliegue en producción» con el flujo real (`npm run deploy`, las tres piezas de `deploy/`, rollback), URL de producción en cabecera y `/v1/` en las tablas de rutas. Se cayeron tres cosas caducadas que el README seguía prometiendo: el `TODO(T6)` del dominio placeholder, el «reloj CET en vivo» del checklist manual (retirado en R6) y un árbol de estructura sin `colofon.js`, `publish.sh`, `oracle.md` ni `public/v1/`. Enlaces a ficheros verificados uno a uno. |
| 03/09/2026 | T6.10 | Limpieza del reloj: fuera `clock.js`, `tests/clock.test.js` y la clave `clock` de los dos locales (`clock.css` ya no existía). **Cabo suelto:** `tests/i18n.test.js` usaba `t("clock.tz")` para cubrir la resolución de claves de dos niveles; sustituido por `t("work.years")` para no perder cobertura. 33 tests en verde (eran 36). Sin efecto en producción: nadie importaba el componente, así que Vite nunca lo incluyó en el bundle. |
| 03/09/2026 | Fase 7 / cierre | El usuario añadió las reglas ICMP y rotó la `OPENAI_API_KEY`; verificado desde fuera que el sitio siguió sano tras tocar la security list (5 rutas OK, 404 real, 3000/8000 cerrados). **Confirmado en teléfono real: el móvil se ve bien** — cae por fin la advertencia que arrastrábamos desde R7 sobre el hero y el carrusel sin validar en dispositivo físico. **Queda T7.6c:** consultando el nameserver autoritativo (`ns2.dns-parking.com`, descartada la caché) siguen vivos cuatro registros hacia `168.75.106.115` — los tres de `juanko.com` más `mindcheck.qzz.io`. Como nginx no tiene bloque para esos nombres, sirve el certificado de `juanko.com` y el navegador muestra error de certificado (`curl` código 60). |
| 03/09/2026 | T6.11 | **Capturas reales, 35 imágenes compuestas por el usuario** (8 MenuUnfolded, 7 Loomcast, 11 NuxoAsist, 9 MindCheck). El carrusel pasa a leer `public/img/work/<slug>/` mediante el plugin `work-images` y a mandar por altura en vez de por ancho, para que convivan 16:10 y cuadradas. Dos bugs destapados por el cambio: el cuelgue con carpeta vacía (`MIN_SLIDES / 0` = Infinity) y el aplastamiento por `max-width: 100%` del reset. Peso: 26,6 → 5,7 MB. **Fase 6 cerrada.** |
| 07/09/2026 | T8.1 | Colofón: fuera el copy del «track nuevo», que era simpático pero no decía nada del trabajo. Ahora habla de dónde está el oficio: la latencia que no existe, el estado vacío que no da miedo, el copy que decide. ES + EN + mapa de textos de `plan.md`. |
| 07/09/2026 | T8.2–T8.4 | **`/resume`**: 5ª entrada MPA montada sobre `page.js` (hereda nav, footer, LangToggle e i18n). Formato de referencia `olaolu.dev/resume` —raíl lateral + cuerpo— con la paleta de la casa. Todo el contenido en `resume.*` de los locales, reconstruido en `i18n:change`. Añadido **`?lang=`** en `i18n/index.js` (gana al localStorage): sirve para compartir enlaces por idioma y es lo que necesita el generador de PDF. Enlace `Currículum`/`Resume` en el footer (al `.html`: la URL limpia solo la resuelve nginx) + `location = /resume`. `tests/resume.test.js` compara la forma de los dos diccionarios: si a un idioma le falta un bullet, la página se pintaría a medias sin dar error. 41 tests. |
| 07/09/2026 | T8.5 | PDF del CV **impreso desde la propia página** (`scripts/cv-pdf.sh`): build → `vite preview` → Chrome headless `--print-to-pdf` sobre `?lang=es|en`. La maqueta del PDF es el `@media print` de `resume.css`, así que web y PDF no pueden divergir —a cambio, cada cambio obliga a regenerar. Se imprime contra el build y no contra el dev server: en dev el CSS lo inyecta el HMR por JS y Chrome imprime antes. **Dos bugs:** salía en carta (defecto de Chrome → `size: A4`) y dejaba media hoja en blanco porque `break-inside: avoid` en la entrada entera empujaba el proyecto completo a la página siguiente (el `avoid` pasa a la cabecera y a cada bullet). Y **`.gitignore` tenía `cv/` sin barra inicial, así que también ignoraba `public/cv/`**: el PDF generado no se habría subido nunca → `/cv/`. Dos A4 por idioma. |
| 07/09/2026 | T8.7 | Poda del CV pedida por el usuario: el raíl baja de **33 tecnologías en 4 grupos a 8 ítems** en lista única (`TypeScript · Next.js/React · Python · FastAPI/Node · PostgreSQL · Docker/Cloud · LLM & inferencia local · Agentes & RAG`), y **fuera la sección `EXPERIENCIA`** — el CV va por proyectos. Se cae con ella `.resume__stacklabel` y el bucle de grupos. **Cabo suelto:** Right on it (mar 23 – dic 24), el único puesto pagado, ya no figura en el CV; el peso lo sostiene el `PERFIL`. PDF regenerado (siguen 2 A4, 236 kB en vez de 266). 43 tests. |
| 07/09/2026 | T8.8 | La descarga pasa a **una sola página** (210 mm × lo que haga falta; hoy 484 mm en ES y 479 en EN) en vez de un A4 paginado. Los estilos de papel salen de `@media print` a la clase **`is-paper`**, que activan tanto `?pdf=1` como el evento `beforeprint`: una maqueta, dos destinos (descarga de una hoja / `Cmd+P` paginado). **Tres trampas:** (1) `--print-to-pdf` no espera a que la página mida —de ahí `scripts/print-pdf.mjs`, cliente CDP de 140 líneas sin dependencias, con el `WebSocket` global de Node—; (2) `min-height: 100dvh` de `reset.css`/`layout.css`: al imprimir, `dvh` es el alto de la página y el documento se derrama; (3) la buena: pasando el alto por CDP, Chrome hacía el PDF de 484 mm pero **paginaba el contenido cada 297 mm**, porque el `size: A4` del `@page` del CSS mandaba en la fragmentación. Retirado ese `size` (quien imprime elige papel) y el tamaño lo fija el `@page` inyectado, con `preferCSSPageSize`. El generador avisa en rojo si salen 2 páginas. |
| 07/09/2026 | T8.9 | **Fase 8 desplegada.** `npm run deploy` (resume.html, `cv/` y assets nuevos; borrados los hashes viejos) + `nginx.conf` con el `location = /resume`, copiado tras respaldar el vivo y validarlo en una config de usar y tirar. El vivo no había derivado: el único diff era el nuestro. **Hallazgo:** hay un vhost nuevo `cuquita.juanko.com` (04/09, del usuario) que no está en el repo; declara `listen 443 ssl` **sin** `http2`, así que no choca con el nuestro — la trampa del `duplicate listen options` de T6.7 sigue esquivada, pero conviene recordarla si se añade otro. Smoke test: 9 rutas OK, los dos PDF con sha256 idéntico al local y `Pages: 1`, 404 real, redirecciones conservando ruta. **Cabo suelto menor:** el regex de caché de nginx no incluye `pdf`, así que los CV iban sin `Cache-Control` → cerrado en T8.10. |
| 07/09/2026 | T8.10 | `Cache-Control: public, max-age=86400` para los PDF, en un `location ~* \.pdf$` propio. Un día y no el año de los assets con hash porque la URL del CV es estable pero el fichero cambia con cada `npm run cv:pdf`. El bloque repite las tres cabeceras de seguridad: un `location` con `add_header` propio descarta los heredados (trampa de T6.4). Instalado con el mismo ritual —validación aparte, respaldo, `nginx -t` y reload— y verificado: el PDF sale con la caché nueva y las tres cabeceras, y assets (`immutable` a un año) e imágenes (7 días) conservan la suya. |
