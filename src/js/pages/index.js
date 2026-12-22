/* Lobby — la portada de servicios.
   Se conservan la cabecera (Info, Work y el idioma van en su menú), el lienzo
   de puntos y el pie. Los textos viven en lobby.* de los locales; la portada
   entera se vuelve a pintar en cada cambio de idioma (evento i18n:change). */

import { mount as mountPage } from "../components/page.js";
import { mount as mountHero } from "../components/hero-canvas.js";
import { palabras, revela } from "../components/movimiento.js";
import { LINKS } from "../components/footer.js";
import { apunta, estado } from "../components/cupo.js";
import { consulta } from "../components/detector.js";
import { lista, vive } from "../components/guias.js";
import { getLang, ruta, t } from "../i18n/index.js";
import { colorMarca, logoMarca } from "../components/marcas.js";
import {
  siAirtable,
  siCalendly,
  siHubspot,
  siIntercom,
  siMailchimp,
  siMailgun,
  siSupabase,
  siTeamviewer,
  siVercel,
  siZapier,
} from "simple-icons";

const { main, refresh } = mountPage(document.querySelector("#app"), {
  page: "lobby",
});

const CORREO = LINKS.mail;
const asunto = (s) => `${CORREO}?subject=${encodeURIComponent(s)}`;

/* ── Iconos: SVG de trazo propio, mismo grosor en todos ─────────────────── */

const ICO = {
  servidor: `<svg class="sv-ico-linea" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="6.5" rx="1"/><rect x="4" y="13.5" width="16" height="6.5" rx="1"/><path d="M7.5 7.25h.01M7.5 16.75h.01M11 7.25h5M11 16.75h5"/></svg>`,
  sube: `<svg class="sv-ico-linea" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18l6-6 4 4 8-8"/><path d="M15 8h6v6"/></svg>`,
  calendario: `<svg class="sv-ico-linea" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8.5 14.5l2 2 4-4"/></svg>`,
  revision: `<svg class="sv-ico sv-ico--revision" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M12 6h24v35l-4-3-4 3-4-3-4 3-4-3-4 3z"/>
      <path d="M17 15h14M17 21h14M17 27h8"/>
      <g class="sv-ico__lupa"><circle cx="30" cy="30" r="6"/><path d="M34.5 34.5l6 6"/></g>
    </svg>`,
  auditoria: `<svg class="sv-ico sv-ico--auditoria" viewBox="0 0 48 48" aria-hidden="true">
      <defs><clipPath id="sv-escudo"><path d="M24 5l15 6v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11z"/></clipPath></defs>
      <path d="M24 5l15 6v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11z"/>
      <path class="sv-ico__check" d="M17 24l5 5 9-10"/>
      <g clip-path="url(#sv-escudo)"><path class="sv-ico__scan" d="M6 12h36"/></g>
    </svg>`,
  baja: `<svg class="sv-ico sv-ico--baja" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M5 42h38"/>
      <rect class="sv-ico__barra" x="8" y="12" width="7" height="30"/>
      <rect class="sv-ico__barra" x="19" y="20" width="7" height="22"/>
      <rect class="sv-ico__barra" x="30" y="28" width="7" height="14"/>
      <path class="sv-ico__flecha" d="M40 6v14m-4.5-4.5L40 20l4.5-4.5"/>
    </svg>`,
};

/* ── Sistema: las mismas piezas, alquiladas o en un servidor ───────────── */

/* Factura de ejemplo: una pyme de 10 personas con el plan más alto que tiene
   precio publicado en cada plataforma (los planes Enterprise son «habla con
   ventas»), pago anual donde existe y sin impuestos. Precios consultados en
   las páginas oficiales el 10 dic 2026, cada uno en la moneda en que se
   publica. El detalle de cada línea está en lobby.sistema.detalles, en el
   mismo orden. */
