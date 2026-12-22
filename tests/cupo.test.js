import { describe, expect, it } from "vitest";

import { LIMITE, VENTANA, apunta, estado } from "../src/js/components/cupo.js";

const memoria = () => {
  const datos = new Map();
  return {
    getItem: (k) => datos.get(k) ?? null,
    setItem: (k, v) => datos.set(k, String(v)),
  };
};

describe("cupo del buscador", () => {
  it("deja 5 dominios distintos y bloquea el sexto", () => {
    const s = memoria();
    for (let i = 0; i < LIMITE; i++) {
      expect(estado(1000 + i, s).puede(`d${i}.es`)).toBe(true);
      apunta(`d${i}.es`, 1000 + i, s);
    }
    const e = estado(2000, s);
    expect(e.quedan).toBe(0);
    expect(e.puede("otro.es")).toBe(false);
    expect(e.libreEn).toBe(1000 + VENTANA);
  });

  it("repetir un dominio ya buscado no gasta cupo y sigue permitido", () => {
    const s = memoria();
    apunta("a.es", 0, s);
    apunta("a.es", 10, s);
    expect(estado(20, s).quedan).toBe(LIMITE - 1);
    for (let i = 0; i < LIMITE - 1; i++) apunta(`d${i}.es`, 30, s);
    expect(estado(40, s).puede("a.es")).toBe(true);
  });

  it("libera la búsqueda más antigua a las 24 horas", () => {
    const s = memoria();
    for (let i = 0; i < LIMITE; i++) apunta(`d${i}.es`, i * 1000, s);
    expect(estado(VENTANA - 1, s).quedan).toBe(0);
    const luego = estado(VENTANA, s);
    expect(luego.quedan).toBe(1);
    expect(luego.libreEn).toBe(null);
    expect(luego.puede("nuevo.es")).toBe(true);
  });

  it("sin almacenamiento o con datos corruptos no bloquea", () => {
    expect(estado(0, null).puede("x.es")).toBe(true);
    const s = memoria();
    s.setItem("sv-busquedas", "{roto");
    expect(estado(0, s).quedan).toBe(LIMITE);
  });
});
