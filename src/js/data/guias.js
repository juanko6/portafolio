/* Guías — los textos de cada artículo, en los dos idiomas.
   La clave es la de RUTAS (src/js/i18n/index.js) y la de meta.* y guias.items
   de los locales. Los artículos van aquí y no en los locales para que el resto
   de páginas no cargue con ellos.

   Cada parte es { h, b }: un título y sus bloques, que pueden ser un párrafo
   (texto), una lista { ul }, una tabla { cab, filas } o una figura { fig } (las
   pinta src/js/pages/guia.js). En los textos valen
   dos marcas: **negrita** y [enlace](url), donde la url puede ser la clave de
   una página del sitio (guiaOracleAws) para que apunte a su idioma.

   Precios y límites de terceros: solo si se han comprobado en la web oficial,
   con la fecha en `comprobado` y el enlace en `fuentes`. */

const ORACLE_FREE =
  "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm";
const ORACLE_TIER =
  "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm";
const AWS_PLANES =
  "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html";
const AWS_PRECIOS = "https://aws.amazon.com/ec2/pricing/on-demand/";
const AZURE_CUENTA =
  "https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account";
const AZURE_DATOS =
  "https://azure.microsoft.com/en-us/pricing/details/bandwidth/";
const FREEDNS = "https://freedns.afraid.org/faq/";
const INFOQ = "https://infoq.com/news/2026/07/oracle-cloud-free-tier-limits/";
const ZAPIER = "https://zapier.com/pricing";
const INTERCOM = "https://www.intercom.com/pricing";
const TEAMVIEWER = "https://www.teamviewer.com/es/pricing/overview/";
const N8N = "https://docs.n8n.io/hosting/community-edition-features/";
const N8N_LICENCIA = "https://github.com/n8n-io/n8n/blob/master/LICENSE.md";
const CHATWOOT = "https://www.chatwoot.com/pricing";
const CHATWOOT_PROPIO = "https://www.chatwoot.com/pricing/self-hosted-plans";
const CHATWOOT_REQ =
  "https://developers.chatwoot.com/self-hosted/deployment/requirements";
const RUSTDESK = "https://rustdesk.com/pricing";
const SUPABASE = "https://supabase.com/pricing";
const VERCEL = "https://vercel.com/pricing";
const VERCEL_TERMINOS = "https://vercel.com/legal/terms";
const RESEND = "https://resend.com/pricing";
const HETZNER = "https://www.hetzner.com/cloud/cost-optimized/";
const OVH = "https://www.ovhcloud.com/es-es/vps/";
const ROVIDEV = "https://rovidev.com/blog/n8n-precios-cloud-vs-self-host.html";
const ALLADO = "https://www.allado.es/vps-gestionado/";
const SERVIDOR_ADMIN = "https://www.servidordedicadoadministrado.com/";
const AISECURITY = "https://aisecurity.es/soporte-tecnico";

