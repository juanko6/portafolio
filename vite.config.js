import { execFile } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { promisify } from "node:util";
import { defineConfig, preview } from "vite";

/* El sitio es estático: el navegador no puede listar un directorio, así que
   la lectura de `public/img/work/<slug>/` ocurre aquí, en el build. El módulo
   virtual `virtual:work-media` exporta, por proyecto, la lista de medios del
   carrusel, y `projects.js` la usa para llenarlo con cuantos haya.

   Un medio no es un fichero: es un **grupo de ficheros que comparten nombre**.
   `03.webm`, `03.mp4` y `03.jpg` son una sola diapositiva de vídeo con su
   cartel, no tres. Así el mismo clip puede ir en dos formatos sin salir dos
   veces, y el cartel evita el rectángulo negro mientras el vídeo no arranca
   (que es lo que se ve con `prefers-reduced-motion`, donde no arranca nunca).

     { cuquita: [
         { kind: "image", sources: ["/img/work/cuquita/01.jpg"], poster: null },
         { kind: "video", sources: ["…/03.webm", "…/03.mp4"], poster: "…/03.jpg" },
     ] }

   El orden de `sources` importa: el navegador se queda con la primera fuente
   que sabe reproducir, así que el formato más ajustado va primero. Hoy no se
   publica ningún webm —en capturas de pantalla, que son casi todo quietas,
   x264 sale más pequeño que VP9— pero el orden queda puesto para cuando lo
   sea, porque al revés nadie llegaría a pedirlo. */
const WORK_DIR = resolve(import.meta.dirname, "public/img/work");
const IMAGEN = /\.(?:jpe?g|png|webp|avif)$/i;
const VIDEO = /\.(?:webm|mp4)$/i;

/* webm primero, mp4 después: ver el orden de `sources` arriba. */
const PESO_FUENTE = (f) => (/\.webm$/i.test(f) ? 0 : 1);

/* Orden numérico natural: 2.jpg antes que 10.jpg. El nombre del fichero manda,
   así que renombrar es la forma de reordenar el carrusel. */
const natural = (a, b) => a.localeCompare(b, "es", { numeric: true });

const sinExtension = (f) => f.replace(/\.[^.]+$/, "");

function leerMedios(slug) {
  const ficheros = readdirSync(join(WORK_DIR, slug)).filter(
    (f) => IMAGEN.test(f) || VIDEO.test(f)
  );

  /* Agrupa por nombre sin extensión, conservando el orden natural de los grupos. */
  const grupos = new Map();
  for (const f of [...ficheros].sort(natural)) {
    const clave = sinExtension(f);
    if (!grupos.has(clave)) grupos.set(clave, []);
    grupos.get(clave).push(f);
  }

  const medios = [];
  for (const [, del_grupo] of grupos) {
    const url = (f) => `/img/work/${slug}/${f}`;
    const videos = del_grupo.filter((f) => VIDEO.test(f));
    const imagenes = del_grupo.filter((f) => IMAGEN.test(f));

    if (videos.length) {
      medios.push({
        kind: "video",
        sources: [...videos]
          .sort((a, b) => PESO_FUENTE(a) - PESO_FUENTE(b))
          .map(url),
        /* Si hay imagen con el mismo nombre es el cartel, no otra diapositiva. */
        poster: imagenes.length ? url(imagenes[0]) : null,
      });
      continue;
    }
    /* Sin vídeo, cada imagen del grupo es su propia diapositiva. Es el caso raro
       de `01.jpg` y `01.png` juntos; lo normal es que el grupo tenga una sola. */
    for (const f of imagenes) {
      medios.push({ kind: "image", sources: [url(f)], poster: null });
    }
  }
  return medios;
}

