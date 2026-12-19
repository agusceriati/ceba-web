import { site } from "@/config/site";
import { track } from "./analytics";

export type Lead = {
  name: string;
  company: string;
  email: string;
  topic: string;
  message: string;
};

export type LeadErrors = Partial<Record<keyof Lead, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLead(l: Lead): LeadErrors {
  const e: LeadErrors = {};
  if (l.name.trim().length < 2) e.name = "Decinos cómo te llamás.";
  if (!EMAIL_RE.test(l.email.trim())) e.email = "Ingresá un email válido, por ejemplo nombre@empresa.com.";
  if (l.message.trim().length < 10) e.message = "Contanos un poco más (mínimo 10 caracteres).";
  return e;
}

/**
 * sent        → el endpoint confirmó la recepción.
 * whatsapp    → sin endpoint: se abrió WhatsApp con el mensaje.
 * email       → sin endpoint ni WhatsApp: se abrió el correo.
 * unavailable → no hay canal configurado: se ofrece copiar el mensaje.
 * error       → el endpoint falló.
 */
export type SubmitResult = "sent" | "whatsapp" | "email" | "unavailable" | "error";

export function leadToText(l: Lead) {
  const lines = [`Nombre: ${l.name}`];
  if (l.company) lines.push(`Empresa: ${l.company}`);
  lines.push(`Email: ${l.email}`);
  if (l.topic) lines.push(`Tema: ${l.topic}`);
  lines.push("", l.message);
  return lines.join("\n");
}

async function postJSON(url: string, body: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

export async function submitLead(l: Lead): Promise<SubmitResult> {
  const { formEndpoint, crmWebhook } = site.integrations;
  const payload = { ...l, source: "sitio-web", page: location.href, submittedAt: new Date().toISOString() };

  if (formEndpoint) {
    try {
      await postJSON(formEndpoint, payload);
      if (crmWebhook) postJSON(crmWebhook, payload).catch(() => undefined);
      track("generate_lead", { topic: l.topic });
      return "sent";
    } catch {
      return "error";
    }
  }
  const text = leadToText(l);
  if (site.contact.whatsapp) {
    window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    track("generate_lead", { channel: "whatsapp" });
    return "whatsapp";
  }
  if (site.contact.email) {
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent("Consulta desde la web")}&body=${encodeURIComponent(text)}`;
    track("generate_lead", { channel: "email" });
    return "email";
  }
  return "unavailable";
}

export function whatsappLink(message: string = site.contact.whatsappMessage) {
  return site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}` : "";
}
