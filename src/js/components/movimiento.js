/* Gestos de movimiento compartidos por la portada, Info y Work. El CSS vive en
   src/css/components/movimiento.css. */

const ESCAPE = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escapa = (texto) => texto.replace(/[&<>"]/g, (c) => ESCAPE[c]);

/* Parte cada línea en palabras que entran a saltos, alternando lado, y deja en
   `raiz` la variable --fin-titulo con el momento en que acaba la última: lo
   que lleve .m-tras-titulo entra entonces. */
export function palabras(lineas, raiz, { suave = false } = {}) {
  let n = 0;
  for (const linea of lineas) {
    linea.innerHTML = linea.textContent
      .trim()
      .split(/\s+/)
      .map((w) => {
        const i = n++;
        const lado = i % 2 ? "der" : "izq";
        return `<span class="m-p" data-lado="${lado}" style="--i:${i}"><span>${escapa(w)}</span></span>`;
      })
      .join(" ");
  }
  /* En modo suave (Info y Work) cada palabra solo asoma: sube un poco y
     aparece, con poco desfase. El titular de la portada salta. */
  raiz?.classList.toggle("m-suave", suave);
  raiz?.style.setProperty(
    "--fin-titulo",
    suave ? `${n * 0.05 + 0.25}s` : `${n * 0.12 + 0.55}s`
  );
}

/* Envuelve cada palabra de `el` en .m-w para que se encienda con el scroll.
   Los elementos que lleve dentro (un icono, un enlace) cuentan como una
   palabra más. */
export function revela(el) {
  const piezas = [];
  for (const nodo of [...el.childNodes]) {
    if (nodo.nodeType === Node.TEXT_NODE) {
      for (const t of nodo.textContent.split(/(\s+)/)) {
        piezas.push(
          !t || /^\s+$/.test(t) ? t : `<span class="m-w">${escapa(t)}</span>`
        );
      }
    } else if (nodo.nodeType === Node.ELEMENT_NODE) {
      piezas.push(`<span class="m-w m-w--icono">${nodo.outerHTML}</span>`);
    }
  }
  el.innerHTML = piezas.join("");
}

/* Pone el texto y una copia en data-texto, de la que salen los dos cortes de
   color del glitch (.m-glitch). Sin data-i18n: la página lo vuelve a poner en
   cada cambio de idioma. */
export function glitch(el, texto) {
  el.textContent = texto;
  el.dataset.texto = texto;
  el.classList.add("m-glitch");
}
