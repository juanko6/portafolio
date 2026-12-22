/* Metadatos de la página según el idioma: título, descripción, etiquetas
   para redes, URL canónica y la dirección de la barra (/info o /en/info).

   El <head> de cada .html trae los valores en español (los que leen las redes
   y los buscadores que no ejecutan JS); aquí se ponen los de meta.<página> del
   idioma activo, al cargar y en cada cambio de idioma. El prerenderizado del
   build guarda el resultado, así que /en/info sale ya con su <head> en inglés
   y se declara a sí misma como canónica, que es lo que esperan sus enlaces
   hreflang. Un test comprueba que el <head> y meta.* (es) dicen lo mismo. */

import { getLang, ruta, t } from "../i18n/index.js";

const SITIO = "https://juanko.com";
const PAGINAS = [
  "lobby",
  "info",
  "work",
  "resume",
  "legal",
  "guias",
  "guiaOracleAws",
  "guiaNubes",
  "guiaCoste",
  "guiaSustituir",
  "guiaSaasServidor",
  "guiaSuscripciones",
];
const LOCALE = { es: "es_ES", en: "en_US" };

function pon(selector, atributo, valor) {
  document.head.querySelector(selector)?.setAttribute(atributo, valor);
}

export function mount(page) {
  if (!PAGINAS.includes(page)) return; /* 404: noindex, se queda como está */

  const aplica = () => {
    const lang = getLang();
    const titulo = t(`meta.${page}.title`);
    const desc = t(`meta.${page}.description`);
    const social = t(`meta.${page}.social`);
    const url = `${SITIO}${ruta(page, lang)}`;

    document.title = titulo;
    pon('meta[name="description"]', "content", desc);
    pon('meta[property="og:title"]', "content", titulo);
    pon('meta[name="twitter:title"]', "content", titulo);
    pon('meta[property="og:description"]', "content", social);
    pon('meta[name="twitter:description"]', "content", social);
    pon('meta[property="og:image:alt"]', "content", t("meta.imagenAlt"));
    pon('meta[property="og:locale"]', "content", LOCALE[lang]);
    pon(
      'meta[property="og:locale:alternate"]',
      "content",
      LOCALE[lang === "en" ? "es" : "en"]
    );
    pon('meta[property="og:url"]', "content", url);
    pon('link[rel="canonical"]', "href", url);

    /* La barra refleja el idioma: al cambiarlo, la página pasa a su
       dirección en ese idioma sin recargar, y un enlace copiado abre lo que
       se ve. Se quita ?lang (la ruta ya lo dice) y se conservan los demás
       parámetros (?pdf=1) y el #. */
    const u = new URL(location.href);
    u.pathname = ruta(page, lang);
    u.searchParams.delete("lang");
    if (u.href !== location.href) history.replaceState(history.state, "", u);
  };

  aplica();
  document.addEventListener("i18n:change", aplica);
}
