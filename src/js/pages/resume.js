import { mount } from "../components/page.js";
import { getLang, t } from "../i18n/index.js";
import { LINKS } from "../components/footer.js";

/* T8.2 — Currículum en web. Todo el contenido vive en `resume.*` de los JSON de
   idioma, así que la página se reconstruye entera en cada cambio de idioma (el
   mismo patrón que info.js: apply() solo refresca [data-i18n] y [data-list],
   y aquí casi nada es un nodo plano).

   El PDF descargable NO es un fichero maquetado a mano: se genera desde esta
   misma página con `npm run cv:pdf` (ver scripts/cv-pdf.sh), de modo que el
   diseño de la web y el del PDF no pueden divergir. */

const { main, refresh } = mount(document.querySelector("#app"), {
  page: "resume",
});

const PDF = {
  es: "/cv/juan-gutierrez-cv-es.pdf",
  en: "/cv/juan-gutierrez-cv-en.pdf",
};

/* El PDF se imprime contra `vite preview` (localhost:4173), así que un href
   relativo se congela en el PDF como `http://localhost:4173/`: el enlace
   "juanko.com" del CV descargado no llevaba a ninguna parte. En la web sigue
   siendo relativo —ahí es navegación interna— y solo en modo `?pdf=1` se
   absolutiza. Con https:// explícito, además, el lector de PDF no avisa del
   salto en claro al abrirlo. */
const SITIO = "https://juanko.com/";
const ES_PDF =
  typeof location !== "undefined" &&
  new URLSearchParams(location.search).has("pdf");

const CONTACTO = [
  { label: "juanko.dev@gmail.com", href: LINKS.mail, external: false },
  { label: "github.com/juanko6", href: LINKS.github, external: true },
  { label: "linkedin.com/in/juanko6", href: LINKS.linkedin, external: true },
  { label: "juanko.com", href: ES_PDF ? SITIO : "/", external: false },
];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* Bloque del cuerpo: etiqueta pill (reusa .info__label) + contenido */
function block(title, target) {
  const section = el("section", "resume__block");
  section.appendChild(el("span", "info__label resume__blocklabel", title));
  const body = el("div", "resume__blockbody");
  section.appendChild(body);
  target.appendChild(section);
  return body;
}

/* Grupo del raíl lateral: título en mono + contenido */
function railGroup(title, target) {
  const group = el("div", "resume__group");
  group.appendChild(el("h2", "resume__grouptitle", title));
  const body = el("div", "resume__groupbody");
  group.appendChild(body);
  target.appendChild(group);
  return body;
}

function bullets(items) {
  const list = el("ul", "resume__bullets");
  items.forEach((item) => list.appendChild(el("li", null, item)));
  return list;
}

/* Cabecera de una entrada: nombre + fechas a los extremos, sub debajo */
function entryHead(name, sub, dates, link) {
  const head = el("div", "resume__entryhead");
  const row = el("div", "resume__entryrow");
  const nameEl = el("span", "resume__entryname", name);
  row.appendChild(nameEl);
  row.appendChild(el("span", "resume__entrydates", dates));
  head.appendChild(row);

  if (sub) {
    const subEl = el("p", "resume__entrysub");
    subEl.textContent = sub;
    if (link) {
      subEl.append(" · ");
      const a = el("a", "resume__entrylink", link);
      a.href = `https://${link}`;
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
      subEl.appendChild(a);
    }
    head.appendChild(subEl);
  }
  return head;
}

function buildRail() {
  const rail = el("aside", "resume__rail");

  const download = el("a", "resume__download");
  download.href = PDF[getLang()] ?? PDF.es;
  download.setAttribute("download", "");
  download.appendChild(el("span", null, t("resume.download")));
  download.append(" ↓");
  rail.appendChild(download);

  const contacto = railGroup(t("resume.contacto.title"), rail);
  contacto.appendChild(
    el("p", "resume__contactline", t("resume.contacto.location"))
  );
  CONTACTO.forEach(({ label, href, external }) => {
    const a = el("a", "resume__contactlink", label);
    a.href = href;
    if (external) {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    }
    contacto.appendChild(a);
  });

  /* Una sola lista corta y a propósito: la parrilla de 30 tecnologías por
     categorías decía menos, no más. */
  const stack = railGroup(t("resume.stack.title"), rail);
  const stackList = el("ul", "resume__stacklist");
  t("resume.stack.items").forEach((item) =>
    stackList.appendChild(el("li", null, item))
  );
  stack.appendChild(stackList);

  rail.appendChild(el("p", "resume__updated", t("resume.updated")));
  return rail;
}

