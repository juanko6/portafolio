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
};
