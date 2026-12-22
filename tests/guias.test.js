import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import es from "../src/js/i18n/locales/es.json";
import en from "../src/js/i18n/locales/en.json";
import { ruta } from "../src/js/i18n/index.js";
import { GUIAS } from "../src/js/data/guias.js";

const raiz = resolve(import.meta.dirname, "..");
const CLAVES = Object.keys(GUIAS);

/* La forma del artículo sin su texto: tipo de cada bloque y tamaño de listas y
   tablas, para que la versión inglesa no se quede atrás. */
const forma = (g) => ({
  partes: g.partes.map((p) =>
    p.b.map((b) =>
      typeof b === "string"
        ? "p"
        : b.fig
          ? b.fig
          : b.ul
            ? `ul${b.ul.length}`
            : `t${b.filas.map((f) => f.length)}`
    )
  ),
  fuentes: g.fuentes.map(([, url]) => url),
});

describe("guías", () => {
  it.each(CLAVES)("%s dice lo mismo en los dos idiomas", (k) => {
    expect(forma(GUIAS[k].en)).toEqual(forma(GUIAS[k].es));
  });

  it.each(CLAVES)("%s tiene página, fecha y tablas completas", (k) => {
    const html = readFileSync(resolve(raiz, `.${ruta(k, "es")}.html`), "utf8");
    expect(html).toContain(`<body data-guia="${k}">`);
    expect(GUIAS[k].comprobado).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    for (const g of [GUIAS[k].es, GUIAS[k].en]) {
      for (const b of g.partes.flatMap((p) => p.b)) {
        if (b.fig) continue;
        for (const fila of b.filas ?? [])
          expect(fila).toHaveLength(b.cab.length);
      }
    }
  });

  it("las capturas existen", () => {
    for (const { es, en } of Object.values(GUIAS)) {
      for (const b of [...es.partes, ...en.partes].flatMap((p) => p.b)) {
        if (b.fig !== "captura") continue;
        expect(existsSync(resolve(raiz, `public${b.img}`))).toBe(true);
        expect(b.alt).toBeTruthy();
      }
    }
  });

  it("los enlaces internos llevan a páginas que existen", () => {
    const enlaces = [...JSON.stringify(GUIAS).matchAll(/\]\(([^)]+)\)/g)].map(
      (m) => m[1]
    );
    expect(enlaces.length).toBeGreaterThan(0);
    for (const k of enlaces) expect(CLAVES).toContain(k);
  });

  it("la lista enlaza todas las guías, con el mismo título", () => {
    for (const [d, lang] of [
      [es, "es"],
      [en, "en"],
    ]) {
      expect(d.guias.items.map((g) => g.pagina).sort()).toEqual(
        [...CLAVES].sort()
      );
      for (const g of d.guias.items)
        expect(g.q).toBe(GUIAS[g.pagina][lang].titulo);
    }
    expect(Object.keys(en.guias)).toEqual(Object.keys(es.guias));
  });
});