const PIEZAS = [
  [siVercel, "Vercel Pro", 60, "$"],
  [siSupabase, "Supabase Team", 599, "$"],
  [siMailgun, "Mailgun Scale", 90, "$"],
  [siIntercom, "Intercom Expert", 396, "$"],
  [siHubspot, "HubSpot Sales Enterprise", 450, "$"],
  [siMailchimp, "Mailchimp Premium", 325.34, "€"],
  [siCalendly, "Calendly Teams", 160, "$"],
  [siZapier, "Zapier Team", 69, "$"],
  [siAirtable, "Airtable Business", 450, "$"],
  [siTeamviewer, "TeamViewer Business", 32.9, "€"],
];

/* Importe con el formato del idioma: «60 $» en español, «$60» en inglés. */
const importe = (n, moneda) =>
  new Intl.NumberFormat(getLang() === "en" ? "en-US" : "es-ES", {
    style: "currency",
    currency: moneda === "$" ? "USD" : "EUR",
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
    useGrouping: "always",
  }).format(n);

const sumar = (moneda) =>
  PIEZAS.filter((p) => p[3] === moneda).reduce((a, p) => a + p[2], 0);
const total = () =>
  `${importe(sumar("$"), "$")} + ${importe(Math.round(sumar("€") * 100) / 100, "€")}`;

const R = 40; /* radio de la órbita, en % del ancho del diagrama */
const nodos = PIEZAS.map(([icono], i) => {
  const a = (i / PIEZAS.length) * Math.PI * 2 - Math.PI / 2;
  return { icono, i, x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) };
});

/* Nodo del diagrama: el logo en un círculo oscuro y el nombre, que asoma al
   pasar el ratón. El diagrama es decorativo: la factura de al lado lista las
   mismas piezas para quien no lo ve. */
const nodo = (p) => `
  <span class="sv-diagrama__nodo" style="--x:${p.x.toFixed(2)}%;--y:${p.y.toFixed(2)}%;--i:${p.i}">
    ${logoMarca(p.icono, "sv-diagrama__logo", colorMarca(p.icono.hex, "2c1c12", "var(--color-text)"))}
    <span class="sv-diagrama__nombre">${p.icono.title}</span>
  </span>`;

/* Monedas que salen de tu web hacia cada plataforma, dos por línea. */
const monedas = (p) =>
  [0, 1]
    .map(
      (k) =>
        `<span class="sv-diagrama__moneda" style="--x:${p.x.toFixed(2)}%;--y:${p.y.toFixed(2)}%;--r:${(p.i * 0.23 + k * 1.1).toFixed(2)}s">${(p.i + k) % 2 ? "$" : "€"}</span>`
    )
    .join("");

/* La última línea (TeamViewer) lleva su precio anual en el detalle. */
const lineaFactura = ([, plan, n, moneda], i) => {
  const detalle = t("lobby.sistema.detalles")[i].replace(
    "{importe}",
    importe(394.8, "€")
  );
  return `<li><span>${plan}<small>${detalle}</small></span><span>${importe(n, moneda)}</span></li>`;
};

const caso = (c) => `
      <li class="sv-caso">
        <p class="sv-caso__quien">${c.quien} <small>${c.sub}</small></p>
        <p class="sv-caso__cambio">
          <span class="sv-caso__antes">${c.antes.map((a) => `<s>${a}</s>`).join(" ")}</span>
          <span class="sv-caso__flecha" aria-hidden="true"></span>
          <span class="sv-caso__ahora">${c.ahora}</span>
        </p>
        <p class="sv-caso__dato">${c.dato}</p>
      </li>`;

/* Planes, en el orden de lobby.planes.items: la revisión gratis, la
   auditoría con precio cerrado y el cambio, que se mide en lo que baja la
   factura. `nota` es opcional y va bajo la cifra. */
