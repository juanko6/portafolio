/* Aviso legal y privacidad: lo que pide la LSSI (quién es el titular) y el
   RGPD (qué datos se tratan, para qué y con quién). Los textos están en
   legal.* de cada idioma; aquí solo se pintan. Se vuelve a pintar en cada
   cambio de idioma (evento i18n:change). */

import { mount } from "../components/page.js";
import { t } from "../i18n/index.js";

const CORREO = "juanko.dev@gmail.com";

/* Los datos del titular. Los que faltan salen como «pendiente» con
   data-pendiente, y deploy/publish.sh no publica una página que lo tenga. */
const TITULAR = {
  nombre: "Juan Carlos Gutiérrez Cáceres",
  nif: "Z1833820N",
  domicilio: "Calle Gran Capitán, 28 · 03400 Villena (Alicante), España",
};

const { main } = mount(document.querySelector("#app"), { page: "legal" });
main.classList.add("legal");

const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]
  );

/* Los textos son nuestros (locales/*.json): se escapan igual y solo se
   sustituyen dos marcas por enlaces. */
const parrafo = (texto) =>
  `<p>${esc(texto)
    .replace("{correo}", `<a href="mailto:${CORREO}">${CORREO}</a>`)
    .replace(
      "{aepd}",
      `<a href="https://www.aepd.es" target="_blank" rel="noopener">aepd.es</a>`
    )}</p>`;

const dato = (clave, valor) => `
  <div class="legal__dato">
    <dt>${esc(t(`legal.titular.${clave}`))}</dt>
    <dd>${
      valor
        ? valor
        : `<span class="legal__pendiente" data-pendiente>${esc(t("legal.pendiente"))}</span>`
    }</dd>
  </div>`;

const parte = (id, clave) => `
  <section class="legal__parte" id="${id}" aria-labelledby="${id}-titulo">
    <h2 class="legal__parte-titulo" id="${id}-titulo">${esc(t(`legal.${clave}.titulo`))}</h2>
    ${t(`legal.${clave}.bloques`)
      .map(
        (b) => `
      <div class="legal__bloque">
        <h3 class="legal__h">${esc(b.h)}</h3>
        <div class="legal__texto">${b.p.map(parrafo).join("")}</div>
      </div>`
      )
      .join("")}
  </section>`;

function pinta() {
  main.innerHTML = `
    <header class="legal__head">
      <span class="legal__badge">${esc(t("legal.badge"))}</span>
      <h1 class="legal__title">${esc(t("legal.title"))}</h1>
      <p class="legal__sub">${esc(t("legal.sub"))}</p>
    </header>
    <section class="legal__parte" id="titular" aria-labelledby="titular-titulo">
      <h2 class="legal__parte-titulo" id="titular-titulo">${esc(t("legal.titular.titulo"))}</h2>
      <dl class="legal__datos">
        ${dato("nombre", TITULAR.nombre && esc(TITULAR.nombre))}
        ${dato("nif", TITULAR.nif && esc(TITULAR.nif))}
        ${dato("domicilio", TITULAR.domicilio && esc(TITULAR.domicilio))}
        ${dato("correo", `<a href="mailto:${CORREO}">${CORREO}</a>`)}
        ${dato("actividad", esc(t("legal.titular.actividadValor")))}
      </dl>
    </section>
    ${parte("aviso", "aviso")}
    ${parte("privacidad", "privacidad")}
    <p class="legal__actualizado">${esc(t("legal.actualizado"))}</p>
  `;
}

pinta();
document.addEventListener("i18n:change", pinta);
