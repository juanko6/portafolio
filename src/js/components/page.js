import { mount as mountNav } from "./nav.js";
import { mount as mountFooter } from "./footer.js";
import { mount as mountLangToggle } from "./lang-toggle.js";
import { mount as mountMeta } from "./meta.js";
import { apply } from "../i18n/index.js";

/* `seccion` es lo que marca el menú: en una guía, «guias». Los metadatos y la
   dirección salen siempre de `page`. */
export function mount(el, { page = "lobby", seccion = page } = {}) {
  /* El build deja en #app el HTML ya pintado (para buscadores y redes) y lo
     oculta hasta aquí: se sustituye por el de verdad y se enseña. */
  el.removeAttribute("data-prerender");
  el.innerHTML = `
    <header class="c-header">
      <div class="c-nav-slot"></div>
    </header>
    <main class="c-main" data-page="${page}"></main>
    <div class="c-footer-slot"></div>
  `;

  const onBack = page === "lobby" ? null : () => window.history.back();
  const nav = mountNav(el.querySelector(".c-nav-slot"), {
    page: seccion,
    actual: seccion === page ? "page" : "true",
    onBack,
  });
  mountLangToggle(nav.langSlot);
  mountFooter(el.querySelector(".c-footer-slot"), {});
  mountMeta(page);

  apply(document);

  return {
    main: el.querySelector(".c-main"),
    refresh: () => apply(document),
  };
}