const ICONOS_PLAN = ["revision", "auditoria", "baja"];
const plan = (p, i) => `
      <li class="sv-plan">
        <div class="sv-plan__icono">${ICO[ICONOS_PLAN[i]]}</div>
        <div class="sv-plan__cuerpo">
          <h3 class="sv-plan__titulo">${p.titulo}</h3>
          <p class="sv-plan__desc">${p.desc}</p>
          <ul class="sv-plan__puntos">
            ${p.puntos.map((x) => `<li>${x}</li>`).join("")}
          </ul>
        </div>
        <div class="sv-plan__precio">
          <span class="sv-plan__nombre">${p.nombre}</span>
          <span class="sv-plan__cifra">${p.cifra}</span>
          ${p.nota ? `<span class="sv-plan__nota">${p.nota}</span>` : ""}
        </div>
      </li>`;

const pregunta = (f) => `
      <details name="sv-faq">
        <summary>${f.p}</summary>
        <p>${f.r}</p>
      </details>`;

/* Líneas de neón del glitch: [altura %, ancho %, desde la izquierda,
   naranja, retraso en s, grosor px]. */
const NEON = [
  [9, 34, true, true, 0, 2],
  [17, 22, false, false, 0.15, 2],
  [26, 46, false, true, 0.35, 3],
  [34, 18, true, false, 0.05, 2],
  [43, 38, true, true, 0.5, 3],
  [51, 26, false, false, 0.25, 2],
  [60, 30, false, true, 0.1, 2],
  [67, 44, true, false, 0.45, 3],
  [76, 20, true, true, 0.3, 2],
  [84, 36, false, false, 0.6, 2],
  [92, 24, true, true, 0.2, 2],
];
const neon = ([t, w, izq, naranja, r, h]) =>
  `<b class="sv-glitch__neon" style="--t:${t}%;--w:${w}%;--h:${h}px;--r:${r}s;--c:var(${naranja ? "--color-glow" : "--sv-cian"});--desde:${izq ? -w : 100}%;--hasta:${izq ? 100 : -w}%"></b>`;

/* ── Marcado ───────────────────────────────────────────────────────────── */

const sv = document.createElement("div");
sv.className = "sv";
/* Glitch hacia los planes: "bucle" lo repite solo cada pocos segundos;
   "scroll" lo ata al desplazamiento, como estaba antes. */
sv.dataset.glitch = "bucle";
main.appendChild(sv);

const fuente = `<a href="https://retool.com/blog/ai-build-vs-buy-report-2026" target="_blank" rel="noopener">Retool, 2026 Build vs. Buy Report</a>`;