function buildBody() {
  const body = el("div", "resume__body");

  const head = el("header", "resume__head");
  const title = el("h1", "resume__name");
  title.appendChild(el("span", "resume__nameline", "JUAN"));
  title.appendChild(el("span", "resume__nameline", "GUTIÉRREZ"));
  head.appendChild(title);
  head.appendChild(el("p", "resume__role", t("resume.role")));
  head.appendChild(el("p", "resume__sub", t("resume.sub")));
  body.appendChild(head);

  const perfil = block(t("resume.perfil.title"), body);
  perfil.appendChild(el("p", "resume__lede", t("resume.perfil.text")));
  perfil.appendChild(el("p", "resume__prose", t("resume.perfil.text2")));

  const proyectos = block(t("resume.proyectos.title"), body);
  t("resume.proyectos.items").forEach((item) => {
    const entry = el("article", "resume__entry");
    entry.appendChild(
      entryHead(item.name, item.kind, item.dates, item.link || null)
    );
    entry.appendChild(bullets(item.bullets));
    entry.appendChild(el("p", "resume__tech", item.tech));
    if (item.extra) entry.appendChild(el("p", "resume__extra", item.extra));
    proyectos.appendChild(entry);
  });

  const educacion = block(t("resume.educacion.title"), body);
  t("resume.educacion.items").forEach((item) => {
    const entry = el("article", "resume__entry");
    entry.appendChild(entryHead(item.title, item.org, item.dates));
    educacion.appendChild(entry);
  });

  const extra = block(t("resume.extra.title"), body);
  extra.appendChild(bullets(t("resume.extra.items")));

  return body;
}

function build() {
  main.innerHTML = "";
  const root = el("div", "resume");
  root.appendChild(buildRail());
  root.appendChild(buildBody());
  main.appendChild(root);
  refresh();
}

build();
document.addEventListener("i18n:change", build);

/* T8.8 — Maqueta de papel. La clase `is-paper` (ver resume.css) sirve a los dos
   destinos: la descarga y el Cmd+P del visitante. Lo único que los separa es el
   tamaño de página, y eso se decide aquí. */

const PAGINA_ANCHO_MM = 210;
const PAGINA_MARGEN_MM = 13;
const MM_POR_PX = 25.4 / 96; /* CSS fija 96 px por pulgada */

function modoPapel(activo) {
  document.documentElement.classList.toggle("is-paper", activo);
}

/* Cmd+P: la misma maqueta, paginada en A4 por el `@page` de la hoja de estilos. */
addEventListener("beforeprint", () => modoPapel(true));
addEventListener("afterprint", () => modoPapel(false));

/* `?pdf=1` (lo usa `npm run cv:pdf`): modo descarga. La página no imprime nada
   por su cuenta: se mide, inyecta un `@page` con el tamaño exacto de una única
   hoja y publica la altura en `data-pdf-alto-mm`. `scripts/print-pdf.mjs` espera
   a ese testigo antes de imprimir (con `preferCSSPageSize`, para que mande este
   `@page`), que es lo que evita la carrera con la carga de fuentes.

   Se mide en pantalla, no al imprimir, y por eso `.is-pdf` clava el ancho al
   útil de la página: con otro ancho la altura medida no valdría. */
async function prepararPaginaUnica() {
  document.documentElement.classList.add("is-paper", "is-pdf");

  /* Sin esperar a las fuentes se mide con las de sistema, que son más
     estrechas: el PDF saldría corto y con una segunda página casi vacía. */
  if (document.fonts) await document.fonts.ready;
  await new Promise((listo) => requestAnimationFrame(() => listo()));

  const alto = document.querySelector(".resume").getBoundingClientRect().height;
  /* Holgura de 8mm. Entre el redondeo de px a puntos y el que hace Chrome al
     fijar el alto de página, un cálculo al milímetro se pasa de largo y saca
     una segunda hoja; una franja blanca al pie no la ve nadie. */
  const altoMm = Math.ceil(alto * MM_POR_PX + 2 * PAGINA_MARGEN_MM + 8);

  const estilo = document.createElement("style");
  estilo.textContent = `@media print { @page { size: ${PAGINA_ANCHO_MM}mm ${altoMm}mm; margin: ${PAGINA_MARGEN_MM}mm; } }`;
  document.head.appendChild(estilo);

  /* Testigo: hasta que no está, el generador no imprime. */
  document.documentElement.dataset.pdfAltoMm = String(altoMm);
}

if (ES_PDF) prepararPaginaUnica();
