import es from "./locales/es.json";
import en from "./locales/en.json";

const DICTS = { es, en };
const STORAGE_KEY = "i18n-lang";
const DEFAULT_LANG = "es";

function readStored() {
  try {
    return typeof localStorage !== "undefined"
      ? localStorage.getItem(STORAGE_KEY)
      : null;
  } catch {
    return null;
  }
}

function writeStored(lang) {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEY, lang);
    }
  } catch {
    /* localStorage no disponible (tests, modo privado) */
  }
}

/* El idioma lo dice la URL. El inglés vive bajo /en/ (/en/, /en/info…) y
   todo lo demás es español: cada idioma tiene su dirección, que es lo que
   indexan los buscadores y lo que se comparte. `?lang=en` manda sobre la ruta:
   lo usan `npm run cv:pdf` y el prerenderizado del build para pintar el
   inglés sobre los .html. Sin `location` (tests) vale lo guardado o el
   español. */
function readFromUrl() {
  try {
    if (typeof location === "undefined") return null;
    const param = new URLSearchParams(location.search).get("lang");
    if (param && DICTS[param]) return param;
    return /^\/en(\/|$)/.test(location.pathname) ? "en" : "es";
  } catch {
    return null;
  }
}

let current = (() => {
  const fromUrl = readFromUrl();
  if (fromUrl && DICTS[fromUrl]) return fromUrl;
  const stored = readStored();
  return stored && DICTS[stored] ? stored : DEFAULT_LANG;
})();

/* Dirección de cada página en cada idioma. */
const RUTAS = {
  lobby: "/",
  info: "/info",
  work: "/work",
  resume: "/resume",
  legal: "/legal",
  guias: "/guias",
  guiaOracleAws: "/guias/oracle-vs-aws-gratis",
  guiaNubes: "/guias/aws-azure-oracle",
  guiaCoste: "/guias/cuanto-cuesta-servidor-propio",
  guiaSustituir: "/guias/alternativas-zapier-intercom-teamviewer",
  guiaSaasServidor: "/guias/saas-o-servidor-propio",
  guiaSuscripciones: "/guias/dejar-de-pagar-suscripciones",
};

export function ruta(page, lang = current) {
  const r = RUTAS[page] ?? "/";
  if (lang !== "en") return r;
  return r === "/" ? "/en/" : `/en${r}`;
}

export function getLang() {
  return current;
}

export function availableLangs() {
  return Object.keys(DICTS);
}

export function setLang(lang) {
  if (!DICTS[lang]) return current;
  const changed = current !== lang;
  current = lang;
  writeStored(lang);
  if (typeof document !== "undefined") {
    apply(document);
    if (changed) {
      document.dispatchEvent(
        new CustomEvent("i18n:change", { detail: { lang } })
      );
    }
  }
  return current;
}

function resolve(obj, path) {
  return path
    .split(".")
    .reduce(
      (acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined),
      obj
    );
}

export function t(key, vars) {
  let value = resolve(DICTS[current], key);
  if (value === undefined) value = resolve(DICTS[DEFAULT_LANG], key);
  if (value === undefined) return key;
  if (typeof value === "string" && vars) {
    for (const [name, replacement] of Object.entries(vars)) {
      value = value.split(`{${name}}`).join(String(replacement));
    }
  }
  return value;
}

export function apply(scope = document) {
  if (!scope) return;
  scope.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  scope.querySelectorAll("[data-list]").forEach((el) => {
    const items = t(el.getAttribute("data-list"));
    if (!Array.isArray(items)) return;
    el.textContent = "";
    items.forEach((item) => {
      const node = el.ownerDocument.createElement("li");
      node.textContent = item;
      el.appendChild(node);
    });
  });
  /* Enlaces internos: data-ruta="info" apunta a /info o a /en/info según el
     idioma; data-ancla añade el #. */
  scope.querySelectorAll("[data-ruta]").forEach((el) => {
    const ancla = el.getAttribute("data-ancla");
    el.setAttribute(
      "href",
      ruta(el.getAttribute("data-ruta")) + (ancla ? `#${ancla}` : "")
    );
  });
  if (typeof document !== "undefined" && scope === document) {
    document.documentElement.setAttribute("lang", current);
  }
}
