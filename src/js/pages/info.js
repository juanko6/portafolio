import { mount } from "../components/page.js";
import { ruta, t } from "../i18n/index.js";
import { LINKS } from "../components/footer.js";
import { buildColofon } from "../components/colofon.js";
import { mount as mountFondo } from "../components/hero-canvas.js";
import { glitch, palabras, revela } from "../components/movimiento.js";

const { main, refresh } = mount(document.querySelector("#app"), {
  page: "info",
});

let infoRoot = null;

const WEB_URLS = [
  { href: LINKS.mail, external: false },
  { href: LINKS.github, external: true },
  { href: LINKS.linkedin, external: true },
  { href: "https://menuunfolded.com", external: true },
];

/* Crea un bloque con etiqueta (pill) + contenido y lo añade a un target */
function section(labelKey, content, target) {
  const s = document.createElement("section");
  s.className = "info__section m-entra";
  const label = document.createElement("span");
  label.className = "info__label";
  label.setAttribute("data-i18n", labelKey);
  s.appendChild(label);
  if (typeof content === "string") s.insertAdjacentHTML("beforeend", content);
  else s.appendChild(content);
  target.appendChild(s);
  return s;
}

/* T3.3 — RESUMEN (historial: título + sub) */
function buildResumen() {
  const resumenEl = document.createElement("ul");
  resumenEl.className = "info__resumen";
  t("info.resumen.items").forEach((item) => {
    const [title, ...rest] = item.split(" · ");
    const li = document.createElement("li");
    li.className = "info__resumen__item";
    const titleEl = document.createElement("span");
    titleEl.className = "info__resumen__title";
    titleEl.textContent = title;
    li.appendChild(titleEl);
    if (rest.length) {
      const subEl = document.createElement("span");
      subEl.className = "info__resumen__sub";
      subEl.textContent = rest.join(" / ");
      li.appendChild(subEl);
    }
    resumenEl.appendChild(li);
  });
  return resumenEl;
}

/* T3.3 — ON THE WEB (enlaces inline) */
function buildWeb() {
  const webLinks = t("info.onTheWeb.links");
  const webEl = document.createElement("div");
  webEl.className = "info__web";
  webLinks.forEach((label, i) => {
    const url = WEB_URLS[i] ?? { href: "#", external: false };
    const a = document.createElement("a");
    a.className = "info__weblink";
    a.textContent = label;
    a.href = url.href;
    if (url.external) a.setAttribute("target", "_blank");
    webEl.appendChild(a);
    if (i < webLinks.length - 1) webEl.append(",\u00a0");
  });
  return webEl;
}

/* «Lo que es tuyo»: la promesa de propiedad, numerada. */
function buildTuyo() {
  const lista = document.createElement("ol");
  lista.className = "info__tuyo";
  t("info.tuyo.items").forEach((texto) => {
    const li = document.createElement("li");
    li.className = "info__tuyo__item m-entra";
    li.textContent = texto;
    lista.appendChild(li);
  });
  return lista;
}

/* T3.1 + T3.2 + T3.3 + T3.4 + T5.2 — Construye toda la página. Se reconstruye
     en cada cambio de idioma (evento i18n:change) porque RESUMEN, ON THE WEB y
     COLOFÓN se generan con t() dinámicamente y apply() no los refresca. El
     titular, «Sobre mí» y la nota tampoco llevan data-i18n: se parten en
     palabras o llevan el glitch, y apply() los dejaría en texto plano. */
let cream;
let fondo = { stop() {} };
function build() {
  fondo.stop();
  main.innerHTML = "";

  /* El lienzo de puntos de la portada, detrás de la cabecera. */
  const capa = document.createElement("div");
  capa.className = "c-fondo-cabecera";
  main.appendChild(capa);
  fondo = mountFondo(capa, {});

  infoRoot = document.createElement("div");
  infoRoot.className = "info";
  main.appendChild(infoRoot);

  /* T3.1 — Head: badge + título + sub */
  const head = document.createElement("header");
  head.className = "info__head";
  head.innerHTML = `
      <span class="info__badge m-tras-titulo" data-i18n="info.badge"></span>
      <h1 class="info__title"></h1>
      <p class="info__sub m-tras-titulo" data-i18n="info.sub"></p>
    `;
  const titulo = head.querySelector(".info__title");
  titulo.textContent = t("info.title");
  palabras([titulo], head, { suave: true });
  infoRoot.appendChild(head);

  /* Cream wrapper solo para About Me */
  cream = document.createElement("div");
  cream.className = "cream-section";
  infoRoot.appendChild(cream);

  /* T3.2 — SOBRE MÍ (dentro del cream): se enciende palabra a palabra. */
  const sobre = section(
    "info.sobreMi.title",
    `
      <p class="info__sobre"></p>
      <p class="info__nota"></p>
      <a class="info__cta" href="${ruta("lobby")}#revision" data-ruta="lobby" data-ancla="revision"><span data-i18n="info.cta"></span> →</a>
    `,
    cream
  );
  const parrafo = sobre.querySelector(".info__sobre");
  parrafo.textContent = t("info.sobreMi.text");
  revela(parrafo);
  glitch(sobre.querySelector(".info__nota"), t("info.sobreMi.nota"));

  section("info.tuyo.title", buildTuyo(), infoRoot);

  /* T3.2 — FOCUS (fuera del cream) */
  section(
    "info.focus.title",
    `<ul class="info__list" data-list="info.focus.items"></ul>`,
    infoRoot
  );

  /* T3.2 — EXTRA (fuera del cream) */
  section(
    "info.extra.title",
    `<ul class="info__list" data-list="info.extra.items"></ul>`,
    infoRoot
  );

  /* T3.3 — RESUMEN (fuera del cream) */
  section("info.resumen.title", buildResumen(), infoRoot);

  /* T3.3 — ON THE WEB (fuera del cream) */
  section("info.onTheWeb.title", buildWeb(), infoRoot);

  /* T3.4 — COLOFÓN (fuera del cream) */
  section("info.colofon.title", buildColofon(), infoRoot);

  /* T3.2 — EMAIL (fuera del cream) */
  section(
    "info.email.title",
    `<a class="info__email" href="mailto:${t("info.email.text")}" data-i18n="info.email.text"></a>`,
    infoRoot
  );

  refresh();
}

build();
document.addEventListener("i18n:change", build);
