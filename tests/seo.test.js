import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import es from "../src/js/i18n/locales/es.json";
import en from "../src/js/i18n/locales/en.json";

/* El <head> de cada página es lo que leen las redes y los buscadores que no
   ejecutan JS, y meta.js lo sustituye por meta.* del idioma activo. Si los dos
   se separan, la página dice una cosa al cargar y otra al compartirla. */

const raiz = resolve(import.meta.dirname, "..");
const lee = (f) => readFileSync(resolve(raiz, f), "utf8");
/* Prettier parte las etiquetas largas en varias líneas. */
const plano = (f) => lee(f).replace(/\s+/g, " ");
const PAGINAS = [
  ["index.html", "lobby", "https://juanko.com/", "https://juanko.com/en/"],
  [
    "info.html",
    "info",
    "https://juanko.com/info",
    "https://juanko.com/en/info",
  ],
  [
    "work.html",
    "work",
    "https://juanko.com/work",
    "https://juanko.com/en/work",
  ],
  [
    "resume.html",
    "resume",
    "https://juanko.com/resume",
    "https://juanko.com/en/resume",
  ],
  [
    "legal.html",
    "legal",
    "https://juanko.com/legal",
    "https://juanko.com/en/legal",
  ],
  [
    "guias.html",
    "guias",
    "https://juanko.com/guias",
    "https://juanko.com/en/guias",
  ],
  [
    "guias/oracle-vs-aws-gratis.html",
    "guiaOracleAws",
    "https://juanko.com/guias/oracle-vs-aws-gratis",
    "https://juanko.com/en/guias/oracle-vs-aws-gratis",
  ],
  [
    "guias/aws-azure-oracle.html",
    "guiaNubes",
    "https://juanko.com/guias/aws-azure-oracle",
    "https://juanko.com/en/guias/aws-azure-oracle",
  ],
  [
    "guias/cuanto-cuesta-servidor-propio.html",
    "guiaCoste",
    "https://juanko.com/guias/cuanto-cuesta-servidor-propio",
    "https://juanko.com/en/guias/cuanto-cuesta-servidor-propio",
  ],
  [
    "guias/alternativas-zapier-intercom-teamviewer.html",
    "guiaSustituir",
    "https://juanko.com/guias/alternativas-zapier-intercom-teamviewer",
    "https://juanko.com/en/guias/alternativas-zapier-intercom-teamviewer",
  ],
  [
    "guias/saas-o-servidor-propio.html",
    "guiaSaasServidor",
    "https://juanko.com/guias/saas-o-servidor-propio",
    "https://juanko.com/en/guias/saas-o-servidor-propio",
  ],
  [
    "guias/dejar-de-pagar-suscripciones.html",
    "guiaSuscripciones",
    "https://juanko.com/guias/dejar-de-pagar-suscripciones",
    "https://juanko.com/en/guias/dejar-de-pagar-suscripciones",
  ],
];

const etiqueta = (html, attr) =>
  html.match(new RegExp(`<meta\\s+${attr}\\s+content="([^"]*)"`))?.[1];

describe("SEO", () => {
  it.each(PAGINAS)(
    "%s: el <head> coincide con meta.%s",
    (f, page, url, urlEn) => {
      const html = plano(f);
      const m = es.meta[page];
      expect(html.match(/<title>([^<]*)<\/title>/)[1].trim()).toBe(m.title);
      expect(etiqueta(html, 'name="description"')).toBe(m.description);
      expect(etiqueta(html, 'property="og:title"')).toBe(m.title);
      expect(etiqueta(html, 'property="og:description"')).toBe(m.social);
      expect(html).toContain(`<link rel="canonical" href="${url}" />`);
      expect(html).toContain(`hreflang="en" href="${urlEn}"`);
      expect(html).toContain(`hreflang="x-default" href="${url}"`);
    }
  );

  it("meta tiene las mismas claves en los dos idiomas", () => {
    for (const [, page] of PAGINAS) {
      expect(Object.keys(en.meta[page]).sort()).toEqual(
        Object.keys(es.meta[page]).sort()
      );
    }
  });

  it("los títulos caben en el resultado de búsqueda", () => {
    for (const d of [es, en]) {
      for (const [, page] of PAGINAS) {
        expect(d.meta[page].title.length).toBeLessThanOrEqual(65);
        expect(d.meta[page].description.length).toBeLessThanOrEqual(160);
      }
    }
  });

  it("los datos estructurados son JSON válido", () => {
    for (const f of ["index.html", "info.html"]) {
      const bloques = [
        ...lee(f).matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
        ),
      ];
      expect(bloques.length).toBe(1);
      expect(() => JSON.parse(bloques[0][1])).not.toThrow();
    }
  });

  it("cada página oculta el HTML prerenderizado hasta montar", () => {
    for (const [f] of PAGINAS) {
      expect(plano(f)).toContain(
        "#app[data-prerender] { visibility: hidden; }"
      );
    }
  });

  it("el sitemap lista todas las páginas y robots.txt lo enlaza", () => {
    const sitemap = lee("public/sitemap.xml");
    for (const [, , url, urlEn] of PAGINAS) {
      expect(sitemap).toContain(`<loc>${url}</loc>`);
      expect(sitemap).toContain(`hreflang="en" href="${urlEn}"`);
    }
    expect(lee("public/robots.txt")).toContain(
      "Sitemap: https://juanko.com/sitemap.xml"
    );
  });
});
