/* Color de un logo de marca sobre un fondo dado. Si el color de la marca no
   llega a 2:1 de contraste con el fondo (el amarillo de Mailchimp sobre
   crema, el negro de Vercel sobre el panel oscuro), se pinta con la tinta
   que se pase en su lugar. */

/* Luminancia relativa (WCAG) de un color "rrggbb". */
function luz(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function colorMarca(hex, fondo, tinta) {
  const [a, b] = [luz(hex), luz(fondo)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05) < 2 ? tinta : `#${hex}`;
}

/* SVG de un icono de Simple Icons, con su color ya resuelto. */
export const logoMarca = (icono, clase, color) =>
  `<svg class="${clase}" viewBox="0 0 24 24" style="--marca:${color}" focusable="false" aria-hidden="true"><path d="${icono.path}"/></svg>`;
