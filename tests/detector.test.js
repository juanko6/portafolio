import { describe, expect, it, vi } from "vitest";

import { consulta, detecta } from "../src/js/components/detector.js";

const nombres = (r) => detecta(r).map((p) => p.nombre);

describe("detector de plataformas por DNS", () => {
  it("reconoce el correo por el MX", () => {
    expect(
      nombres({ mx: ["empresa-es.mail.protection.outlook.com."] })
    ).toEqual(["Microsoft 365"]);
    expect(nombres({ mx: ["aspmx.l.google.com."] })).toEqual([
      "Google Workspace",
    ]);
  });

  it("no repite una plataforma que aparece por varias vías", () => {
    expect(
      nombres({
        mx: ["x.mail.protection.outlook.com."],
        txt: [
          '"MS=ms79398867"',
          '"v=spf1 include:spf.protection.outlook.com -all"',
        ],
      })
    ).toEqual(["Microsoft 365"]);
  });

  it("lee los envíos y el CRM del SPF y las herramientas de las verificaciones", () => {
    const r = detecta({
      txt: [
        '"v=spf1 include:_spf.google.com include:servers.mcsv.net include:123.spf.hubspotemail.net ~all"',
        '"atlassian-domain-verification=abc"',
        '"google-site-verification=xyz"',
      ],
    });
    expect(r).toEqual([
      { nombre: "Google Workspace", tipo: "correo" },
      { nombre: "Mailchimp", tipo: "envios", libre: true },
      { nombre: "HubSpot", tipo: "crm", libre: true },
      { nombre: "Atlassian (Jira, Confluence)", tipo: "herramientas" },
    ]);
  });

  it("junta los TXT partidos en varias cadenas", () => {
    expect(nombres({ txt: ['"v=spf1 include:sendgrid" ".net ~all"'] })).toEqual(
      ["SendGrid"]
    );
  });

  it("reconoce la web por la IP o el CNAME de www", () => {
    expect(nombres({ web: ["23.227.38.65"] })).toEqual(["Shopify"]);
    expect(nombres({ web: ["cdn1.wixdns.net.", "185.230.63.107"] })).toEqual([
      "Wix",
    ]);
  });

  it("deja fuera lo gratuito y lo desconocido", () => {
    expect(
      nombres({
        mx: ["mx.midominio.es."],
        txt: [
          '"google-site-verification=abc"',
          '"facebook-domain-verification=x"',
        ],
        web: ["213.186.33.5"],
      })
    ).toEqual([]);
  });

  it("consulta cinco registros y quita la prioridad del MX", async () => {
    const respuestas = {
      MX: { Status: 0, Answer: [{ data: "0 x.mail.protection.outlook.com." }] },
      TXT: { Status: 0, Answer: [] },
      A: { Status: 0, Answer: [{ data: "23.227.38.65" }] },
      NS: { Status: 0, Answer: [] },
    };
    const fetch = vi.fn(async (url) => ({
      ok: true,
      json: async () => respuestas[new URL(url).searchParams.get("type")],
    }));
    vi.stubGlobal("fetch", fetch);
    const r = await consulta("empresa.es");
    expect(fetch).toHaveBeenCalledTimes(5);
    expect(r).toEqual({
      existe: true,
      plataformas: [
        { nombre: "Microsoft 365", tipo: "correo" },
        { nombre: "Shopify", tipo: "web" },
      ],
    });
    vi.unstubAllGlobals();
  });

  it("da el dominio por inexistente con NXDOMAIN en MX y A", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({ ok: true, json: async () => ({ Status: 3 }) }))
    );
    expect(await consulta("noexiste-xyz.es")).toEqual({
      existe: false,
      plataformas: [],
    });
    vi.unstubAllGlobals();
  });

  it("pasa al segundo resolvedor si el primero falla", async () => {
    const fetch = vi.fn(async (url) => {
      if (url.startsWith("https://cloudflare-dns.com"))
        throw new Error("caído");
      return { ok: true, json: async () => ({ Status: 0, Answer: [] }) };
    });
    vi.stubGlobal("fetch", fetch);
    const r = await consulta("empresa.es");
    expect(r.existe).toBe(true);
    expect(
      fetch.mock.calls.some(([u]) => u.startsWith("https://dns.google"))
    ).toBe(true);
    vi.unstubAllGlobals();
  });

  it("reconoce el alojamiento por los servidores de nombres", () => {
    expect(
      detecta({
        ns: ["dns1.p06.nsone.net.", "dns2.p06.nsone.net."],
        web: ["63.176.8.218"],
      })
    ).toEqual([{ nombre: "Netlify", tipo: "alojamiento", libre: true }]);
    expect(nombres({ ns: ["ns14.ovh.net.", "dns14.ovh.net."] })).toEqual([
      "OVH",
    ]);
    expect(nombres({ ns: ["ns-123.awsdns-15.com."] })).toEqual([
      "Amazon Web Services",
    ]);
  });

  it("no da por Netlify a quien mezcla NS1 con otro proveedor", () => {
    expect(
      nombres({
        ns: ["dns1.p09.nsone.net.", "ns1-42.azure-dns.com."],
      })
    ).toEqual(["Microsoft Azure"]);
    expect(nombres({ ns: ["ns01.netlifydns.com."] })).toEqual(["Netlify"]);
  });

  it("no confunde Netlify por CNAME con el de NS: sale una vez", () => {
    expect(
      nombres({
        ns: ["dns3.p01.nsone.net."],
        web: ["mi-web.netlify.app."],
      })
    ).toEqual(["Netlify"]);
  });

  it("marca Zoho Mail como plan gratis o de pago, por MX y por SPF", () => {
    expect(detecta({ mx: ["mx.zoho.com."] })).toEqual([
      { nombre: "Zoho Mail", tipo: "correo", libre: true },
    ]);
    expect(nombres({ txt: ['"v=spf1 include:zohomail.com ~all"'] })).toEqual([
      "Zoho Mail",
    ]);
  });
});
