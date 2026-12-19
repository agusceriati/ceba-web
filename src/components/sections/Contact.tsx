import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, CheckCircle2, Copy, Info, Loader2 } from "lucide-react";
import { contact } from "@/content/copy";
import { CONTACT_ID, site } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { leadToText, submitLead, validateLead, type Lead, type LeadErrors, type SubmitResult } from "@/lib/leads";
import { useLead } from "@/lib/lead-context";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

const empty: Lead = { name: "", company: "", email: "", topic: "", message: "" };
const order: (keyof Lead)[] = ["name", "email", "message"];

export function Contact() {
  const { service } = useLead();
  const [v, setV] = useState<Lead>(() => {
    const saved = window.claude?.hot?.data as Partial<Lead> | undefined;
    return { ...empty, ...(saved && typeof saved === "object" ? saved : {}) };
  });
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | SubmitResult>("idle");
  const [copied, setCopied] = useState(false);
  const ref = useRef(v);
  ref.current = v;

  useEffect(() => {
    window.claude?.hot?.snapshot?.(() => ref.current);
  }, []);
  useEffect(() => {
    if (service) setV((x) => ({ ...x, topic: service }));
  }, [service]);

  const set = <K extends keyof Lead>(k: K, val: Lead[K]) => {
    const next = { ...v, [k]: val };
    setV(next);
    if (errors[k]) setErrors((e) => ({ ...e, [k]: validateLead(next)[k] }));
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateLead(v);
    setErrors(errs);
    const bad = order.find((k) => errs[k]);
    if (bad) {
      document.getElementById(`lead-${bad}`)?.focus();
      return;
    }
    setStatus("sending");
    const r = await submitLead(v);
    setStatus(r);
    if (r === "sent") setV(empty);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(leadToText(v));
      setCopied(true);
      track("lead_copied");
    } catch {
      setCopied(false);
    }
  }

  const topics = service && !contact.topics.includes(service) ? [service, ...contact.topics] : contact.topics;

  return (
    <section id={CONTACT_ID} aria-labelledby="contact-title" className="border-t border-line bg-sand/50 py-24 sm:py-28 lg:py-32">
      <div className="wrap grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">{contact.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="contact-title" className="mt-4 font-display font-semibold tracking-tightest" style={{ fontSize: "clamp(2.6rem, 1.4rem + 4.4vw, 5rem)", lineHeight: 0.98 }}>
              {contact.title[0]}
              <br />
              <span className="text-clay">{contact.title[1]}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead mt-6 max-w-md">{contact.text}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <ol className="mt-10 space-y-4">
              {contact.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-4">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-[13px] font-semibold text-paper">{i + 1}</span>
                  <span className="pt-0.5 text-[16px]">{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" delay={0.1}>
          <form noValidate onSubmit={onSubmit} className="rounded-[28px] bg-card p-6 ring-1 ring-line sm:p-9">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Nombre" error={errors.name}>
                <input id="lead-name" className="field" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "lead-name-error" : undefined} />
              </Field>
              <Field id="company" label="Empresa" optional>
                <input id="lead-company" className="field" autoComplete="organization" value={v.company} onChange={(e) => set("company", e.target.value)} />
              </Field>
              <Field id="email" label="Email" error={errors.email} className="sm:col-span-2">
                <input id="lead-email" type="email" inputMode="email" className="field" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "lead-email-error" : undefined} />
              </Field>
            </div>

            <fieldset className="mt-6">
              <legend className="mb-2.5 text-sm font-medium">{contact.topicsLabel}</legend>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => {
                  const on = v.topic === t;
                  return (
                    <button
                      type="button"
                      key={t}
                      aria-pressed={on}
                      onClick={() => set("topic", on ? "" : t)}
                      className={cn(
                        "min-h-[40px] rounded-full px-4 text-[14px] font-medium transition-colors",
                        on ? "bg-ink text-paper" : "bg-white text-ink ring-1 ring-line hover:ring-ink/30",
                      )}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <Field id="message" label="¿Qué tarea le lleva más tiempo a tu equipo?" error={errors.message} className="mt-6">
              <textarea id="lead-message" rows={5} className="field resize-y" placeholder={contact.placeholder} value={v.message} onChange={(e) => set("message", e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? "lead-message-error" : undefined} />
            </Field>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" size="lg" disabled={status === "sending"} arrow={status !== "sending"} className="justify-between sm:justify-center">
                {status === "sending" ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {contact.sending}
                  </span>
                ) : (
                  contact.submit
                )}
              </Button>
              <p className="text-[13px] text-muted">Usamos tus datos solo para responderte.</p>
            </div>

            <div aria-live="polite" className="mt-6">
              <AnimatePresence mode="wait">
                {status !== "idle" && status !== "sending" && (
                  <motion.div key={status} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <Status status={status} onCopy={copy} copied={copied} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ id, label, optional, error, className, children }: { id: string; label: string; optional?: boolean; error?: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={`lead-${id}`} className="mb-1.5 flex items-baseline justify-between text-sm font-medium">
        {label}
        {optional && <span className="text-[13px] font-normal text-muted">Opcional</span>}
      </label>
      {children}
      {error && (
        <p id={`lead-${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-red-700">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

function Status({ status, onCopy, copied }: { status: SubmitResult; onCopy: () => void; copied: boolean }) {
  if (status === "unavailable") {
    return (
      <div className="rounded-2xl bg-white p-4 ring-1 ring-line" role="status">
        <p className="flex items-center gap-2 font-semibold">
          <Info className="h-5 w-5 text-clay" aria-hidden /> El envío online todavía no está habilitado.
        </p>
        <p className="mt-1 text-[14px] text-muted">Tu mensaje no se envió. Copialo y mandalo a {site.name} por el canal que prefieras.</p>
        <button type="button" onClick={onCopy} className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-medium text-paper hover:bg-clay">
          <Copy className="h-4 w-4" aria-hidden /> {copied ? "¡Copiada!" : "Copiar consulta"}
        </button>
      </div>
    );
  }
  const map = {
    sent: { ok: true, t: "¡Gracias! Recibimos tu mensaje.", d: "Te escribimos para coordinar una charla corta." },
    whatsapp: { ok: true, t: "Abrimos WhatsApp con tu mensaje.", d: "Envialo desde WhatsApp para que nos llegue." },
    email: { ok: true, t: "Abrimos tu correo con el mensaje listo.", d: "Envialo desde tu cliente de email." },
    error: { ok: false, t: "No pudimos enviar tu mensaje.", d: "Revisá tu conexión e intentá de nuevo en unos minutos." },
  } as const;
  const m = map[status];
  return (
    <div className={cn("flex gap-3 rounded-2xl p-4", m.ok ? "bg-sage/10 text-sage" : "bg-red-50 text-red-700")} role={m.ok ? "status" : "alert"}>
      {m.ok ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /> : <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />}
      <div>
        <p className="font-semibold">{m.t}</p>
        <p className="mt-1 text-[14px] text-ink/80">{m.d}</p>
      </div>
    </div>
  );
}
