/* Una guía. Qué guía es lo dice <body data-guia="…"> de su .html; los textos
   están en src/js/data/guias.js. Se vuelve a pintar en cada cambio de idioma. */

import { mount } from "../components/page.js";
import { dibujo } from "../components/ilustraciones.js";
import { palabras } from "../components/movimiento.js";
import { GUIAS } from "../data/guias.js";
import { getLang, ruta, t } from "../i18n/index.js";

const SITIO = "https://juanko.com";
const clave = document.body.dataset.guia;
const guia = GUIAS[clave];

const { main } = mount(document.querySelector("#app"), {
  page: clave,
  seccion: "guias",
});
main.classList.add("guia");

/* El espacio de «69 $» pasa a ser duro: la moneda no baja sola de línea. */
const esc = (s) =>
  String(s)
    .replace(/(\d) ([$€])/g, "$1\u00a0$2")
    .replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]
    );

/* **negrita** y [enlace](destino): una url, o la clave de otra guía. */
const marcas = (s) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[(.+?)\]\((\w+)\)/g, (_, texto, pagina) => {
      return `<a href="${ruta(pagina)}">${texto}</a>`;
    });

/* En el móvil cada fila se apila y la cabecera de columna pasa a data-col.
   Los role hacen falta porque ese display quita la semántica de tabla. */
const tabla = ({ cab, filas }, titulo) => `
  <table class="guia__tabla" role="table" aria-label="${esc(titulo)}">
    <thead role="rowgroup"><tr role="row">${cab
      .map((c) =>
        c
          ? `<th scope="col" role="columnheader">${esc(c)}</th>`
          : `<td role="cell"></td>`
      )
      .join("")}</tr></thead>
    <tbody role="rowgroup">${filas
      .map(
        ([nombre, ...celdas]) => `
      <tr role="row"><th scope="row" role="rowheader">${esc(nombre)}</th>${celdas
        .map(
          (c, i) =>
            `<td role="cell" data-col="${esc(cab[i + 1])}">${esc(c)}</td>`
        )
        .join("")}</tr>`
      )
      .join("")}
    </tbody>
  </table>`;

/* Doce meses: una barra por nube, hasta donde llega lo gratuito. */
const duracion = ({ filas, eje, pie }) => `
  <figure class="guia__fig fig-meses" data-entra>
    ${filas
      .map(
        ([nombre, texto, n]) => `
    <div class="fig-meses__fila${n > 12 ? " fig-meses__fila--sin" : ""}">
      <span class="fig-meses__nombre">${esc(nombre)}</span>
      <span class="fig-meses__pista"><span class="fig-meses__barra" style="--ancho:${Math.min(n, 12) / 12}"></span></span>
      <span class="fig-meses__texto">${esc(texto)}</span>
    </div>`
      )
      .join("")}
    <div class="fig-meses__eje" aria-hidden="true">${eje.map((e) => `<span>${esc(e)}</span>`).join("")}</div>
    <figcaption>${esc(pie)}</figcaption>
  </figure>`;

/* Un punto por cada 100 GB, a escala real. */
const puntos = ({ filas, pie }) => `
  <figure class="guia__fig fig-puntos" data-entra>
    ${filas
      .map(
        ([nombre, texto, n]) => `
    <div class="fig-puntos__fila${n > 1 ? " fig-puntos__fila--mucho" : ""}">
      <span class="fig-puntos__nombre">${esc(nombre)}</span>
      <span class="fig-puntos__malla" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</span>
      <span class="fig-puntos__texto">${esc(texto)}</span>
    </div>`
      )
      .join("")}
    <figcaption>${esc(pie)}</figcaption>
  </figure>`;

/* Barras a escala de `max`. La cuarta casilla de una fila la destaca. */
const barras = ({ filas, max, eje, pie }) => `
  <figure class="guia__fig fig-meses fig-barras" data-entra>
    ${filas
      .map(
        ([nombre, texto, n, destaca]) => `
    <div class="fig-meses__fila${destaca ? " fig-barras__fila--destaca" : ""}">
      <span class="fig-meses__nombre">${esc(nombre)}</span>
      <span class="fig-meses__pista"><span class="fig-meses__barra" style="--ancho:${n / max}"></span></span>
      <span class="fig-meses__texto">${esc(texto)}</span>
    </div>`
      )
      .join("")}
    ${eje ? `<div class="fig-meses__eje" aria-hidden="true">${eje.map((e) => `<span>${esc(e)}</span>`).join("")}</div>` : ""}
    <figcaption>${esc(pie)}</figcaption>
  </figure>`;

/* La lista de suscripciones, revisada: lo cancelado se tacha. */
const decision = ({ filas, pie }) => `
  <figure class="guia__fig fig-decision" data-entra>
    <ul>${filas
      .map(
        ([nombre, que, clase], i) => `
      <li${clase ? ` class="is-${clase}"` : ""} style="--i:${i}"><span class="fig-decision__nombre">${esc(nombre)}</span> <span class="fig-decision__que">${esc(que)}</span></li>`
      )
      .join("")}</ul>
    <figcaption>${esc(pie)}</figcaption>
  </figure>`;

const captura = ({ img, alt, pie }) => `
  <figure class="guia__fig guia__captura" data-entra>
    <img src="${img}" alt="${esc(alt)}" width="1119" height="700" loading="lazy" decoding="async" />
    <figcaption>${esc(pie)}</figcaption>
  </figure>`;

