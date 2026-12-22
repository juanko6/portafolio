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

/* Factura con el borde de abajo en zigzag. */
const FACTURA =
  "M150 24H330V282L312 268L294 282L276 268L258 282L240 268L222 282L204 268L186 282L168 268L150 282Z";

const DIBUJOS = {
  /* Tres herramientas sueltas que acaban en un servidor propio. */
  guiaSustituir: `
    ${[60, 160, 260]
      .map(
        (y, i) => `
    <path class="il-via" d="M112 ${y}C190 ${y} 190 160 280 160"/>
    <path class="il-viaje" style="--i:${i}" pathLength="100" d="M112 ${y}C190 ${y} 190 160 280 160"/>
    <rect x="32" y="${y - 38}" width="76" height="76" rx="12"/>`
      )
      .join("")}
    <path d="M76 40L58 64H82L64 82"/>
    <path d="M50 142H90V170H70L58 180V170H50Z"/>
    <path d="M48 242H92V270H48ZM70 270V280M58 280H82"/>
    ${servidor(290, 112, "il-oracle")}`,

  /* Izquierda, cuotas que suben mes a mes. Derecha, el servidor de siempre. */
  guiaSaasServidor: `
    ${[34, 62, 96, 138, 190]
      .map(
        (h, i) =>
          `<rect class="il-cuota" style="--i:${i}" x="${30 + i * 38}" y="${250 - h}" width="26" height="${h}" rx="4"/>`
      )
      .join("")}
    <path d="M22 262H222"/>
    ${servidor(280, 148, "il-oracle")}
    <path class="il-suave" d="M272 262H440"/>
    <path class="il-cometa il-cometa--recta" pathLength="100" d="M272 262H440"/>`,

  /* La balanza: a un lado las cuotas, al otro el servidor. */
  guiaCoste: `
    <path d="M240 96V272M196 272H284"/>
    <g class="il-balanza">
      <path d="M100 96H380"/>
      <circle cx="240" cy="96" r="7"/>
      <path d="M100 96L52 206M100 96L148 206M44 206H156"/>
      ${[194, 176, 158]
        .map((y) => `<rect x="70" y="${y - 6}" width="60" height="16" rx="8"/>`)
        .join("")}
      <g class="il-naranja">
        <path d="M380 96L322 206M380 96L438 206M314 206H446"/>
        ${[178, 152]
          .map(
            (y, i) => `
        <rect x="342" y="${y}" width="76" height="22" rx="4"/>
        <circle class="il-led" style="--i:${i}" cx="354" cy="${y + 11}" r="3.5"/>
        <path d="M368 ${y + 11}h22"/>`
          )
          .join("")}
      </g>
    </g>`,

  /* La factura: las líneas que sobran se van tachando. */
  guiaSuscripciones: `
    <path d="${FACTURA}"/>
    ${[70, 112, 154, 196]
      .map((y) => `<path d="M174 ${y}H250M284 ${y}H306"/>`)
      .join("")}
    <path d="M174 238H214M270 238H306" stroke-width="5"/>
    ${[70, 154, 196]
      .map(
        (y, i) =>
          `<path class="il-tacha" style="--i:${i}" pathLength="100" d="M164 ${y + 5}L316 ${y - 5}"/>`
      )
      .join("")}`,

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
const VISTA = {
  guiaOracleAws: "30 33 420 280",
  guiaNubes: "0 0 480 320",
  guiaSustituir: "0 0 480 320",
  guiaSaasServidor: "10 25 450 300",
  guiaCoste: "18 30 450 300",
  guiaSuscripciones: "24 9 432 288",
};

export function dibujo(clave) {
  return `<svg class="il" viewBox="${VISTA[clave]}" aria-hidden="true" focusable="false">${DIBUJOS[clave]}</svg>`;
}