const marcado = () => `
<section class="sv-hero" id="revision" aria-labelledby="sv-titulo">
  <div class="sv-hero__fondo" data-fondo></div>
  <div class="sv-hero__centro">
    <h1 class="sv-titulo" id="sv-titulo">
      <span class="sv-sr">${t("lobby.titulo").join(" ")}</span>
      ${t("lobby.titulo")
        .map(
          (l) =>
            `<span class="sv-titulo__linea" aria-hidden="true" data-palabras>${l}</span>`
        )
        .join("")}
    </h1>
    <div class="sv-hero__sube">
      <p class="sv-hero__frase">${t("lobby.frase")
        .map((f) => `<span>${f}</span>`)
        .join(" ")}</p>
      <form class="sv-medir" data-medir novalidate aria-label="${t("lobby.medir.aria")}">
        <label class="sv-sr" for="sv-dominio">${t("lobby.medir.label")}</label>
        <input class="sv-medir__campo" id="sv-dominio" name="dominio" type="text"
          inputmode="url" autocomplete="url" spellcheck="false" autocapitalize="off"
          placeholder="${t("lobby.medir.placeholder")}" required aria-describedby="sv-dominio-nota sv-dominio-error" />
        <button class="sv-medir__boton" type="submit" data-letras>${t("lobby.medir.boton")}</button>
      </form>
      <div class="sv-resultado" id="sv-resultado" aria-live="polite"></div>
      <p class="sv-medir__nota" id="sv-dominio-nota">${t("lobby.medir.nota")}</p>
      <p class="sv-hero__garantia">${t("lobby.garantia")}</p>
      <p class="sv-medir__error" id="sv-dominio-error" aria-live="polite"></p>
    </div>
  </div>
</section>

<section class="sv-sistema" data-estado="sin" aria-labelledby="sv-sistema-titulo">
  <div class="sv-ancho">
    <h2 class="sv-h2" id="sv-sistema-titulo">${t("lobby.sistema.titulo")}</h2>
    <div class="sv-interruptor" role="group" aria-label="${t("lobby.sistema.aria")}">
      <button type="button" aria-pressed="true" data-estado-btn="sin">${t("lobby.sistema.sin")}</button>
      <button type="button" aria-pressed="false" data-estado-btn="con">${t("lobby.sistema.con")}</button>
    </div>
    <div class="sv-sistema__texto" aria-live="polite">
      <p class="sv-solo-sin">${t("lobby.sistema.textoSin")}</p>
      <p class="sv-solo-con">${t("lobby.sistema.textoCon")}</p>
    </div>
    <div class="sv-sistema__cuerpo">
      <div class="sv-diagrama" aria-hidden="true">
        <svg class="sv-diagrama__lineas" viewBox="0 0 100 100" preserveAspectRatio="none">
          ${nodos.map((p) => `<line x1="50" y1="50" x2="${p.x.toFixed(2)}" y2="${p.y.toFixed(2)}" style="--i:${p.i}"/>`).join("")}
        </svg>
        ${nodos.map(monedas).join("")}
        ${nodos.map(nodo).join("")}
        <div class="sv-diagrama__centro">
          <span class="sv-solo-sin">${t("lobby.sistema.tuWeb")}</span>
          <span class="sv-solo-con">${t("lobby.sistema.tuServidor")}
            <small>${t("lobby.sistema.piezas")}</small>
          </span>
        </div>
      </div>
      <figure class="sv-factura">
        <figcaption class="sv-factura__cabeza">
          <span>${t("lobby.sistema.factura")}</span>
          <button class="sv-pausa" type="button" data-pausa-factura>${t("lobby.pausar")}</button>
        </figcaption>
        <div class="sv-factura__cuerpo sv-solo-sin">
          <div class="sv-factura__pista">
            <ul>${PIEZAS.map(lineaFactura).join("")}</ul>
            <ul aria-hidden="true">${PIEZAS.map(lineaFactura).join("")}</ul>
          </div>
        </div>
        <div class="sv-factura__cuerpo sv-solo-con">
          <ul><li><span>${t("lobby.sistema.lineaServidor")}</span><span>${t("lobby.sistema.cuotaFija")}</span></li></ul>
        </div>
        <p class="sv-factura__total">
          <span>${t("lobby.sistema.total")}</span>
          <span class="sv-solo-sin">${total()}</span>
          <span class="sv-solo-con">${t("lobby.sistema.mismo")}</span>
        </p>
        <p class="sv-factura__nota sv-solo-sin">${t("lobby.sistema.nota")}</p>
      </figure>
    </div>
  </div>
</section>

<section class="sv-casos" aria-labelledby="sv-casos-titulo">
  <div class="sv-ancho">
    <h2 class="sv-h2" id="sv-casos-titulo">${t("lobby.casos.titulo")}</h2>
    <ul class="sv-casos__lista">${t("lobby.casos.items").map(caso).join("")}
    </ul>
  </div>
</section>

<div class="sv-glitch">
  <div class="sv-glitch__franjas" aria-hidden="true">
    ${Array.from({ length: 14 }, (_, i) => `<i style="--i:${i};--d:${i % 3 === 0 ? -1 : 1};--o:${(i * 37) % 11}"></i>`).join("")}
    ${NEON.map(neon).join("")}
  </div>
  <button class="sv-pausa sv-glitch__pausa" type="button" data-pausa-glitch>${t("lobby.pausar")}</button>
</div>

<section class="sv-planes" aria-labelledby="sv-planes-titulo">
  <div class="sv-ancho">
    <h2 class="sv-h2 sv-planes__titulo" id="sv-planes-titulo" data-texto="${t("lobby.planes.titulo")}">${t("lobby.planes.titulo")}</h2>
    <p class="sv-planes__sub">${t("lobby.planes.sub")}</p>
    <ol class="sv-planes__lista">${t("lobby.planes.items").map(plan).join("")}
    </ol>
  </div>
</section>

<section class="sv-dato" aria-labelledby="sv-dato-texto">
  <div class="sv-ancho">
    <p class="sv-dato__texto" id="sv-dato-texto" data-revela>${t("lobby.dato.texto", { servidor: ICO.servidor, sube: ICO.sube, calendario: ICO.calendario })}</p>
    <a class="sv-boton" href="${asunto(t("lobby.dato.asunto"))}">${t("lobby.dato.boton")}</a>
    <p class="sv-dato__fuente">${t("lobby.dato.fuente", { enlace: fuente })}</p>
  </div>
</section>

<section class="sv-guias" aria-labelledby="sv-guias-titulo">
  <div class="sv-ancho">
    <h2 class="sv-h2" id="sv-guias-titulo">${t("guias.portada")}</h2>
    ${lista(3, 3)}
    <a class="guias__todas" href="${ruta("guias")}">${t("guias.todas")} <span aria-hidden="true">→</span></a>
  </div>
</section>

<section class="sv-faq" aria-labelledby="sv-faq-titulo">
  <div class="sv-ancho sv-faq__rejilla">
    <div class="sv-faq__yo">
      <h2 class="sv-h2" id="sv-faq-titulo">${t("lobby.faq.titulo")}</h2>
      <div class="sv-faq__firma">
        <p>${t("lobby.faq.firma")}</p>
      </div>
      <p class="sv-faq__enlaces">
        <a href="${LINKS.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="${LINKS.github}" target="_blank" rel="noopener">GitHub</a>
        <a href="${ruta("resume")}" data-ruta="resume">${t("footer.links.resume")}</a>
      </p>
    </div>
    <div class="sv-faq__lista">${t("lobby.faq.items").map(pregunta).join("")}
    </div>
  </div>
</section>
`;

