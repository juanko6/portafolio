/* Ilustraciones de las guías: SVG de trazo propio, sin texto que traducir.
   Quietas ya se entienden; el movimiento lo pone src/css/pages/guias.css, que
   respeta prefers-reduced-motion y se para con .is-quieta. */

const servidor = (x, y, clase) => `
  <g class="${clase}" transform="translate(${x} ${y})">
    ${[0, 34, 68]
      .map(
        (dy, i) => `
    <rect y="${dy}" width="150" height="28" rx="5"/>
    <circle class="il-led" style="--i:${i}" cx="16" cy="${dy + 14}" r="4"/>
    <path d="M34 ${dy + 14}h44M122 ${dy + 14}h12"/>`
      )
      .join("")}
  </g>`;

/* Seis arcos, uno por mes: se apagan uno detrás de otro. */
const meses = (cx, cy, r) =>
  Array.from({ length: 6 }, (_, i) => {
    const punto = (grados) => {
      const a = ((grados - 90) * Math.PI) / 180;
      return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
    };
    return `<path class="il-mes" style="--i:${i}" d="M${punto(i * 60 + 6)}A${r} ${r} 0 0 1 ${punto(i * 60 + 54)}"/>`;
  }).join("");

const INFINITO =
  "M145 90C120 55 65 50 65 90S120 125 145 90S225 50 225 90S170 125 145 90Z";

const NUBE = "M34 78a24 24 0 0 1 2-48a34 34 0 0 1 65-6a27 27 0 0 1 9 54Z";

/* Puntos que caen de la nube: la de Oracle deja pasar muchos más. */
const lluvia = (columnas, filas) =>
  columnas
    .flatMap((x, c) =>
      Array.from(
        { length: filas },
        (_, f) =>
          `<circle class="il-gota" style="--r:${((c * 0.37 + f / filas) % 1).toFixed(2)}" cx="${x}" cy="${100 + (f * 90) / filas}" r="3.5"/>`
      )
    )
    .join("");

const DIBUJOS = {
  /* Izquierda, Oracle: el infinito no para. Derecha, AWS: seis meses. */
  guiaOracleAws: `
    <path class="il-suave" d="${INFINITO}"/>
    <path class="il-cometa" pathLength="100" d="${INFINITO}"/>
    ${servidor(70, 160, "il-oracle")}
    ${meses(335, 90, 44)}
    <text x="335" y="103" class="il-seis">6</text>
    ${servidor(260, 160, "il-aws")}
    <text x="145" y="300">Oracle</text>
    <text x="335" y="300">AWS</text>`,

  guiaNubes: `
    ${[
      [12, "AWS", [72], 2, 0],
      [168, "Azure", [72], 2, 1],
      [324, "Oracle", [36, 54, 72, 90, 108], 5, 2],
    ]
      .map(
        ([x, nombre, columnas, filas, i]) => `
    <g transform="translate(${x} 40)"${i === 2 ? ' class="il-naranja"' : ""}>
      <g class="il-nube" style="--i:${i}"><path d="${NUBE}"/></g>
      ${lluvia(columnas, filas)}
      <path d="M22 206h100"/>
      <text x="72" y="244">${nombre}</text>
    </g>`
      )
      .join("")}`,
};

/* Recorte de cada dibujo: misma proporción (3:2), ajustada a lo que ocupa. */
const VISTA = { guiaOracleAws: "30 33 420 280", guiaNubes: "0 0 480 320" };

export function dibujo(clave) {
  return `<svg class="il" viewBox="${VISTA[clave]}" aria-hidden="true" focusable="false">${DIBUJOS[clave]}</svg>`;
}
