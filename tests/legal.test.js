import { describe, expect, it } from "vitest";
import es from "../src/js/i18n/locales/es.json";
import en from "../src/js/i18n/locales/en.json";
import { ruta } from "../src/js/i18n/index.js";

/* El aviso legal tiene que decir lo mismo en los dos idiomas: mismas partes,
   mismos bloques y mismos párrafos, para que la versión inglesa no se quede
   atrás cuando cambie la española. */

const forma = (d) =>
  ["aviso", "privacidad"].map((parte) =>
    d.legal[parte].bloques.map((b) => b.p.length)
  );

describe("legal", () => {
  it("tiene su dirección en cada idioma", () => {
    expect(ruta("legal", "es")).toBe("/legal");
    expect(ruta("legal", "en")).toBe("/en/legal");
  });

  it("las dos versiones tienen las mismas partes y párrafos", () => {
    expect(forma(en)).toEqual(forma(es));
    expect(Object.keys(en.legal.titular).sort()).toEqual(
      Object.keys(es.legal.titular).sort()
    );
  });

  it("los derechos llevan el correo y la AEPD en los dos idiomas", () => {
    for (const d of [es, en]) {
      const derechos = d.legal.privacidad.bloques.at(-1).p.join(" ");
      expect(derechos).toContain("{correo}");
      expect(derechos).toContain("{aepd}");
    }
  });
});
