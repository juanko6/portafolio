import { ruta, t } from "../i18n/index.js";

export function mount(
  el,
  { page = "lobby", actual = "page", onBack = null } = {}
) {
  el.classList.add("c-nav");

  const backMarkup = onBack
    ? '<button class="c-nav__back" type="button" data-back data-i18n="nav.back">Back</button>'
    : "";

  el.innerHTML = `
    <div class="c-nav__left">
      <a class="c-nav__link" href="${ruta("lobby")}" data-ruta="lobby" data-i18n="nav.name">${t("nav.name")}</a>
      <span class="c-nav__label" aria-hidden="true">&nbsp;/&nbsp;<span data-i18n="nav.${page}">${t(`nav.${page}`)}</span></span>
    </div>
    <div class="c-nav__right">
      ${menuMarkup(page, actual)}
      ${backMarkup}
    </div>
  `;

  montarMenu(el.querySelector("[data-menu]"));

  const backEl = el.querySelector("[data-back]");
  if (backEl && onBack) {
    backEl.addEventListener("click", () => onBack());
  }

  return {
    langSlot: el.querySelector("[data-lang-slot]"),
  };
}

/* Menú en la esquina derecha. En móvil va plegado: el botón se queda quieto y
   el panel con Info, Work, Guías y el idioma se despliega hacia la izquierda. En
   pantalla ancha (ANCHO) el panel está siempre abierto, como una barra de
   navegación, y el botón desaparece. */
function menuMarkup(page, valor) {
  const actual = (p) => (p === page ? ` aria-current="${valor}"` : "");
  return `
    <div class="c-menu" data-menu>
      <div class="c-menu__panel" id="c-menu-panel" inert>
        <div class="c-menu__ops">
          <a class="c-menu__op" href="${ruta("info")}" data-ruta="info"${actual("info")} data-i18n="nav.info">${t("nav.info")}</a>
          <a class="c-menu__op" href="${ruta("work")}" data-ruta="work"${actual("work")} data-i18n="nav.work">${t("nav.work")}</a>
          <a class="c-menu__op" href="${ruta("guias")}" data-ruta="guias"${actual("guias")} data-i18n="nav.guias">${t("nav.guias")}</a>
          <span class="c-nav__lang c-menu__lang" data-lang-slot></span>
        </div>
      </div>
      <button class="c-menu__boton" type="button" aria-expanded="false" aria-controls="c-menu-panel">
        <span data-i18n="nav.menu">${t("nav.menu")}</span>
        <span class="c-menu__icono" aria-hidden="true"></span>
      </button>
    </div>
  `;
}

const ANCHO = "(min-width: 48em)";

function montarMenu(raiz) {
  const boton = raiz.querySelector(".c-menu__boton");
  const panel = raiz.querySelector(".c-menu__panel");

  const poner = (abierto) => {
    raiz.classList.toggle("is-abierto", abierto);
    boton.setAttribute("aria-expanded", String(abierto));
    panel.inert = !abierto && !raiz.classList.contains("is-fijo");
  };

  const ancho = window.matchMedia?.(ANCHO);
  const fijar = () => {
    raiz.classList.toggle("is-fijo", Boolean(ancho?.matches));
    poner(false);
  };
  fijar();
  ancho?.addEventListener("change", fijar);

  boton.addEventListener("click", () =>
    poner(!raiz.classList.contains("is-abierto"))
  );

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !raiz.classList.contains("is-abierto")) return;
    poner(false);
    boton.focus();
  });

  document.addEventListener("click", (e) => {
    if (raiz.classList.contains("is-abierto") && !raiz.contains(e.target))
      poner(false);
  });
}