const FIGURAS = { duracion, puntos, barras, decision, captura };

const bloque = (b, titulo) => {
  if (b.fig) return FIGURAS[b.fig](b);
  if (typeof b === "string") return `<p>${marcas(b)}</p>`;
  if (b.ul)
    return `<ul>${b.ul.map((x) => `<li>${marcas(x)}</li>`).join("")}</ul>`;
  return tabla(b, titulo);
};

/* Datos estructurados: quién lo firma y cuándo se comprobó. El build los deja
   en el HTML de cada idioma. */
function datos(g) {
  const url = `${SITIO}${ruta(clave)}`;
  let el = document.head.querySelector("#guia-datos");
  if (!el) {
    el = document.createElement("script");
    el.id = "guia-datos";
    el.type = "application/ld+json";
    document.head.append(el);
  }
  el.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.titulo,
    description: t(`meta.${clave}.description`),
    inLanguage: getLang(),
    dateModified: guia.comprobado,
    image: `${SITIO}/og-image.png`,
    mainEntityOfPage: url,
    author: {
      "@type": "Person",
      "@id": `${SITIO}/#juan`,
      name: "Juan Gutiérrez",
      url: `${SITIO}/`,
      sameAs: [
        "https://www.linkedin.com/in/juanko6",
        "https://github.com/juanko6",
      ],
    },
  });
}

const fecha = (iso) =>
  new Intl.DateTimeFormat(getLang() === "en" ? "en-GB" : "es-ES", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(iso));

function pinta() {
  const g = guia[getLang()];
  datos(g);
  main.innerHTML = `
    <article>
      <header class="guias__cabeza guia__cabeza">
        <div>
        <h1 class="guias__titulo guia__titulo">
          <span class="u-sr">${esc(g.titulo)}</span>
          <span aria-hidden="true" data-palabras>${esc(g.titulo)}</span>
        </h1>
        <p class="guia__firma">Juan Gutiérrez · ${t("guias.comprobado")} <time datetime="${guia.comprobado}">${fecha(guia.comprobado)}</time></p>
        </div>
        <div class="guia__dibujo">
          ${dibujo(clave)}
          <button class="sv-pausa" type="button" data-pausa>${t("lobby.pausar")}</button>
        </div>
      </header>
      <div class="guias__crema">
        <div class="guia__texto">
          <section class="guia__corta" aria-labelledby="guia-corta">
            <h2 id="guia-corta">${t("guias.corta")}</h2>
            <p>${marcas(g.corta)}</p>
          </section>
          ${g.partes
            .map(
              (p) => `
          <section>
            <h2>${esc(p.h)}</h2>
            ${p.b.map((b) => bloque(b, p.h)).join("")}
          </section>`
            )
            .join("")}
          <section class="guia__fuentes">
            <h2>${t("guias.fuentes")}</h2>
            <ul>${g.fuentes
              .map(
                ([texto, url]) =>
                  `<li><a href="${url}" target="_blank" rel="noopener">${esc(texto)}</a></li>`
              )
              .join("")}</ul>
          </section>
          <a class="guias__todas" href="${ruta("guias")}">${t("guias.todas")} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </article>
    <section class="sv guia__fin" aria-labelledby="guia-fin">
      <h2 id="guia-fin">${t("guias.fin")}</h2>
      <form class="sv-medir" data-medir action="${ruta("lobby")}">
        <label class="sv-sr" for="guia-dominio">${t("lobby.medir.label")}</label>
        <input class="sv-medir__campo" id="guia-dominio" type="text" inputmode="url"
          autocomplete="url" spellcheck="false" autocapitalize="off" required
          placeholder="${t("lobby.medir.placeholder")}" aria-describedby="guia-dominio-nota" />
        <button class="sv-medir__boton" type="submit">${t("lobby.medir.boton")}</button>
      </form>
      <p class="sv-medir__nota" id="guia-dominio-nota">${t("lobby.medir.nota")}</p>
    </section>`;

  palabras(main.querySelectorAll("[data-palabras]"), main, { suave: true });
  montaMovimiento();

  /* La búsqueda la hace la portada. El dominio viaja en el # y no en la query
     para que no llegue al servidor ni a sus registros. */
  main.querySelector("[data-medir]").addEventListener("submit", (e) => {
    e.preventDefault();
    const valor = e.target.querySelector("input").value.trim();
    location.href = `${ruta("lobby")}#dominio=${encodeURIComponent(valor)}`;
  });
}

/* Las figuras se dibujan al entrar en pantalla; sin JS o con movimiento
   reducido se quedan en su estado final. El dibujo de la cabecera es un bucle
   y por eso lleva botón de pausa. */
let io = null;

function montaMovimiento() {
  const boton = main.querySelector("[data-pausa]");
  io?.disconnect();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    boton.remove();
    return;
  }
  boton.addEventListener("click", () => {
    const parado = boton.parentElement.classList.toggle("is-quieta");
    boton.textContent = t(parado ? "lobby.seguir" : "lobby.pausar");
  });

  io = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }),
    { threshold: 0.35 }
  );
  main.querySelectorAll("[data-entra]").forEach((f) => {
    f.classList.add("is-espera");
    io.observe(f);
  });
}

pinta();
document.addEventListener("i18n:change", pinta);
