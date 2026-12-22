import { afterEach, describe, expect, it } from "vitest";
import {
  availableLangs,
  getLang,
  ruta,
  setLang,
  t,
} from "../src/js/i18n/index.js";

describe("i18n (es)", () => {
  it("usa es por defecto", () => {
    expect(getLang()).toBe("es");
    expect(availableLangs()).toContain("es");
  });

  it("resuelve claves por ruta con punto", () => {
    expect(t("nav.name")).toBe("JUAN GUTIÉRREZ");
    expect(t("footer.links.mail")).toBe("Mail");
    expect(t("work.years")).toBe("2025—26");
  });

  it("devuelve la clave si no existe (fallback)", () => {
    expect(t("no.existe.clave")).toBe("no.existe.clave");
  });

  it("interpola variables {count}", () => {
    expect(t("work.title", { count: "(4)" })).toBe("Casos (4)");
  });

  it("setLang rechaza idiomas sin diccionario", () => {
    expect(setLang("fr")).toBe(getLang());
    expect(getLang()).toBe("es");
  });
});

describe("i18n (en)", () => {
  afterEach(() => setLang("es"));

  it("en está disponible y setLang('en') lo activa", () => {
    expect(availableLangs()).toContain("en");
    expect(setLang("en")).toBe("en");
    expect(getLang()).toBe("en");
  });

  it("traduce claves al inglés", () => {
    setLang("en");
    expect(t("work.title", { count: "(4)" })).toBe("Cases (4)");
    expect(t("project.rol")).toBe("ROLE");
    expect(t("project.site")).toBe("Live site");
    expect(t("notfound.back")).toBe("Back to /Lobby");
    expect(t("footer.location")).toBe("Alicante, SPAIN");
  });
});

describe("i18n (portada)", () => {
  /* Forma de un valor: las mismas claves y el mismo número de elementos en
     cada lista, sin mirar el texto. */
  const forma = (v) =>
    Array.isArray(v)
      ? v.map(forma)
      : v && typeof v === "object"
        ? Object.fromEntries(
            Object.keys(v)
              .sort()
              .map((k) => [k, forma(v[k])])
          )
        : typeof v;

  it("lobby tiene los mismos textos en español y en inglés", async () => {
    const es = (await import("../src/js/i18n/locales/es.json")).default;
    const en = (await import("../src/js/i18n/locales/en.json")).default;
    expect(forma(en.lobby)).toEqual(forma(es.lobby));
    expect(es.lobby.sistema.detalles).toHaveLength(10);
  });
});

describe("rutas por idioma", () => {
  it("el español va en la raíz y el inglés bajo /en/", () => {
    expect(ruta("lobby", "es")).toBe("/");
    expect(ruta("info", "es")).toBe("/info");
    expect(ruta("lobby", "en")).toBe("/en/");
    expect(ruta("resume", "en")).toBe("/en/resume");
  });
});
