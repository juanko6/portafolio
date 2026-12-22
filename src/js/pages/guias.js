/* Índice de guías (/guias). Se vuelve a pintar en cada cambio de idioma. */

import { mount } from "../components/page.js";
import { lista, vive } from "../components/guias.js";
import { t } from "../i18n/index.js";

const { main } = mount(document.querySelector("#app"), { page: "guias" });
main.classList.add("guias");

let suelta = () => {};

function pinta() {
  suelta();
  main.innerHTML = `
    <header class="guias__cabeza">
      <h1 class="guias__titulo">${t("guias.titulo")}</h1>
      <p class="guias__sub">${t("guias.sub")}</p>
    </header>
    <div class="guias__crema">
      <div class="guias__ancho">${lista(2)}</div>
    </div>`;
  suelta = vive(main);
}

pinta();
document.addEventListener("i18n:change", pinta);
