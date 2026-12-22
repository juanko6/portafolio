/* Detector de plataformas de pago a partir del DNS público de un dominio.

   Lo usa el buscador de la portada. Todo ocurre en el navegador: se piden
   cinco registros (MX, TXT, NS, A del dominio y A de www) a un resolvedor DNS
   sobre HTTPS con CORS abierto, y se cruzan con las reglas de abajo.

   Qué se ve así y qué no:
   - Se ve el correo (MX), lo que envía correo en su nombre (SPF), las
     herramientas que verificaron el dominio (TXT), quién lleva el dominio y
     el alojamiento (NS) y dónde está la web (A y CNAME de www).
   - Hay plataformas cuya huella solo está en el NS. Netlify con su propio
     DNS, por ejemplo, sirve desde IP de Amazon que cambian por región: lo
     único fijo son sus servidores de nombres (dnsN.pNN.nsone.net). La
     cabecera `server: Netlify` lo diría también, pero el navegador no puede
     leer cabeceras de otro dominio.
   - No se ve nada de lo que la web carga por dentro (chat, analítica,
     reservas…): eso exigiría descargar el HTML, y el navegador no puede
     hacerlo de otro dominio. Por eso el resultado se presenta como «lo que se
     ve desde fuera» y la revisión completa queda para la persona.

   Solo hay reglas de plataformas cuya huella es segura. Las que solo existen
   gratis (verificación de Google o Facebook) se dejan fuera: el buscador
   habla de la factura. Las que tienen plan gratis y de pago (Netlify,
   Vercel…) llevan `{ libre: true }` y el resultado lo dice, para no dar por
   factura lo que puede no serlo. Cloudflare también lo es, pero está en
   tantísimos dominios sin pagar nada que solo metería ruido. */

/* Orden en que se agrupan en el resultado. */
export const TIPOS = [
  "correo",
  "envios",
  "crm",
  "soporte",
  "herramientas",
  "web",
  "alojamiento",
];

/* [nombre, tipo, regex, opciones?]. Cada regex se prueba contra cada dato
   del registro, en minúsculas y sin comillas. */
