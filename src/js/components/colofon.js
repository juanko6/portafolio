import { t } from "../i18n/index.js";

/* T3.4 — Un campo del colofón a partir de una clave "ETIQUETA: valor".
   T6.3 — Con `href`, el valor se pinta como enlace en vez de como texto. */
export function colofonField(key, href) {
  const [label, value] = t(key).split(": ");
  const field = document.createElement("div");
  field.className = "info__colofon-field";

  const labelEl = document.createElement("span");
  labelEl.className = "info__colofon-label";
  labelEl.textContent = label;

  const valueEl = document.createElement(href ? "a" : "span");
  valueEl.className = href
    ? "info__colofon-value info__colofon-link"
    : "info__colofon-value";
  if (href) valueEl.setAttribute("href", href);
  valueEl.textContent = value;

  field.appendChild(labelEl);
  field.appendChild(valueEl);
  return field;
}

/* Versiones anteriores archivadas, de la más reciente a la más antigua. Cada
   una vive en public/vN/ (scripts/archivar-version.sh) y se enlaza con su
   index.html: el servidor de desarrollo resuelve /vN/ contra la raíz. */
export const VERSIONES = [
  ["v2 · 2026", "/v2/index.html"],
  ["v1 · 2025", "/v1/index.html"],
];

/* Un campo con la etiqueta y un enlace por versión, separados por comas. */
export function colofonVersiones() {
  const field = document.createElement("div");
  field.className = "info__colofon-field";

  const labelEl = document.createElement("span");
  labelEl.className = "info__colofon-label";
  labelEl.textContent = t("info.colofon.versiones");

  const valueEl = document.createElement("span");
  valueEl.className = "info__colofon-value";
  VERSIONES.forEach(([nombre, href], i) => {
    if (i > 0) {
      const sep = document.createElement("span");
      sep.textContent = ", ";
      valueEl.appendChild(sep);
    }
    const a = document.createElement("a");
    a.className = "info__colofon-link";
    a.setAttribute("href", href);
    a.textContent = nombre;
    valueEl.appendChild(a);
  });

  field.appendChild(labelEl);
  field.appendChild(valueEl);
  return field;
}

/* T3.4 — Colofón completo: desarrollo + tipografía + versiones anteriores
   (T6.3) + retrato + bonus. Se reconstruye en cada cambio de idioma. */
export function buildColofon() {
  const colofonEl = document.createElement("div");
  colofonEl.className = "info__colofon";
  colofonEl.appendChild(colofonField("info.colofon.desarrollo"));
  colofonEl.appendChild(colofonField("info.colofon.tipografia"));
  colofonEl.appendChild(colofonVersiones());

  const portrait = document.createElement("img");
  portrait.className = "info__portrait";
  portrait.src = "/img/retrato.jpg";
  portrait.alt = "";
  portrait.loading = "lazy";
  colofonEl.appendChild(portrait);

  const bonus = document.createElement("p");
  bonus.className = "info__bonus";
  bonus.setAttribute("data-i18n", "info.colofon.bonus");
  colofonEl.appendChild(bonus);

  return colofonEl;
}
