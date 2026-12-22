import { mount } from "../components/page.js";
import { palabras } from "../components/movimiento.js";
import { ruta, t } from "../i18n/index.js";
import { mount as mountList } from "../components/project-list.js";
import { mount as mountFondo } from "../components/hero-canvas.js";
import { PROJECTS } from "../data/projects.js";

const { main, refresh } = mount(document.querySelector("#app"), {
  page: "work",
});

/* T4.2 + T5.2 — Construye el contenido dinámico según el idioma activo. Se
   reconstruye en cada cambio de idioma (evento i18n:change) porque parte del
   contenido usa t() + data bilingüe de projects.js que apply() no toca.

   Dos bloques: los casos de cliente, con su antes y su ahora, y el
   laboratorio, donde va lo que es I+D propio. Cierra con el mismo gancho de la
   portada: la revisión gratis. */
let fondo = { stop() {} };
function build() {
  fondo.stop();
  main.innerHTML = "";

  /* El lienzo de puntos de la portada, detrás de la cabecera. */
  const capa = document.createElement("div");
  capa.className = "c-fondo-cabecera";
  main.appendChild(capa);
  fondo = mountFondo(capa, {});

  const work = document.createElement("div");
  work.className = "work";
  main.appendChild(work);

  const casos = PROJECTS.filter((p) => p.grupo !== "laboratorio");
  const lab = PROJECTS.filter((p) => p.grupo === "laboratorio");

  /* T4.2 — Head: título (con count) + años + sub */
  const head = document.createElement("header");
  head.className = "work__head";
  head.innerHTML = `
    <h1 class="work__title"></h1>
    <span class="work__years m-tras-titulo" data-i18n="work.years"></span>
    <p class="work__sub m-tras-titulo" data-i18n="work.sub"></p>
  `;
  const titulo = head.querySelector(".work__title");
  titulo.textContent = t("work.title", { count: `(${casos.length})` });
  palabras([titulo], head, { suave: true });
  work.appendChild(head);

  mountList(work, { projects: casos });

  /* Laboratorio */
  const labHead = document.createElement("header");
  labHead.className = "work__labhead m-entra";
  labHead.innerHTML = `
    <h2 class="work__labtitle" data-i18n="work.lab.title"></h2>
    <p class="work__sub" data-i18n="work.lab.sub"></p>
  `;
  work.appendChild(labHead);
  mountList(work, { projects: lab });

  /* T4.6 — Cierre: la revisión gratis, como en la portada */
  const letsTalk = document.createElement("section");
  letsTalk.className = "work__letstalk m-entra";
  letsTalk.innerHTML = `
    <div class="cream-section">
      <span class="work__letstalk-chip" data-i18n="work.letsTalk.title"></span>
      <p class="work__letstalk-text" data-i18n="work.letsTalk.intro"></p>
      <a class="work__letstalk-cta" href="${ruta("lobby")}#revision" data-ruta="lobby" data-ancla="revision"><span data-i18n="work.letsTalk.cta"></span> →</a>
      <p class="work__letstalk-mail">
        <span data-i18n="work.letsTalk.mail"></span>
        <a class="work__letstalk-email" href="mailto:${t("work.letsTalk.email")}" data-i18n="work.letsTalk.email"></a>
      </p>
    </div>
  `;
  work.appendChild(letsTalk);

  refresh();
}

build();
document.addEventListener("i18n:change", build);