const REGLAS = {
  mx: [
    ["Microsoft 365", "correo", /\.protection\.outlook\.com\.?$/],
    [
      "Google Workspace",
      "correo",
      /(^|\.)(aspmx\.l\.google|googlemail|smtp\.google)\.com\.?$/,
    ],
    ["Zoho Mail", "correo", /\.zoho\.(com|eu|in)\.?$/, { libre: true }],
    ["Correo de GoDaddy", "correo", /\.secureserver\.net\.?$/],
    ["Correo de OVH", "correo", /\.mail\.ovh\.net\.?$/],
    [
      "Correo de IONOS",
      "correo",
      /\.(ionos\.(es|com|de|co\.uk)|kundenserver\.de)\.?$/,
    ],
    ["Correo de Hostinger", "correo", /\.hostinger\.(com|es)\.?$/],
    ["Titan", "correo", /\.titan\.email\.?$/],
    ["Fastmail", "correo", /\.messagingengine\.com\.?$/],
    ["Mimecast", "correo", /\.mimecast\.com\.?$/],
    ["Proofpoint", "correo", /\.pphosted\.com\.?$/],
  ],
  txt: [
    [
      "Microsoft 365",
      "correo",
      /^ms=ms\d+|include:spf\.protection\.outlook\.com/,
    ],
    ["Google Workspace", "correo", /include:_spf\.google\.com/],
    [
      "Zoho Mail",
      "correo",
      /include:(zoho\.(com|eu|in)|zohomail\.(com|eu|in)|zcsend\.net)|^zoho-verification=/,
      { libre: true },
    ],
    [
      "Mailchimp",
      "envios",
      /include:(servers\.mcsv\.net|spf\.mandrillapp\.com)/,
      { libre: true },
    ],
    ["SendGrid", "envios", /include:sendgrid\.net/],
    ["Amazon SES", "envios", /include:amazonses\.com/],
    ["Mailgun", "envios", /include:mailgun\.org/],
    [
      "Brevo",
      "envios",
      /include:(spf\.sendinblue\.com|spf\.brevo\.com)|^brevo-code:/,
      { libre: true },
    ],
    ["Mailjet", "envios", /include:spf\.mailjet\.com/, { libre: true }],
    ["Klaviyo", "envios", /^klaviyo-site-verification=/, { libre: true }],
    [
      "HubSpot",
      "crm",
      /hubspotemail\.net|^hubspot-developer-verification=/,
      { libre: true },
    ],
    [
      "Salesforce",
      "crm",
      /include:_spf\.salesforce\.com|exacttarget\.com|^pardot\d*=/,
    ],
    ["Zendesk", "soporte", /include:mail\.zendesk\.com|^zendeskverification=/],
    ["Freshdesk", "soporte", /include:email\.freshdesk\.com/, { libre: true }],
    [
      "Atlassian (Jira, Confluence)",
      "herramientas",
      /^atlassian-domain-verification=/,
    ],
    ["Slack", "herramientas", /^slack-domain-verification=/],
    ["Zoom", "herramientas", /^zoom-domain-verification=|^zoom_verify_/],
    ["Webex", "herramientas", /^cisco-ci-domain-verification=/],
    ["Dropbox", "herramientas", /^dropbox-domain-verification=/],
    ["DocuSign", "herramientas", /^docusign=/],
    ["Adobe", "herramientas", /^adobe-(idp-site|sign)-verification/],
    ["Miro", "herramientas", /^miro-verification=/],
    ["Canva", "herramientas", /^canva-site-verification=/],
    ["Airtable", "herramientas", /^airtable-verification=/],
    ["Smartsheet", "herramientas", /^smartsheet-site-validation=/],
    ["TeamViewer", "herramientas", /^teamviewer-sso-verification=/],
    [
      "GoTo (LogMeIn)",
      "herramientas",
      /^logmein-(verification-code|domain-confirmation)=/,
    ],
    ["ChatGPT", "herramientas", /^openai-domain-verification=/],
  ],
  /* A y CNAME del dominio y de www, juntos. */
  web: [
    [
      "Netlify",
      "alojamiento",
      /^75\.2\.60\.5$|\.netlify\.(app|com)\.?$/,
      { libre: true },
    ],
    [
      "Vercel",
      "alojamiento",
      /^76\.76\.21\.\d+$|\.vercel-dns(-\d+)?\.com\.?$|\.vercel\.app\.?$/,
      { libre: true },
    ],
    ["Render", "alojamiento", /\.onrender\.com\.?$/, { libre: true }],
    ["Heroku", "alojamiento", /\.herokudns\.com\.?$|\.herokuapp\.com\.?$/],
    ["Fly.io", "alojamiento", /\.fly\.dev\.?$/, { libre: true }],
    ["Shopify", "web", /^23\.227\.38\.\d+$|myshopify\.com\.?$/],
    ["Wix", "web", /^185\.230\.6[23]\.\d+$|\.wixdns\.net\.?$/],
    [
      "Squarespace",
      "web",
      /^198\.(185\.159|49\.23)\.14[45]$|squarespace\.com\.?$/,
    ],
    [
      "Webflow",
      "web",
      /^(75\.2\.70\.75|99\.83\.190\.102)$|webflow\.(com|io)\.?$/,
    ],
    ["WordPress.com", "web", /^192\.0\.78\.(24|25)$|\.wordpress\.com\.?$/],
    [
      "HubSpot",
      "crm",
      /\.(hs-sites|hubspot)\.(com|net)\.?$|\.hscoretech\.net\.?$/,
      { libre: true },
    ],
    ["Framer", "web", /framer\.(app|website)\.?$/],
    ["Jimdo", "web", /\.jimdo\.com\.?$/],
    ["Web de GoDaddy", "web", /\.godaddysites\.com\.?$/],
    ["WP Engine", "web", /\.(wpengine\.com|wpenginepowered\.com)\.?$/],
    ["Kinsta", "web", /\.kinsta\.cloud\.?$/],
  ],
  /* Servidores de nombres: quién lleva el dominio y, en una pyme, casi
     siempre también el alojamiento. */
  ns: [
    [
      "Netlify",
      "alojamiento",
      /^netlify-dns$|\.netlifydns\.com\.?$/,
      { libre: true },
    ],
    ["Vercel", "alojamiento", /^ns\d\.vercel-dns\.com\.?$/, { libre: true }],
    ["GoDaddy", "alojamiento", /\.domaincontrol\.com\.?$/],
    ["OVH", "alojamiento", /\.ovh\.(net|ca)\.?$/],
    ["IONOS", "alojamiento", /\.ui-dns\.(com|de|org|biz)\.?$/],
    [
      "Hostinger",
      "alojamiento",
      /\.dns-parking\.com\.?$|\.hostinger\.(com|es)\.?$/,
    ],
    ["SiteGround", "alojamiento", /\.siteground\.net\.?$/],
    ["Wix", "web", /\.wixdns\.net\.?$/],
    ["Squarespace", "web", /\.squarespacedns\.com\.?$/],
    ["Amazon Web Services", "alojamiento", /\.awsdns-\d+\./],
    [
      "Google Cloud",
      "alojamiento",
      /^ns-cloud-[a-e]\d\.googledomains\.com\.?$/,
    ],
    ["Microsoft Azure", "alojamiento", /\.azure-dns\.(com|net|org|info)\.?$/],
    ["DigitalOcean", "alojamiento", /^ns\d\.digitalocean\.com\.?$/],
    ["Hetzner", "alojamiento", /\.(hetzner\.(com|de)|your-server\.de)\.?$/],
  ],
};