function leerCapturas() {
  const mapa = {};
  for (const dir of readdirSync(WORK_DIR, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    mapa[dir.name] = leerMedios(dir.name);
  }
  return mapa;
}

function capturasDeTrabajo() {
  const ID = "virtual:work-media";
  const RESUELTO = `\0${ID}`;

  return {
    name: "work-media",
    resolveId: (id) => (id === ID ? RESUELTO : null),
    load(id) {
      if (id !== RESUELTO) return null;
      return `export default ${JSON.stringify(leerCapturas(), null, 2)};`;
    },
    /* En desarrollo, añadir o quitar una captura recarga la página: sin esto
       el módulo virtual se quedaría con la lista de cuando arrancó el servidor. */
    configureServer(server) {
      server.watcher.add(WORK_DIR);
      const refrescar = (ruta) => {
        if (!ruta.startsWith(WORK_DIR)) return;
        const mod = server.moduleGraph.getModuleById(RESUELTO);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", refrescar);
      server.watcher.on("unlink", refrescar);
    },
  };
}

/* ── Rutas limpias y prerenderizado ────────────────────────────────────────

   Cada página tiene una dirección por idioma: /info en español y /en/info en
   inglés (el JS saca el idioma de la ruta, ver src/js/i18n/index.js).

   rutasLimpias() hace que el servidor de desarrollo y `vite preview` respondan
   a esas direcciones como lo hace nginx en producción: /info sirve info.html,
   y /en/info sirve en dev el mismo info.html (el JS pinta el inglés) y en
   preview el /en/info/index.html que deja el prerenderizado.

   prerenderizar() corre al final de `vite build`: sirve dist/ con preview,
   abre cada página en cada idioma en Chrome sin ventana y guarda el HTML ya
   pintado. Así los buscadores y las redes que no ejecutan JS leen el
   contenido y el <head> de su idioma. En el navegador, page.js lo vuelve a
   pintar al cargar (ver el estilo de #app[data-prerender] en cada .html).
   Necesita Chrome (CHROME=/ruta si no está en /Applications); PRERENDER=0 lo
   salta. El build se hace siempre en local, ver deploy/publish.sh. */

const PAGINAS = [
  ["/", "index.html"],
  ["/info", "info.html"],
  ["/work", "work.html"],
  ["/resume", "resume.html"],
  ["/legal", "legal.html"],
  ["/guias", "guias.html"],
  ["/guias/oracle-vs-aws-gratis", "guias/oracle-vs-aws-gratis.html"],
  ["/guias/aws-azure-oracle", "guias/aws-azure-oracle.html"],
  [
    "/guias/cuanto-cuesta-servidor-propio",
    "guias/cuanto-cuesta-servidor-propio.html",
  ],
  [
    "/guias/alternativas-zapier-intercom-teamviewer",
    "guias/alternativas-zapier-intercom-teamviewer.html",
  ],
  ["/guias/saas-o-servidor-propio", "guias/saas-o-servidor-propio.html"],
  [
    "/guias/dejar-de-pagar-suscripciones",
    "guias/dejar-de-pagar-suscripciones.html",
  ],
];

/* Dónde queda la versión inglesa de cada página dentro de dist/. */
const ficheroIngles = (ruta) =>
  ruta === "/" ? "en/index.html" : `en${ruta}/index.html`;

function rutasLimpias() {
  const middleware =
    ({ prerenderizado }) =>
    (req, _res, next) => {
      const [camino, query] = req.url.split("?");
      const m = camino.match(/^(\/en(?=\/|$))?(\/.*?)?\/?$/);
      const ruta = m?.[2] || "/";
      const pagina = PAGINAS.find(([r]) => r === ruta);
      if (!pagina || (!m[1] && ruta === "/")) return next();
      const fichero =
        m[1] && prerenderizado ? `/${ficheroIngles(ruta)}` : `/${pagina[1]}`;
      req.url = fichero + (query ? `?${query}` : "");
      next();
    };
  return {
    name: "rutas-limpias",
    /* Con llaves: si el hook devuelve una función, Vite la toma por un
       middleware que montar después de los suyos. */
    configureServer(server) {
      server.middlewares.use(middleware({ prerenderizado: false }));
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware({ prerenderizado: true }));
    },
  };
}

const CHROME =
  process.env.CHROME ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

async function pintar(url, perfil) {
  const { stdout } = await promisify(execFile)(
    CHROME,
    [
      "--headless",
      "--disable-gpu",
      "--no-sandbox",
      `--user-data-dir=${perfil}`,
      "--window-size=1280,900",
      "--virtual-time-budget=4000",
      "--dump-dom",
      url,
    ],
    { maxBuffer: 32 * 1024 * 1024 }
  );
  const html = stdout.trim();
  /* page.js pinta <main class="c-main">, y algunas páginas le añaden su
     clase (c-main legal). */
  if (!/<main class="c-main[ "]/.test(html)) {
    throw new Error(`prerender: ${url} salió sin contenido`);
  }
  /* --dump-dom no incluye el doctype. data-prerender oculta el contenido
     hasta que el JS lo vuelve a pintar. */
  return `<!doctype html>\n${html.replace(
    '<div id="app">',
    '<div id="app" data-prerender="">'
  )}\n`;
}

function prerenderizar() {
  let salida;
  return {
    name: "prerender",
    apply: "build",
    configResolved(config) {
      salida = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      if (process.env.PRERENDER === "0") return;
      if (!existsSync(CHROME)) {
        throw new Error(
          `prerender: no encuentro Chrome en ${CHROME} (exporta CHROME=/ruta, o PRERENDER=0 para saltarlo)`
        );
      }
      const servidor = await preview({
        preview: { port: 4179, strictPort: true },
        logLevel: "warn",
      });
      const base = servidor.resolvedUrls.local[0].replace(/\/$/, "");
      const perfil = mkdtempSync(join(tmpdir(), "prerender-"));
      try {
        for (const [ruta, fichero] of PAGINAS) {
          for (const lang of ["es", "en"]) {
            const html = await pintar(
              `${base}/${fichero}?lang=${lang}`,
              perfil
            );
            const destino = join(
              salida,
              lang === "es" ? fichero : ficheroIngles(ruta)
            );
            mkdirSync(dirname(destino), { recursive: true });
            writeFileSync(destino, html);
          }
        }
      } finally {
        await servidor.close();
        rmSync(perfil, { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [capturasDeTrabajo(), rutasLimpias(), prerenderizar()],
  input: {
    main: resolve(import.meta.dirname, "index.html"),
    info: resolve(import.meta.dirname, "info.html"),
    work: resolve(import.meta.dirname, "work.html"),
    resume: resolve(import.meta.dirname, "resume.html"),
    legal: resolve(import.meta.dirname, "legal.html"),
    guias: resolve(import.meta.dirname, "guias.html"),
    guiaOracleAws: resolve(
      import.meta.dirname,
      "guias/oracle-vs-aws-gratis.html"
    ),
    guiaNubes: resolve(import.meta.dirname, "guias/aws-azure-oracle.html"),
    guiaSustituir: resolve(
      import.meta.dirname,
      "guias/alternativas-zapier-intercom-teamviewer.html"
    ),
    guiaSaasServidor: resolve(
      import.meta.dirname,
      "guias/saas-o-servidor-propio.html"
    ),
    guiaSuscripciones: resolve(
      import.meta.dirname,
      "guias/dejar-de-pagar-suscripciones.html"
    ),
    guiaCoste: resolve(
      import.meta.dirname,
      "guias/cuanto-cuesta-servidor-propio.html"
    ),
    notfound: resolve(import.meta.dirname, "404.html"),
  },
  build: {
    outDir: "dist",
  },
});
