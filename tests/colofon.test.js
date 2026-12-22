import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { buildColofon, colofonField } from "../src/js/components/colofon.js";
import { setLang } from "../src/js/i18n/index.js";

/* Mismo enfoque que lang-toggle.test.js: no hay jsdom, así que se monta un
   `document` falso con lo mínimo que usa el componente. */
function makeEl(tag) {
  return {
    tag,
    children: [],
    textContent: "",
    _attrs: {},
    setAttribute(name, value) {
      this._attrs[name] = String(value);
    },
    getAttribute(name) {
      return this._attrs[name];
    },
    appendChild(child) {
      this.children.push(child);
      return child;
    },
    querySelectorAll() {
      return [];
    },
    dispatchEvent() {
      return true;
    },
  };
}

beforeEach(() => {
  if (typeof globalThis.CustomEvent === "undefined") {
    globalThis.CustomEvent = class {
      constructor(type, options = {}) {
        this.type = type;
        this.detail = options.detail;
      }
    };
  }
  const doc = makeEl("document");
  doc.createElement = (tag) => makeEl(tag);
  doc.documentElement = makeEl("html");
  globalThis.document = doc;
});

afterEach(() => {
  setLang("es");
  delete globalThis.document;
});

describe("colofonField", () => {
  it("parte la clave en etiqueta y valor", () => {
    const [label, value] = colofonField("info.colofon.desarrollo").children;
    expect(label.textContent).toBe("DESARROLLO");
    expect(value.textContent).toBe("Juan C. Gutiérrez");
  });

  it("sin href, el valor es un span sin enlace", () => {
    const [, value] = colofonField("info.colofon.tipografia").children;
    expect(value.tag).toBe("span");
    expect(value.getAttribute("href")).toBeUndefined();
  });

  it("con href, el valor es un enlace con la clase de enlace", () => {
    const [, value] = colofonField("info.colofon.desarrollo", "/info").children;
    expect(value.tag).toBe("a");
    expect(value.getAttribute("href")).toBe("/info");
    expect(value.className).toContain("info__colofon-link");
  });
});

describe("buildColofon", () => {
  /* T6.3 — los enlaces a los portafolios anteriores son la razón de ser de
     este test: la v2 primero, después la v1. */
  it("enlaza las versiones anteriores en español", () => {
    const [, , versiones] = buildColofon().children;
    const [label, value] = versiones.children;
    expect(label.textContent).toBe("VERSIONES ANTERIORES");
    const enlaces = value.children.filter((c) => c.tag === "a");
    expect(enlaces.map((a) => a.textContent)).toEqual([
      "v2 · 2026",
      "v1 · 2025",
    ]);
    expect(enlaces.map((a) => a.getAttribute("href"))).toEqual([
      "/v2/index.html",
      "/v1/index.html",
    ]);
  });

  it("enlaza las versiones anteriores en inglés", () => {
    setLang("en");
    const [, , versiones] = buildColofon().children;
    const [label] = versiones.children;
    expect(label.textContent).toBe("PREVIOUS VERSIONS");
  });

  it("mantiene retrato y bonus después de los campos", () => {
    const children = buildColofon().children;
    expect(children.map((c) => c.tag)).toEqual([
      "div",
      "div",
      "div",
      "img",
      "p",
    ]);
  });
});