const limpia = (s) =>
  s.toLowerCase().replace(/^"|"$/g, "").replace(/"\s*"/g, "");

/* De los registros a la lista de plataformas, sin repetidas y agrupadas por
   tipo. `registros` = { mx: [], txt: [], web: [] } con los datos tal cual
   los devuelve el DNS. Función pura: es la que cubren los tests. */
export function detecta(registros) {
  const vistas = new Map();
  for (const [clave, reglas] of Object.entries(REGLAS)) {
    const datos = (registros[clave] || []).map(limpia);
    /* Netlify DNS asigna cuatro servidores de NS1 (dnsN.pNN.nsone.net) y
       ninguno más. NS1 también vende DNS directo a grandes empresas, con los
       mismos nombres pero casi siempre junto a otro proveedor (LinkedIn los
       mezcla con Azure). Así que solo cuenta como Netlify si todos son de
       NS1, y se marca con un dato propio para que la regla lo vea. */
    if (
      clave === "ns" &&
      datos.length &&
      datos.every((d) => /^dns\d\.p\d+\.nsone\.net\.?$/.test(d))
    ) {
      datos.push("netlify-dns");
    }
    for (const [nombre, tipo, regex, { libre = false } = {}] of reglas) {
      if (!vistas.has(nombre) && datos.some((d) => regex.test(d))) {
        vistas.set(nombre, libre ? { nombre, tipo, libre } : { nombre, tipo });
      }
    }
  }
  return [...vistas.values()].sort(
    (a, b) => TIPOS.indexOf(a.tipo) - TIPOS.indexOf(b.tipo)
  );
}

/* Resolvedores DNS sobre HTTPS con CORS abierto. Si el primero falla, el
   segundo. Los dos aceptan el mismo formato JSON. */
const RESOLVEDORES = [
  "https://cloudflare-dns.com/dns-query",
  "https://dns.google/resolve",
];

async function pide(nombre, tipo, signal) {
  let ultimo;
  for (const base of RESOLVEDORES) {
    try {
      const r = await fetch(
        `${base}?name=${encodeURIComponent(nombre)}&type=${tipo}`,
        { headers: { accept: "application/dns-json" }, signal }
      );
      if (!r.ok) throw new Error(`DNS ${r.status}`);
      return await r.json();
    } catch (e) {
      if (signal?.aborted) throw e;
      ultimo = e;
    }
  }
  throw ultimo;
}

const datos = (respuesta) => (respuesta.Answer || []).map((a) => a.data);

/* Consulta el dominio y devuelve { existe, plataformas }. `existe` es falso
   cuando el DNS responde que el dominio no existe (NXDOMAIN) y no tiene ni
   web ni correo. Lanza si la red falla en los dos resolvedores. */
export async function consulta(dominio, { signal } = {}) {
  const [mx, txt, ns, a, www] = await Promise.all([
    pide(dominio, "MX", signal),
    pide(dominio, "TXT", signal),
    pide(dominio, "NS", signal),
    pide(dominio, "A", signal),
    pide(`www.${dominio}`, "A", signal),
  ]);
  const existe = !(mx.Status === 3 && a.Status === 3);
  return {
    existe,
    plataformas: detecta({
      mx: datos(mx).map((d) => d.split(/\s+/).pop()),
      txt: datos(txt),
      ns: datos(ns),
      web: [...datos(a), ...datos(www)],
    }),
  };
}
