/* Cupo del buscador de la portada: 5 dominios distintos por cada 24 horas.

   Se guarda en el localStorage del visitante, así que es un límite de
   cortesía, no una barrera: quien borre el almacenamiento vuelve a tener
   cupo. La protección de verdad es que el buscador no tiene servidor propio
   (ver detector.js) y que el resolvedor DNS ya limita por IP. Esto sirve para
   que nadie lo use de juguete sin enterarse de que hay un límite, y para
   empujar a pedir la revisión a quien quiera mirar más dominios.

   La ventana es móvil: cada búsqueda caduca 24 horas después de hacerse, así
   que el bloqueo se levanta solo cuando caduca la más antigua. Repetir un
   dominio ya buscado dentro de la ventana no gasta cupo. */

export const LIMITE = 5;
export const VENTANA = 24 * 60 * 60 * 1000;
const CLAVE = "sv-busquedas";

function lee(store) {
  try {
    const lista = JSON.parse(store.getItem(CLAVE) || "[]");
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

/* `store` es localStorage salvo en los tests. Si el navegador no deja usarlo
   (modo privado estricto, almacenamiento bloqueado), no hay límite. */
const almacen = () => {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
};

/* { quedan, libreEn, puede(dominio) }. `libreEn` es el momento en que vuelve
   a quedar una búsqueda libre, o null si ya quedan. */
export function estado(ahora = Date.now(), store = almacen()) {
  if (!store) return { quedan: LIMITE, libreEn: null, puede: () => true };
  const vivas = lee(store).filter(
    (b) => b && typeof b.t === "number" && ahora - b.t < VENTANA
  );
  const quedan = Math.max(0, LIMITE - vivas.length);
  const libreEn = quedan ? null : Math.min(...vivas.map((b) => b.t)) + VENTANA;
  const hechas = new Set(vivas.map((b) => b.d));
  return { quedan, libreEn, puede: (d) => quedan > 0 || hechas.has(d) };
}

/* Apunta una búsqueda hecha. Un dominio ya apuntado en la ventana no se
   vuelve a apuntar. Limpia de paso las caducadas. */
export function apunta(dominio, ahora = Date.now(), store = almacen()) {
  if (!store) return;
  const vivas = lee(store).filter(
    (b) => b && typeof b.t === "number" && ahora - b.t < VENTANA
  );
  if (!vivas.some((b) => b.d === dominio)) vivas.push({ d: dominio, t: ahora });
  try {
    store.setItem(CLAVE, JSON.stringify(vivas));
  } catch {
    /* Sin sitio o bloqueado: se sigue sin límite. */
  }
}