export const GUIAS = {
  guiaOracleAws: {
    comprobado: "2026-12-22",
    es: {
      titulo: "Oracle o AWS: ¿qué capa gratuita dura de verdad?",
      corta:
        "Oracle. Su capa gratuita no caduca e incluye servidores que puedes dejar encendidos todo el mes. La de AWS, para cuentas nuevas, es una prueba: hasta 200 $ de crédito y seis meses como máximo. Uso Oracle Cloud desde 2020 y no he pagado nada. La web que estás leyendo sale de ahí.",
      partes: [
        {
          h: "Qué te da cada una",
          b: [
            {
              cab: ["", "Oracle Cloud", "AWS (cuenta nueva)"],
              filas: [
                [
                  "Duración",
                  "Sin caducidad",
                  "6 meses, o hasta gastar el crédito",
                ],
                [
                  "Crédito de bienvenida",
                  "300 $ durante 30 días",
                  "100 $ al entrar y hasta 100 $ más por completar tareas",
                ],
                [
                  "Servidor",
                  "2 máquinas AMD de 1 GB, más 2 núcleos ARM con 12 GB",
                  "Se paga con el crédito",
                ],
                ["Disco", "200 GB", "Se paga con el crédito"],
                ["Datos de salida al mes", "10 TB", "100 GB"],
                [
                  "Al terminar",
                  "Lo gratuito sigue encendido",
                  "La cuenta gratuita se cierra si no pasas a la de pago",
                ],
              ],
            },
            {
              fig: "duracion",
              filas: [
                ["Oracle", "Sin caducidad", 99],
                ["AWS", "6 meses", 6],
              ],
              eje: ["Alta", "6 meses", "12 meses"],
              pie: "Cuánto dura un servidor gratis desde que abres la cuenta. En AWS, seis meses como máximo: menos si gastas antes el crédito.",
            },
            "AWS también tiene servicios gratis sin fecha de fin, como Lambda o DynamoDB, dentro de unos límites mensuales. Sirven para piezas sueltas. Un servidor donde instalar tus herramientas no está entre ellos.",
          ],
        },
        {
          h: "Qué he montado yo sin pagar",
          b: [
            "Desde 2020, con las máquinas gratuitas de Oracle, las AMD pequeñas y las ARM:",
            {
              ul: [
                "Más de 30 páginas de aterrizaje de clientes.",
                "Alojamiento para webs en WordPress.",
                "Bases de datos.",
                "MenuUnfolded, mi propio producto, en producción desde octubre de 2024.",
                "juanko.com, la web que estás leyendo, en una máquina con 1 GB de memoria.",
              ],
            },
            {
              fig: "captura",
              img: "/img/work/menuunfolded/01.jpg",
              alt: "Cuatro pantallas de MenuUnfolded en el móvil: portada, menú digital, ventajas y acceso.",
              pie: "MenuUnfolded, en producción en las máquinas gratuitas de Oracle.",
            },
            "Factura de Oracle por todo eso: 0 €. Lo que sí cuesta es el trabajo de montarlo y mantenerlo.",
            "El dominio va aparte: lo compro fuera y se renueva cada año. Si quieres que todo salga gratis, FreeDNS te deja usar un subdominio de los que comparten sus usuarios. Para pruebas va bien. Para un negocio, compra el tuyo: el dominio compartido es de otra persona y puede dejar de funcionar.",
          ],
        },
        {
          h: "La letra pequeña de Oracle",
          b: [
            {
              ul: [
                "**Puede cambiar.** A mediados de 2026 Oracle redujo a la mitad la parte ARM: de 4 núcleos y 24 GB a 2 núcleos y 12 GB. «Sin caducidad» no quiere decir «siempre igual».",
                "**Una máquina parada se puede perder.** Oracle puede retirar las gratuitas que pasen siete días casi sin uso.",
                "**A veces no hay sitio.** Al crear la máquina puede salir un aviso de falta de capacidad. Toca esperar o probar en otra zona.",
                "**La región se elige una vez.** Los servidores gratuitos solo se crean en la región principal de tu cuenta. Piénsala antes de registrarte.",
                "**Piden tarjeta.** No cobran mientras no pases a una cuenta de pago.",
              ],
            },
            "Oracle también regala 20 GB para guardar copias y archivos (10 GB en el almacenamiento normal si tu cuenta es de pago), y es cómodo tener una ahí. Pero no la única: si pierdes la cuenta, la pierdes con ella. Por eso guardo copias fuera de Oracle, en mi equipo o en Google Drive. Si mañana cambian las condiciones, puedo montarlo todo en otro servidor.",
          ],
        },
        {
          h: "Cuándo elegiría AWS",
          b: [
            "Si tu equipo ya trabaja con AWS, si un cliente te lo exige o si necesitas un servicio que solo tienen ellos. Si buscas un servidor pequeño que no te cueste nada cada mes, Oracle.",
            "¿Dudas también con Azure? Las comparo en [AWS, Azure u Oracle: ¿qué nube le conviene a una empresa pequeña?](guiaNubes)",
          ],
        },
      ],
      fuentes: [
        ["Oracle: recursos Always Free", ORACLE_FREE],
        ["Oracle: Free Tier y prueba de 30 días", ORACLE_TIER],
        ["AWS: planes gratuito y de pago", AWS_PLANES],
        ["AWS: precios de EC2 y datos de salida", AWS_PRECIOS],
        ["FreeDNS: preguntas frecuentes", FREEDNS],
        ["InfoQ: el recorte de Oracle en 2026", INFOQ],
      ],
    },
    en: {
      titulo: "Oracle or AWS: which free tier really lasts?",
      corta:
        "Oracle. Its free tier doesn't expire and includes servers you can leave running all month. The AWS one, for new accounts, is a trial: up to $200 in credit and six months at most. I've used Oracle Cloud since 2020 and haven't paid anything. The website you're reading runs there.",
      partes: [
        {
          h: "What each one gives you",
          b: [
            {
              cab: ["", "Oracle Cloud", "AWS (new account)"],
              filas: [
                [
                  "Duration",
                  "No expiry",
                  "6 months, or until the credit runs out",
                ],
                [
                  "Welcome credit",
                  "$300 for 30 days",
                  "$100 on sign-up and up to $100 more for completing tasks",
                ],
                [
                  "Server",
                  "2 AMD machines with 1 GB, plus 2 ARM cores with 12 GB",
                  "Paid for with the credit",
                ],
                ["Disk", "200 GB", "Paid for with the credit"],
                ["Outbound data per month", "10 TB", "100 GB"],
                [
                  "When it ends",
                  "The free part keeps running",
                  "The free account closes unless you move to the paid plan",
                ],
              ],
            },
            {
              fig: "duracion",
              filas: [
                ["Oracle", "No expiry", 99],
                ["AWS", "6 months", 6],
              ],
              eje: ["Sign-up", "6 months", "12 months"],
              pie: "How long a free server lasts from the day you open the account. On AWS, six months at most: less if you use up the credit sooner.",
            },
            "AWS also has free services with no end date, such as Lambda or DynamoDB, within monthly limits. They work for individual pieces. A server to install your tools on isn't one of them.",
          ],
        },
        {
          h: "What I've run without paying",
          b: [
            "Since 2020, on Oracle's free machines, both the small AMD ones and the ARM ones:",
            {
              ul: [
                "More than 30 client landing pages.",
                "Hosting for WordPress sites.",
                "Databases.",
                "MenuUnfolded, my own product, in production since October 2024.",
                "juanko.com, the website you're reading, on a machine with 1 GB of memory.",
              ],
            },
            {
              fig: "captura",
              img: "/img/work/menuunfolded/01.jpg",
              alt: "Four MenuUnfolded mobile screens: cover, digital menu, benefits and log-in.",
              pie: "MenuUnfolded, in production on Oracle's free machines.",
            },
            "Oracle's bill for all of that: €0. What does cost something is the work of setting it up and maintaining it.",
            "The domain is separate: I buy it elsewhere and it renews every year. If you want everything to be free, FreeDNS lets you use a subdomain of the ones its users share. That's fine for testing. For a business, buy your own: the shared domain belongs to someone else and can stop working.",
          ],
        },
        {
          h: "Oracle's fine print",
          b: [
            {
              ul: [
                "**It can change.** In mid-2026 Oracle halved the ARM part: from 4 cores and 24 GB to 2 cores and 12 GB. “No expiry” doesn't mean “always the same”.",
                "**You can lose an idle machine.** Oracle can reclaim free ones that go seven days with almost no use.",
                "**Sometimes there's no room.** When you create the machine you may get an out-of-capacity warning. You have to wait or try another zone.",
                "**You choose the region once.** Free servers can only be created in your account's home region. Think about it before signing up.",
                "**They ask for a card.** They don't charge it unless you move to a paid account.",
              ],
            },
            "Oracle also gives you 20 GB for backups and files (10 GB in standard storage if your account is a paid one), and it's handy to keep a copy there. Just not the only one: if you lose the account, you lose the copy with it. That's why I keep backups outside Oracle, on my own computer or in Google Drive. If the terms change tomorrow, I can set everything up on another server.",
          ],
        },
        {
          h: "When I'd choose AWS",
          b: [
            "If your team already works with AWS, if a client requires it or if you need a service only they have. If you want a small server that costs you nothing each month, Oracle.",
            "Considering Azure too? I compare them in [AWS, Azure or Oracle: which cloud suits a small business?](guiaNubes)",
          ],
        },
      ],
      fuentes: [
        ["Oracle: Always Free resources", ORACLE_FREE],
        ["Oracle: Free Tier and 30-day trial", ORACLE_TIER],
        ["AWS: free and paid plans", AWS_PLANES],
        ["AWS: EC2 pricing and outbound data", AWS_PRECIOS],
        ["FreeDNS: FAQ", FREEDNS],
        ["InfoQ: Oracle's 2026 cut", INFOQ],
      ],
    },
  },

  guiaNubes: {
    comprobado: "2026-12-22",
    es: {
      titulo:
        "AWS, Azure u Oracle: ¿qué nube le conviene a una empresa pequeña?",
      corta:
        "Para alojar tus propias herramientas gastando lo mínimo, Oracle. Si tu empresa ya vive en Microsoft 365, mira primero Azure. Si necesitas el catálogo más amplio o tu equipo ya lo conoce, AWS. Yo uso Oracle desde 2020.",
      partes: [
        {
          h: "Las tres, en lo que te afecta",
          b: [
            {
              cab: ["", "AWS", "Azure", "Oracle"],
              filas: [
                ["Crédito inicial", "Hasta 200 $", "200 $", "300 $"],
                [
                  "Para gastarlo",
                  "6 meses en el plan gratuito",
                  "30 días",
                  "30 días",
                ],
                [
                  "Servidor gratis",
                  "Solo con el crédito",
                  "750 horas al mes durante 12 meses",
                  "Sin caducidad",
                ],
                ["Datos de salida gratis al mes", "100 GB", "100 GB", "10 TB"],
                [
                  "Al acabar lo gratuito",
                  "Se cierra la cuenta si no pasas a la de pago",
                  "Pasas a pago por uso o se desactiva",
                  "Lo gratuito sigue",
                ],
              ],
            },
            {
              fig: "puntos",
              filas: [
                ["AWS", "100 GB", 1],
                ["Azure", "100 GB", 1],
                ["Oracle", "10 TB", 100],
              ],
              pie: "Datos de salida gratis cada mes. Cada punto son 100 GB.",
            },
          ],
        },
        {
          h: "AWS: la que tiene de todo",
          b: [
            "Encontrarás un servicio para casi cualquier cosa y muchos técnicos que la conocen. A cambio, la factura tiene muchas líneas y cuesta preverla. Para una web y cuatro herramientas suele ser más de lo que necesitas.",
          ],
        },
        {
          h: "Azure: si ya estás en Microsoft",
          b: [
            "Tiene sentido cuando los usuarios, los permisos y el correo ya están en Microsoft. El servidor gratis dura 12 meses. Después sigue encendido y se cobra, así que apunta la fecha.",
          ],
        },
        {
          h: "Oracle: la que uso yo",
          b: [
            "Es la única de las tres con un servidor gratis que no caduca. También regala cien veces más datos de salida que las otras dos. Su catálogo es menor, hay menos gente que la conozca y las condiciones pueden cambiar: en 2026 recortó a la mitad la parte ARM gratuita.",
            "Lo cuento con detalle en [Oracle o AWS: ¿qué capa gratuita dura de verdad?](guiaOracleAws)",
          ],
        },
        {
          h: "Lo que importa más que la marca",
          b: [
            "Que la cuenta esté a tu nombre, que haya copias en otro sitio y que tus herramientas se puedan mover. Con software libre en un servidor normal, cambiar de nube es una mudanza, no empezar de cero.",
          ],
        },
      ],
      fuentes: [
        ["AWS: planes gratuito y de pago", AWS_PLANES],
        ["AWS: datos de salida", AWS_PRECIOS],
        ["Azure: cuenta gratuita", AZURE_CUENTA],
        ["Azure: datos de salida", AZURE_DATOS],
        ["Oracle: recursos Always Free", ORACLE_FREE],
        ["InfoQ: el recorte de Oracle en 2026", INFOQ],
      ],
    },
    en: {
      titulo: "AWS, Azure or Oracle: which cloud suits a small business?",
      corta:
        "To host your own tools while spending as little as possible, Oracle. If your company already lives in Microsoft 365, look at Azure first. If you need the widest catalogue or your team already knows it, AWS. I've used Oracle since 2020.",
      partes: [
        {
          h: "All three, where it affects you",
          b: [
            {
              cab: ["", "AWS", "Azure", "Oracle"],
              filas: [
                ["Starting credit", "Up to $200", "$200", "$300"],
                [
                  "Time to spend it",
                  "6 months on the free plan",
                  "30 days",
                  "30 days",
                ],
                [
                  "Free server",
                  "Only with the credit",
                  "750 hours a month for 12 months",
                  "No expiry",
                ],
                ["Free outbound data per month", "100 GB", "100 GB", "10 TB"],
                [
                  "When the free part ends",
                  "The account closes unless you move to the paid plan",
                  "You move to pay-as-you-go or it's disabled",
                  "The free part continues",
                ],
              ],
            },
            {
              fig: "puntos",
              filas: [
                ["AWS", "100 GB", 1],
                ["Azure", "100 GB", 1],
                ["Oracle", "10 TB", 100],
              ],
              pie: "Free outbound data each month. Each dot is 100 GB.",
            },
          ],
        },
        {
          h: "AWS: the one with everything",
          b: [
            "You'll find a service for almost anything and plenty of technicians who know it. In exchange, the bill has many lines and is hard to predict. For a website and a handful of tools it's usually more than you need.",
          ],
        },
        {
          h: "Azure: if you're already on Microsoft",
          b: [
            "It makes sense when your users, permissions and email are already with Microsoft. The free server lasts 12 months. After that it stays on and you're charged, so write the date down.",
          ],
        },
        {
          h: "Oracle: the one I use",
          b: [
            "It's the only one of the three with a free server that doesn't expire. It also gives you a hundred times more outbound data than the other two. Its catalogue is smaller, fewer people know it and the terms can change: in 2026 it halved the free ARM part.",
            "I go into detail in [Oracle or AWS: which free tier really lasts?](guiaOracleAws)",
          ],
        },
        {
          h: "What matters more than the brand",
          b: [
            "That the account is in your name, that there are backups somewhere else and that your tools can be moved. With open-source software on an ordinary server, changing clouds is a house move, not starting from scratch.",
          ],
        },
      ],
      fuentes: [
        ["AWS: free and paid plans", AWS_PLANES],
        ["AWS: outbound data", AWS_PRECIOS],
        ["Azure: free account", AZURE_CUENTA],
        ["Azure: outbound data", AZURE_DATOS],
        ["Oracle: Always Free resources", ORACLE_FREE],
        ["InfoQ: Oracle's 2026 cut", INFOQ],
      ],
    },
  },

  guiaSustituir: {
    comprobado: "2026-12-22",
    es: {
      titulo: "¿Con qué sustituyo Zapier, Intercom o TeamViewer?",
      corta:
        "Zapier por n8n, Intercom por Chatwoot y TeamViewer por RustDesk. Las tres alternativas se instalan en un servidor tuyo y tienen una versión sin coste de licencia. A cambio, alguien tiene que mantenerlas. Si todavía te basta un plan gratuito, no cambies aún.",
      partes: [
        {
          h: "Qué cambia por qué",
          b: [
            {
              cab: ["", "Lo que pagas hoy", "La alternativa", "Licencia"],
              filas: [
                [
                  "Automatizar tareas",
                  "Zapier Team: 69 $ al mes con 2.000 tareas",
                  "n8n",
                  "0 $ para uso interno de tu empresa",
                ],
                [
                  "Atender clientes",
                  "Intercom Advanced: 85 $ por agente al mes, más 0,99 $ por cada resultado de su IA",
                  "Chatwoot",
                  "0 $ en la edición Community",
                ],
                [
                  "Soporte remoto",
                  "TeamViewer Business: 32,90 € al mes",
                  "RustDesk",
                  "0 $ en el servidor de código abierto",
                ],
              ],
            },
            "Precios con pago anual y sin impuestos. La licencia a cero no es coste cero: quedan el servidor y el mantenimiento.",
            {
              fig: "barras",
              max: 850,
              filas: [
                ["3 agentes", "255 $", 255],
                ["6 agentes", "510 $", 510],
                ["10 agentes", "850 $", 850],
                ["Chatwoot", "0 $", 0, true],
              ],
              pie: "Cuota mensual de Intercom Advanced según cuántos agentes tengas, sin contar la IA. En Chatwoot Community la licencia no sube con el equipo.",
            },
          ],
        },
        {
          h: "Lo que ya he cambiado",
          b: [
            "En Sivit, una empresa colombiana de software de salud visual, hice dos de estos cambios:",
            {
              ul: [
                "**TeamViewer por RustDesk**, en su propio servidor. Pagan 0 € en licencias.",
                "**Un chat de soporte alquilado por Chatwoot, n8n e IA**, también en su servidor. Solo pagan el uso de la IA y de WhatsApp.",
              ],
            },
          ],
        },
        {
          h: "Lo que pierdes con la versión gratuita",
          b: [
            {
              ul: [
                "**n8n:** no puedes compartir flujos entre usuarios ni entrar con la cuenta de la empresa (SSO). Su licencia permite usarlo dentro de tu negocio, no revenderlo.",
                "**Chatwoot:** no trae su asistente de IA, ni roles a medida, ni registro de auditoría. La IA se puede conectar aparte, que es lo que hice en Sivit. Pide un servidor con 4 GB de memoria.",
                "**RustDesk:** no trae consola web, libreta de direcciones ni doble factor. Están en la versión Pro, desde 11,88 $ al mes con pago anual.",
              ],
            },
          ],
        },
        {
          h: "Cuándo te diría que no cambies",
          b: [
            "Cuando lo que usas cabe en un plan gratuito. Zapier regala 100 tareas al mes, en automatizaciones de dos pasos. Chatwoot tiene un plan gratuito en su nube para 2 agentes y 500 conversaciones al mes. Si te sobra con eso, montar un servidor es trabajo de más.",
            "Lo que sí haría es calcular cuánto te va a durar. Lo explico en [¿Pagar SaaS o montar un servidor propio?](guiaSaasServidor)",
          ],
        },
      ],
      fuentes: [
        ["Zapier: precios", ZAPIER],
        ["Intercom: precios", INTERCOM],
        ["TeamViewer: precios", TEAMVIEWER],
        ["n8n: edición Community", N8N],
        ["n8n: licencia", N8N_LICENCIA],
        ["Chatwoot: planes en servidor propio", CHATWOOT_PROPIO],
        ["Chatwoot: planes en su nube", CHATWOOT],
        ["Chatwoot: requisitos del servidor", CHATWOOT_REQ],
        ["RustDesk: precios", RUSTDESK],
      ],
    },
    en: {
      titulo: "What can I replace Zapier, Intercom or TeamViewer with?",
      corta:
        "Zapier with n8n, Intercom with Chatwoot and TeamViewer with RustDesk. All three alternatives run on a server of your own and have a version with no licence cost. In exchange, someone has to maintain them. If a free plan still covers you, don't switch yet.",
      partes: [
        {
          h: "What replaces what",
          b: [
            {
              cab: ["", "What you pay today", "The alternative", "Licence"],
              filas: [
                [
                  "Automating tasks",
                  "Zapier Team: $69 a month with 2,000 tasks",
                  "n8n",
                  "$0 for your company's internal use",
                ],
                [
                  "Customer support",
                  "Intercom Advanced: $85 per agent a month, plus $0.99 for each outcome from its AI",
                  "Chatwoot",
                  "$0 on the Community edition",
                ],
                [
                  "Remote support",
                  "TeamViewer Business: €32.90 a month",
                  "RustDesk",
                  "$0 on the open-source server",
                ],
              ],
            },
            "Prices with annual billing, before tax. A zero licence isn't a zero cost: there's still the server and the maintenance.",
            {
              fig: "barras",
              max: 850,
              filas: [
                ["3 agents", "$255", 255],
                ["6 agents", "$510", 510],
                ["10 agents", "$850", 850],
                ["Chatwoot", "$0", 0, true],
              ],
              pie: "Monthly fee for Intercom Advanced depending on how many agents you have, not counting the AI. On Chatwoot Community the licence doesn't grow with the team.",
            },
          ],
        },
        {
          h: "What I've already replaced",
          b: [
            "At Sivit, a Colombian eye-care software company, I made two of these changes:",
            {
              ul: [
                "**TeamViewer for RustDesk**, on their own server. They pay €0 in licences.",
                "**A rented support chat for Chatwoot, n8n and AI**, also on their server. They only pay for AI and WhatsApp usage.",
              ],
            },
          ],
        },
        {
          h: "What you lose on the free version",
          b: [
            {
              ul: [
                "**n8n:** you can't share workflows between users or sign in with the company account (SSO). Its licence lets you use it inside your business, not resell it.",
                "**Chatwoot:** no built-in AI assistant, custom roles or audit log. AI can be connected separately, which is what I did at Sivit. It needs a server with 4 GB of memory.",
                "**RustDesk:** no web console, address book or two-factor sign-in. Those are in the Pro version, from $11.88 a month billed annually.",
              ],
            },
          ],
        },
        {
          h: "When I'd tell you not to switch",
          b: [
            "When what you use fits in a free plan. Zapier gives you 100 tasks a month, in two-step automations. Chatwoot has a free cloud plan for 2 agents and 500 conversations a month. If that's plenty, setting up a server is unnecessary work.",
            "What I would do is work out how long it will last you. I explain how in [Pay for SaaS or run your own server?](guiaSaasServidor)",
          ],
        },
      ],
      fuentes: [
        ["Zapier: pricing", ZAPIER],
        ["Intercom: pricing", INTERCOM],
        ["TeamViewer: pricing (in Spanish)", TEAMVIEWER],
        ["n8n: Community edition", N8N],
        ["n8n: licence", N8N_LICENCIA],
        ["Chatwoot: self-hosted plans", CHATWOOT_PROPIO],
        ["Chatwoot: cloud plans", CHATWOOT],
        ["Chatwoot: server requirements", CHATWOOT_REQ],
        ["RustDesk: pricing", RUSTDESK],
      ],
    },
  },

  guiaSaasServidor: {
    comprobado: "2026-12-22",
    es: {
      titulo: "¿Pagar SaaS o montar un servidor propio?",
      corta:
        "Si lo que usas cabe en planes gratuitos, quédate ahí y calcula cuánto te van a durar. Si ya pagas varias cuotas que suben con cada usuario, un servidor propio suele tener más sentido. Lo caro es no hacer la cuenta y descubrir el límite cuando ya dependes de la plataforma.",
      partes: [
        {
          h: "La diferencia, en lo que te afecta",
          b: [
            {
              cab: ["", "SaaS", "Servidor propio"],
              filas: [
                [
                  "Qué pagas",
                  "Una cuota por usuario, contacto o uso",
                  "El servidor y su mantenimiento",
                ],
                ["Para empezar", "Te registras y listo", "Hay que montarlo"],
                [
                  "Si creces",
                  "Subes de plan",
                  "Amplías el servidor cuando se queda corto",
                ],
                [
                  "Quién lo actualiza",
                  "La plataforma",
                  "Tú o quien te lo mantenga",
                ],
                ["Dónde están tus datos", "En su cuenta", "En la tuya"],
              ],
            },
            "Los precios en España están en [¿Cuánto cuesta migrar a un servidor propio?](guiaCoste) Como referencia, un servidor de 2 núcleos y 4 GB en Hetzner cuesta desde 5,99 € al mes sin IVA, aunque el día que lo miré estaba agotado. En Oracle hay [servidores gratuitos sin caducidad](guiaOracleAws).",
          ],
        },
        {
          h: "Cuándo te diría que no cambies",
          b: [
            "Cuando ya trabajas con varias herramientas y todas siguen en su capa gratuita. Ahí no hay factura que bajar. Lo útil es saber cuánto aguantan antes de que quedes atado a uno o varios planes mensuales.",
            {
              cab: ["", "Gratis hasta", "Después"],
              filas: [
                [
                  "Supabase (base de datos)",
                  "500 MB por proyecto. Se pausa tras una semana sin uso",
                  "Desde 25 $ al mes",
                ],
                [
                  "Vercel (alojar la web)",
                  "100 GB de transferencia al mes, solo para uso personal o no comercial",
                  "20 $ al mes por desarrollador",
                ],
                [
                  "Resend (enviar correos)",
                  "3.000 correos al mes y 100 al día",
                  "20 $ al mes",
                ],
              ],
            },
          ],
        },
        {
          h: "Cómo calcular cuánto aguantan",
          b: [
            "Divide el límite gratuito entre lo que gasta cada usuario: esos son los usuarios que caben. Divide el resultado entre los que ganas cada mes: esos son los meses que te quedan.",
            "Un ejemplo con números supuestos: una aplicación que gana 40 usuarios al mes, envía 10 correos mensuales a cada uno y guarda 1 MB por usuario.",
            {
              fig: "barras",
              max: 24,
              filas: [
                ["Vercel", "Día 1", 0],
                ["Resend", "Mes 8", 7.5],
                ["Supabase", "Mes 13", 12.5],
              ],
              eje: ["Hoy", "12 meses", "24 meses"],
              pie: "Cuándo toca pagar en el ejemplo. Vercel, desde el primer día si la aplicación es un negocio. Resend, al llegar a 300 usuarios. Supabase, a los 500.",
            },
            "Al cabo de 13 meses serían unos 65 $ al mes entre las tres, 780 $ al año. No es una barbaridad. Pero conviene saberlo antes, porque entonces mudarse es fácil y luego no tanto.",
          ],
        },
        {
          h: "Si todavía no has empezado",
          b: [
            "Es el mejor momento para hablarlo. Antes de elegir herramientas hago una consultoría del alcance del proyecto: qué necesita de verdad, cuántos usuarios esperas y qué costaría cada mes si sale bien. Con esas proyecciones busco una solución de muy bajo coste que no haya que rehacer al crecer.",
            "A veces será empezar con planes gratuitos y tener apuntado cuándo salir. Otras, un servidor pequeño desde el principio.",
          ],
        },
        {
          h: "Cuándo sí montaría el servidor",
          b: [
            {
              ul: [
                "Pagas por usuario y tu equipo crece.",
                "Tienes varias cuotas para una sola web o aplicación.",
                "Necesitas decidir dónde se guardan los datos de tus clientes.",
                "Hay alguien que lo mantenga. Un servidor sin actualizaciones ni copias es peor que una cuota.",
              ],
            },
            "Es lo que hago con MenuUnfolded, mi producto: web, datos y correo funcionan en una instancia en la nube, sin plataformas de pago, desde octubre de 2024.",
            {
              fig: "captura",
              img: "/img/work/menuunfolded/03.jpg",
              alt: "Tres pantallas de MenuUnfolded en el móvil: menús del restaurante, crear un menú con IA y nuevo plato.",
              pie: "El panel de MenuUnfolded, donde cada restaurante lleva su carta.",
            },
          ],
        },
      ],
      fuentes: [
        ["Supabase: precios", SUPABASE],
        ["Vercel: precios", VERCEL],
        ["Vercel: condiciones del plan Hobby", VERCEL_TERMINOS],
        ["Resend: precios", RESEND],
        ["Hetzner: servidores en la nube", HETZNER],
      ],
    },
    en: {
      titulo: "Pay for SaaS or run your own server?",
      corta:
        "If what you use fits in free plans, stay there and work out how long they'll last. If you already pay several fees that grow with every user, your own server usually makes more sense. What's expensive is not doing the sums and finding the limit once you depend on the platform.",
      partes: [
        {
          h: "The difference, where it affects you",
          b: [
            {
              cab: ["", "SaaS", "Your own server"],
              filas: [
                [
                  "What you pay",
                  "A fee per user, contact or usage",
                  "The server and its maintenance",
                ],
                ["Getting started", "You sign up", "It has to be set up"],
                [
                  "If you grow",
                  "You move up a plan",
                  "You resize the server when it falls short",
                ],
                [
                  "Who updates it",
                  "The platform",
                  "You, or whoever maintains it for you",
                ],
                ["Where your data is", "In their account", "In yours"],
              ],
            },
            "Prices in Spain are in [How much does it cost to move to your own server?](guiaCoste) For reference, a server with 2 cores and 4 GB at Hetzner costs from €5.99 a month before VAT, although it was out of stock the day I checked. Oracle has [free servers that don't expire](guiaOracleAws).",
          ],
        },
        {
          h: "When I'd tell you not to switch",
          b: [
            "When you already work with several tools and all of them are still on their free tier. There's no bill to cut. What helps is knowing how long they'll hold before you're tied to one or more monthly plans.",
            {
              cab: ["", "Free up to", "After that"],
              filas: [
                [
                  "Supabase (database)",
                  "500 MB per project. Paused after a week without use",
                  "From $25 a month",
                ],
                [
                  "Vercel (hosting the site)",
                  "100 GB of transfer a month, for personal or non-commercial use only",
                  "$20 a month per developer",
                ],
                [
                  "Resend (sending email)",
                  "3,000 emails a month and 100 a day",
                  "$20 a month",
                ],
              ],
            },
          ],
        },
        {
          h: "How to work out how long they'll last",
          b: [
            "Divide the free limit by what each user consumes: that's how many users fit. Divide the result by how many you gain each month: that's how many months you have left.",
            "An example with made-up numbers: an app that gains 40 users a month, sends each one 10 emails a month and stores 1 MB per user.",
            {
              fig: "barras",
              max: 24,
              filas: [
                ["Vercel", "Day 1", 0],
                ["Resend", "Month 8", 7.5],
                ["Supabase", "Month 13", 12.5],
              ],
              eje: ["Today", "12 months", "24 months"],
              pie: "When you start paying in the example. Vercel, from day one if the app is a business. Resend, at 300 users. Supabase, at 500.",
            },
            "After 13 months that would be about $65 a month across the three, $780 a year. It isn't outrageous. But it's worth knowing beforehand, because moving is easy then and not so easy later.",
          ],
        },
        {
          h: "If you haven't started yet",
          b: [
            "That's the best time to talk about it. Before choosing tools I do a consultation on the scope of the project: what it really needs, how many users you expect and what it would cost each month if it goes well. With those projections I look for a very low-cost solution that won't have to be redone as you grow.",
            "Sometimes that means starting on free plans and having the exit date written down. Other times, a small server from the start.",
          ],
        },
        {
          h: "When I would set up the server",
          b: [
            {
              ul: [
                "You pay per user and your team is growing.",
                "You have several fees for a single website or app.",
                "You need to decide where your customers' data is kept.",
                "There's someone to maintain it. A server with no updates or backups is worse than a fee.",
              ],
            },
            "It's what I do with MenuUnfolded, my product: website, data and email have run on a cloud instance, with no paid platforms, since October 2024.",
            {
              fig: "captura",
              img: "/img/work/menuunfolded/03.jpg",
              alt: "Three MenuUnfolded mobile screens: the restaurant's menus, creating a menu with AI and a new dish.",
              pie: "The MenuUnfolded dashboard, where each restaurant manages its menu.",
            },
          ],
        },
      ],
      fuentes: [
        ["Supabase: pricing", SUPABASE],
        ["Vercel: pricing", VERCEL],
        ["Vercel: Hobby plan terms", VERCEL_TERMINOS],
        ["Resend: pricing", RESEND],
        ["Hetzner: cloud servers", HETZNER],
      ],
    },
  },

  guiaSuscripciones: {
    comprobado: "2026-12-22",
    es: {
      titulo: "¿Cómo dejo de pagar suscripciones de software?",
      corta:
        "Haz una lista de todo lo que pagas y decide una por una: cancelar, conservar, cambiar por software libre o construir algo a medida. Empieza por lo que nadie usa. Cambia el resto de una en una, y no canceles nada hasta tener tus datos fuera.",
      partes: [
        {
          h: "1. Saca la lista completa",
          b: [
            "Repasa los cargos de la tarjeta y del banco de los últimos doce meses. Un año entero, porque las cuotas anuales no aparecen en el extracto del mes. De cada una apunta cuánto cuesta al año, quién la usa y cuándo se renueva.",
          ],
        },
        {
          h: "2. Decide herramienta por herramienta",
          b: [
            {
              cab: ["", "Cuándo"],
              filas: [
                ["Cancelar", "Nadie la abre, o hace lo mismo que otra"],
                ["Conservar", "Funciona, se usa y cambiarla sale más caro"],
                [
                  "Cambiar",
                  "Pagas por usuario y hay software libre que hace lo mismo",
                ],
                [
                  "Construir",
                  "Ninguna encaja y acabas haciendo parte del trabajo a mano",
                ],
              ],
            },
            {
              fig: "decision",
              filas: [
                ["Correo del equipo", "Conservar"],
                ["Encuestas que nadie abre", "Cancelar", "tacha"],
                ["Soporte remoto", "Cambiar", "cambia"],
                ["Chat de la web", "Cambiar", "cambia"],
                ["Segundo gestor de tareas", "Cancelar", "tacha"],
              ],
              pie: "Un ejemplo de cómo queda la lista después de la revisión.",
            },
            "Para las que toca cambiar, mira [con qué sustituyo Zapier, Intercom o TeamViewer](guiaSustituir).",
          ],
        },
        {
          h: "3. Mira la fecha de renovación",
          b: [
            "Muchas suscripciones anuales se renuevan solas. TeamViewer, por ejemplo, pide que canceles al menos 28 días antes de que acabe el periodo. Si se te pasa, pagas otro año. Pon un aviso en el calendario dos meses antes de cada una.",
          ],
        },
        {
          h: "4. Cambia de una en una",
          b: [
            {
              ul: [
                "Exporta tus datos y comprueba que el archivo se abre.",
                "Ten la herramienta nueva funcionando a la vez que la antigua unas semanas.",
                "Cancela cuando el equipo ya no entre en la antigua.",
                "Deja escrito quién la mantiene y dónde están las copias.",
              ],
            },
            "Con Cuquita, un restaurante de Pensilvania, la web dependía de WordPress, Elementor y el alojamiento de HostGator. La sustituí por una web estática en dos idiomas, sin alojamiento ni complementos de pago.",
            {
              fig: "captura",
              img: "/img/work/cuquita/07.jpg",
              alt: "Página de la web de Cuquita que cuenta la historia del restaurante, en granate y dorado.",
              pie: "La web nueva de Cuquita Restaurant.",
            },
          ],
        },
        {
          h: "Cuándo no hace falta cambiar nada",
          b: [
            "Si casi todo lo que usas sigue en su plan gratuito, no hay suscripción que quitar. Calcula cuánto te va a durar y decide con tiempo. Y si estás a punto de empezar tu proyecto, haz esa cuenta antes de elegir herramientas.",
            "Tienes el método y un ejemplo en [¿Pagar SaaS o montar un servidor propio?](guiaSaasServidor)",
          ],
        },
      ],
      fuentes: [["TeamViewer: renovación y cancelación", TEAMVIEWER]],
    },
    en: {
      titulo: "How do I stop paying for software subscriptions?",
      corta:
        "List everything you pay for and decide one by one: cancel it, keep it, replace it with open-source software or build something custom. Start with what nobody uses. Change the rest one at a time, and don't cancel anything until you have your data out.",
      partes: [
        {
          h: "1. Get the full list",
          b: [
            "Go through the card and bank charges for the last twelve months. A full year, because annual fees don't show up on this month's statement. For each one, note what it costs a year, who uses it and when it renews.",
          ],
        },
        {
          h: "2. Decide tool by tool",
          b: [
            {
              cab: ["", "When"],
              filas: [
                ["Cancel", "Nobody opens it, or it does the same as another"],
                ["Keep", "It works, it's used and replacing it costs more"],
                [
                  "Replace",
                  "You pay per user and open-source software does the same",
                ],
                [
                  "Build",
                  "None of them fit and you end up doing part of the work by hand",
                ],
              ],
            },
            {
              fig: "decision",
              filas: [
                ["Team email", "Keep"],
                ["Surveys nobody opens", "Cancel", "tacha"],
                ["Remote support", "Replace", "cambia"],
                ["Website chat", "Replace", "cambia"],
                ["Second task manager", "Cancel", "tacha"],
              ],
              pie: "An example of how the list looks after the review.",
            },
            "For the ones to replace, see [what to replace Zapier, Intercom or TeamViewer with](guiaSustituir).",
          ],
        },
        {
          h: "3. Check the renewal date",
          b: [
            "Many annual subscriptions renew on their own. TeamViewer, for example, asks you to cancel at least 28 days before the period ends. Miss it and you pay for another year. Set a calendar reminder two months before each one.",
          ],
        },
        {
          h: "4. Change one at a time",
          b: [
            {
              ul: [
                "Export your data and check that the file opens.",
                "Run the new tool alongside the old one for a few weeks.",
                "Cancel once the team no longer opens the old one.",
                "Write down who maintains it and where the backups are.",
              ],
            },
            "At Cuquita, a restaurant in Pennsylvania, the website depended on WordPress, Elementor and HostGator hosting. I replaced it with a static site in two languages, with no paid hosting or plugins.",
            {
              fig: "captura",
              img: "/img/work/cuquita/07.jpg",
              alt: "Page from Cuquita's website telling the restaurant's story, in maroon and gold.",
              pie: "Cuquita Restaurant's new website.",
            },
          ],
        },
        {
          h: "When you don't need to change anything",
          b: [
            "If almost everything you use is still on its free plan, there's no subscription to drop. Work out how long it will last and decide in good time. And if you're about to start your project, do those sums before choosing tools.",
            "The method and an example are in [Pay for SaaS or run your own server?](guiaSaasServidor)",
          ],
        },
      ],
      fuentes: [
        ["TeamViewer: renewal and cancellation (in Spanish)", TEAMVIEWER],
      ],
    },
  },

  guiaCoste: {
    comprobado: "2026-12-22",
    es: {
      titulo: "¿Cuánto cuesta migrar a un servidor propio?",
      corta:
        "En España, instalar una herramienta en tu servidor ronda los 250 a 600 €, una sola vez. Después pagas el servidor, desde unos 4 € al mes, y quien lo mantenga, entre 15 y 69 € al mes. Si solo quieres quitarte una cuota pequeña, puede que no compense.",
      partes: [
        {
          h: "Lo que se cobra en España",
          b: [
            {
              cab: ["", "Precio publicado", "Qué incluye"],
              filas: [
                [
                  "Servidor",
                  "3,81 € al mes con 4 GB, 7,21 € con 8 GB",
                  "La máquina, con una copia semanal",
                ],
                [
                  "Instalar una herramienta",
                  "250 a 600 €, una vez",
                  "n8n con conexión segura, copias y usuarios",
                ],
                [
                  "Mudar un servidor que ya tienes",
                  "49 € o de 150 a 300 €, según la empresa",
                  "El traslado, una vez revisado el servidor de origen",
                ],
                [
                  "Mantenimiento",
                  "15 € o 69 € al mes, según la empresa",
                  "Desde parches y copias hasta que alguien lo lleve por ti",
                ],
                [
                  "Horas sueltas",
                  "30 a 45 € la hora",
                  "Lo que no entra en lo anterior",
                ],
              ],
            },
            "Son precios que varias empresas españolas publican en sus webs, y el servidor es de OVHcloud. No son los míos. Van sin IVA, salvo la instalación y las horas sueltas, donde no todas las webs lo aclaran.",
          ],
        },
        {
          h: "Un ejemplo con tres herramientas",
          b: [
            "Una pyme quiere cambiar su automatización, su chat de soporte y su acceso remoto. Supongo que instalar cada una cuesta lo mismo que n8n, que caben en un servidor de 8 GB y que paga el mantenimiento de 69 €.",
            {
              fig: "barras",
              max: 1800,
              filas: [
                ["Montarlo", "750–1.800 €", 1800],
                ["Mantenerlo", "828 €", 828],
                ["Servidor", "87 €", 87, true],
              ],
              pie: "Montarlo se paga una vez. El mantenimiento y el servidor, cada año.",
            },
            "El primer año sale entre 1.665 y 2.715 €. Los siguientes, unos 915 €.",
            "Alquilar Zapier Team, Intercom Advanced para 3 agentes y TeamViewer Business son 3.888 $ más 394,80 € al año, todos los años. Los precios de cada una están en [¿Con qué sustituyo Zapier, Intercom o TeamViewer?](guiaSustituir)",
          ],
        },
        {
          h: "Cuándo no compensa",
          b: [
            "Si solo cambias una herramienta barata. Zapier Team cuesta 828 $ al año. El servidor y su mantenimiento, en el ejemplo, unos 915 €, y falta sumar la instalación. Ahí te diría que te quedes como estás.",
            "La cuenta cambia cuando metes varias herramientas en el mismo servidor, porque el mantenimiento se paga una vez. También cuando tu cuota sube con cada persona que entra.",
            "Si todavía usas planes gratuitos, calcula antes [cuánto te van a durar](guiaSaasServidor).",
          ],
        },
        {
          h: "Lo que hace subir el presupuesto",
          b: [
            {
              ul: [
                "**Los datos.** Pasar años de conversaciones o clientes cuesta más que empezar de cero.",
                "**Las conexiones.** Cada programa que tenga que hablar con otro suma horas.",
                "**Las paradas.** Si no puedes parar ni una hora, hay que preparar el cambio con más cuidado.",
                "**La respuesta.** Que te atiendan de noche o en menos de una hora se paga aparte.",
              ],
            },
          ],
        },
        {
          h: "Qué pedir en el presupuesto",
          b: [
            {
              ul: [
                "Un precio cerrado por el cambio, no solo una tarifa por hora.",
                "Qué incluye el mantenimiento, dónde se guardan las copias y si se prueba a recuperarlas.",
                "El servidor y el dominio a tu nombre.",
                "Cuánto costará el segundo año, con el IVA aparte.",
              ],
            },
            "Conmigo se empieza por una revisión gratuita de lo que pagas. Si quieres que mire a fondo tu web, tus servidores y tus cuentas, la auditoría por escrito cuesta 30 €. El cambio va con presupuesto cerrado.",
          ],
        },
      ],
      fuentes: [
        ["OVHcloud: precios de VPS", OVH],
        ["Rovi Dev: coste de instalar n8n", ROVIDEV],
        ["Allado: migración y gestión de VPS", ALLADO],
        [
          "Servidor Dedicado Administrado: planes, migración y horas",
          SERVIDOR_ADMIN,
        ],
        ["AI Security: bolsas de horas de soporte", AISECURITY],
        ["Zapier: precios", ZAPIER],
        ["Intercom: precios", INTERCOM],
        ["TeamViewer: precios", TEAMVIEWER],
      ],
    },
    en: {
      titulo: "How much does it cost to move to your own server?",
      corta:
        "In Spain, installing a tool on your server runs at about €250 to €600, once. After that you pay for the server, from about €4 a month, and for whoever maintains it, between €15 and €69 a month. If you only want to drop one small fee, it may not pay off.",
      partes: [
        {
          h: "What it costs in Spain",
          b: [
            {
              cab: ["", "Published price", "What it includes"],
              filas: [
                [
                  "Server",
                  "€3.81 a month with 4 GB, €7.21 with 8 GB",
                  "The machine, with a weekly backup",
                ],
                [
                  "Installing a tool",
                  "€250 to €600, once",
                  "n8n with a secure connection, backups and users",
                ],
                [
                  "Moving a server you already have",
                  "€49, or €150 to €300, depending on the company",
                  "The move, once the original server has been reviewed",
                ],
                [
                  "Maintenance",
                  "€15 or €69 a month, depending on the company",
                  "From patches and backups to someone running it for you",
                ],
                [
                  "One-off hours",
                  "€30 to €45 an hour",
                  "Whatever the above doesn't cover",
                ],
              ],
            },
            "These are prices that several Spanish companies publish on their websites, and the server is from OVHcloud. They aren't mine. They are before VAT, except for installation and one-off hours, where not every website says.",
          ],
        },
        {
          h: "An example with three tools",
          b: [
            "A small business wants to replace its automation, its support chat and its remote access. I'm assuming each one costs the same to install as n8n, that they fit on an 8 GB server and that it pays for the €69 maintenance.",
            {
              fig: "barras",
              max: 1800,
              filas: [
                ["Set-up", "€750–1,800", 1800],
                ["Upkeep", "€828", 828],
                ["Server", "€87", 87, true],
              ],
              pie: "Set-up is paid once. Upkeep and the server, every year.",
            },
            "The first year comes to between €1,665 and €2,715. The following ones, about €915.",
            "Renting Zapier Team, Intercom Advanced for 3 agents and TeamViewer Business is $3,888 plus €394.80 a year, every year. The prices for each are in [What can I replace Zapier, Intercom or TeamViewer with?](guiaSustituir)",
          ],
        },
        {
          h: "When it doesn't pay off",
          b: [
            "If you only replace one cheap tool. Zapier Team costs $828 a year. The server and its maintenance, in the example, about €915, and that's before installation. In that case I'd tell you to stay as you are.",
            "The sums change when you put several tools on the same server, because maintenance is paid once. Also when your fee goes up with every person who joins.",
            "If you're still on free plans, first work out [how long they'll last](guiaSaasServidor).",
          ],
        },
        {
          h: "What pushes the quote up",
          b: [
            {
              ul: [
                "**Data.** Bringing over years of conversations or customers costs more than starting from scratch.",
                "**Connections.** Every program that has to talk to another adds hours.",
                "**Downtime.** If you can't stop for even an hour, the change needs more careful preparation.",
                "**Response.** Support at night or within the hour is paid for separately.",
              ],
            },
          ],
        },
        {
          h: "What to ask for in the quote",
          b: [
            {
              ul: [
                "A fixed price for the change, not just an hourly rate.",
                "What maintenance includes, where backups are kept and whether restoring them is tested.",
                "The server and the domain in your name.",
                "What the second year will cost, with VAT shown separately.",
              ],
            },
            "With me it starts with a free review of what you pay. If you want me to look closely at your website, servers and accounts, the written audit costs €30. The change comes with a fixed quote.",
          ],
        },
      ],
      fuentes: [
        ["OVHcloud: VPS pricing (in Spanish)", OVH],
        ["Rovi Dev: cost of installing n8n (in Spanish)", ROVIDEV],
        ["Allado: VPS migration and management (in Spanish)", ALLADO],
        [
          "Servidor Dedicado Administrado: plans, migration and hours (in Spanish)",
          SERVIDOR_ADMIN,
        ],
        ["AI Security: support hour bundles (in Spanish)", AISECURITY],
        ["Zapier: pricing", ZAPIER],
        ["Intercom: pricing", INTERCOM],
        ["TeamViewer: pricing (in Spanish)", TEAMVIEWER],
      ],
    },
  },
};
