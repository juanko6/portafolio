/* Lista de guías: la usan la portada y el índice (/guias). Cada fila es su
   dibujo, la pregunta, la respuesta en dos líneas y una flecha; el enlace es la pregunta
   y su ::after cubre la fila entera (ver src/css/pages/guias.css). */

import { dibujo } from "./ilustraciones.js";
import { ruta, t } from "../i18n/index.js";

/* Cada dibujo se mueve cinco segundos al entrar en pantalla y se para solo
   (en CSS, también al pasar el ratón por la fila). Devuelve cómo dejar de
   mirar, para cuando la página se vuelve a pintar. */
export function vive(raiz) {
  const io = new IntersectionObserver(
    (entradas) =>
      entradas.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        io.unobserve(target);
        target.classList.add("is-viva");
        setTimeout(() => target.classList.remove("is-viva"), 5000);
      }),
    { threshold: 0.6 }
  );
  raiz.querySelectorAll(".guias-fila").forEach((f) => io.observe(f));
  return () => io.disconnect();
}

/* `cuantas` recorta la lista: la portada solo enseña las primeras. */
export function lista(nivel = 2, cuantas = Infinity) {
  return `<ul class="guias-lista">${t("guias.items")
    .slice(0, cuantas)
    .map(
      (g) => `
      <li class="guias-fila">
        <div class="guias-fila__dibujo">${dibujo(g.pagina)}</div>
        <h${nivel} class="guias-fila__q"><a href="${ruta(g.pagina)}">${g.q}</a></h${nivel}>
        <p class="guias-fila__r">${g.r}</p>
        <span class="guias-fila__flecha" aria-hidden="true">→</span>
      </li>`
    )
    .join("")}
    </ul>`;
}