/* ── Buscador de dominio ─────────────────────────────────────────────────
   De momento no analiza nada: abre un correo con el dominio y la revisión se
   hace a mano. Cuando exista el servicio que lee la web, este envío pasará a
   llamarlo y a pintar el resultado aquí mismo. */

function dominio(valor) {
  const limpio = valor
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, "")
    .replace(/^www\./, "")
    .split(/[/?#]/)[0];
  return /^([a-z0-9-]+\.)+[a-z]{2,}$/.test(limpio) ? limpio : null;
}

/* Cuándo vuelve a quedar una búsqueda libre: hoy o mañana a tal hora (la
   ventana es de 24 horas, así que no hay más casos). */
function cuando(ms) {
  const fecha = new Date(ms);
  const hora = new Intl.DateTimeFormat(getLang() === "en" ? "en-US" : "es-ES", {
    hour: "numeric",
    minute: "2-digit",
  }).format(fecha);
  const hoy = fecha.toDateString() === new Date().toDateString();
  return t(hoy ? "lobby.medir.cuandoHoy" : "lobby.medir.cuandoManana", {
    hora,
  });
}

/* Línea del cupo al pie del resultado, tras apuntar la búsqueda. */
function lineaCupo() {
  const { quedan, libreEn } = estado();
  const texto = quedan
    ? t(quedan === 1 ? "lobby.medir.quedan1" : "lobby.medir.quedanN", {
        n: quedan,
      })
    : t("lobby.medir.agotadas", { cuando: cuando(libreEn) });
  return `<p class="sv-resultado__cupo">${texto}</p>`;
}

/* Botón para pedir la revisión, con la lista detectada ya en el correo, y la
   dirección a la vista para quien no tenga app de correo. */
function pedir(d, lista = []) {
  const correo = CORREO.replace(/^mailto:/, "");
  const cuerpo = lista.length
    ? t("lobby.medir.cuerpoLista", {
        dominio: d,
        plataformas: lista.map((p) => p.nombre).join(", "),
      })
    : t("lobby.medir.cuerpo", { dominio: d });
  return `
    <div class="sv-resultado__pedir">
      <a class="sv-resultado__boton" href="${asunto(t("lobby.medir.asunto", { dominio: d }))}&body=${encodeURIComponent(cuerpo)}">${t("lobby.medir.pedir")}</a>
      <span class="sv-resultado__correo">${t("lobby.medir.oEscribe", {
        correo: `<a href="${CORREO}">${correo}</a>`,
      })}</span>
    </div>`;
}

/* Lo que se pinta bajo el buscador. `r` es la respuesta de `consulta()`, o
   null si la búsqueda falló. El dominio viene ya validado por `dominio()`,
   y de `r` solo se pintan nombres de la lista fija de detector.js: nada de
   lo que devuelve el DNS llega a la página. */
function resultado(d, r) {
  const lista = r?.plataformas || [];
  if (!r)
    return `<p class="sv-resultado__titulo">${t("lobby.medir.fallo")}</p>${pedir(d)}`;
  if (!r.existe)
    return `<p class="sv-resultado__titulo">${t("lobby.medir.noExiste", { dominio: d })}</p>${lineaCupo()}`;
  if (!lista.length)
    return `<p class="sv-resultado__titulo">${t("lobby.medir.ninguna", { dominio: d })}</p>${pedir(d)}${lineaCupo()}`;

  return `
    <p class="sv-resultado__titulo">${t(
      lista.length === 1
        ? "lobby.medir.encontrado1"
        : "lobby.medir.encontradoN",
      { dominio: d, n: lista.length }
    )}</p>
    <ul class="sv-resultado__lista">${lista
      .map(
        (p, i) => `
      <li style="--i:${i}"><span class="sv-resultado__nombre">${p.nombre}</span><span class="sv-resultado__tipo">${t(`lobby.medir.tipos.${p.tipo}`)}${p.libre ? `<span class="sv-resultado__libre">${t("lobby.medir.libre")}</span>` : ""}</span></li>`
      )
      .join("")}
    </ul>
    <p class="sv-resultado__aviso">${t("lobby.medir.aviso")}</p>${pedir(d, lista)}${lineaCupo()}`;
}

let busqueda = null;

/* La señal de la búsqueda más un límite de tiempo. `AbortSignal.any` es de
   2024; donde no está, se queda solo la cancelación y el límite lo pone el
   propio navegador. */
const conLimite = (signal, ms) =>
  AbortSignal.any && AbortSignal.timeout
    ? AbortSignal.any([signal, AbortSignal.timeout(ms)])
    : signal;

function montaBuscador() {
  const form = sv.querySelector("[data-medir]");
  const campo = form.querySelector("input");
  const boton = form.querySelector("button");
  const error = sv.querySelector("#sv-dominio-error");
  const caja = sv.querySelector("#sv-resultado");

  campo.addEventListener("input", () => {
    campo.setCustomValidity("");
    error.textContent = "";
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = dominio(campo.value);
    if (!d) {
      const msg = campo.value.trim()
        ? t("lobby.medir.errorFormato")
        : t("lobby.medir.errorVacio");
      campo.setCustomValidity(msg);
      error.textContent = msg;
      busqueda?.abort();
      caja.innerHTML = "";
      campo.focus();
      return;
    }

    /* Cupo agotado: no se busca, se dice hasta cuándo y se ofrece la
       revisión. Un dominio ya buscado hoy sí se puede repetir. */
    const cupo = estado();
    if (!cupo.puede(d)) {
      busqueda?.abort();
      caja.innerHTML = `<p class="sv-resultado__titulo">${t("lobby.medir.limite", { dominio: d, cuando: cuando(cupo.libreEn) })}</p>${pedir(d)}`;
      return;
    }

    /* Una búsqueda nueva cancela la anterior, si aún no había respondido. */
    busqueda?.abort();
    const esta = (busqueda = new AbortController());
    form.setAttribute("aria-busy", "true");
    boton.disabled = true;
    caja.innerHTML = `<p class="sv-resultado__buscando">${t("lobby.medir.buscando", { dominio: d })}</p>`;

    let r = null;
    try {
      r = await consulta(d, { signal: conLimite(esta.signal, 8000) });
    } catch {
      if (esta.signal.aborted) return;
    }
    if (esta !== busqueda) return;
    /* Solo gasta cupo la búsqueda que llegó a responder. */
    if (r) apunta(d);
    form.removeAttribute("aria-busy");
    boton.disabled = false;
    caja.innerHTML = resultado(d, r);
  });
}

/* Botón de pausa: alterna una clase en `objetivo` y su propio texto. Con
   movimiento reducido no hay nada que pausar y se quita. */
function montaPausa(boton, objetivo, clase, activo = true) {
  if (
    !activo ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    boton.remove();
    return;
  }
  boton.addEventListener("click", () => {
    const parado = objetivo.classList.toggle(clase);
    boton.textContent = parado ? t("lobby.seguir") : t("lobby.pausar");
  });
}

let hero = { stop() {} };
let io = null;
let sueltaGuias = () => {};

function pinta() {
  busqueda?.abort();
  hero.stop();
  io?.disconnect();
  sueltaGuias();
  sv.classList.remove("is-glitch-quieto");
  sv.innerHTML = marcado();

  /* Hero: lienzo de puntos del portafolio detrás del titular. */
  hero = mountHero(sv.querySelector("[data-fondo]"), {});

  /* Palabras del titular, una a una; el párrafo del dato se enciende con el
     scroll. */
  palabras(sv.querySelectorAll("[data-palabras]"), sv);
  revela(sv.querySelector("[data-revela]"));

  /* Letras del botón: saltan una tras otra al pasar el ratón. */
  sv.querySelectorAll("[data-letras]").forEach((b) => {
    const texto = b.textContent;
    b.setAttribute("aria-label", texto);
    b.innerHTML = [...texto]
      .map(
        (c, i) =>
          `<span aria-hidden="true" style="--i:${i}">${c === " " ? "&nbsp;" : c}</span>`
      )
      .join("");
  });

  montaBuscador();
  sueltaGuias = vive(sv);

  /* Interruptor sin / con diseño de sistema. */
  const sistema = sv.querySelector(".sv-sistema");
  sistema.querySelectorAll("[data-estado-btn]").forEach((b) =>
    b.addEventListener("click", () => {
      sistema.dataset.estado = b.dataset.estadoBtn;
      sistema
        .querySelectorAll("[data-estado-btn]")
        .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    })
  );

  montaPausa(
    sistema.querySelector("[data-pausa-factura]"),
    sistema.querySelector(".sv-factura"),
    "is-pausada"
  );
  montaPausa(
    sv.querySelector("[data-pausa-glitch]"),
    sv,
    "is-glitch-quieto",
    sv.dataset.glitch === "bucle"
  );

  /* Iconos de los planes: se mueven un rato al entrar en pantalla. */
  io = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.5 }
  );
  sv.querySelectorAll(".sv-plan").forEach((p) => io.observe(p));
}

pinta();
document.addEventListener("i18n:change", pinta);

/* Las guías mandan aquí el dominio que se escribe al final (#dominio=…): se
   busca solo una vez y se quita de la barra. */
const pedido = new URLSearchParams(location.hash.slice(1)).get("dominio");
if (pedido) {
  history.replaceState(history.state, "", location.pathname + location.search);
  const form = sv.querySelector("[data-medir]");
  form.querySelector("input").value = pedido;
  form.requestSubmit();
}

refresh();
