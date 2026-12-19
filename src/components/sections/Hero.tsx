import { useEffect, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import { Mail, MessageCircle, FileText, BellRing, Check } from "lucide-react";
import { hero } from "@/content/copy";
import { CONTACT_ID } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-44">
      <div aria-hidden className="grain absolute inset-y-0 right-0 hidden w-1/2 [mask-image:linear-gradient(to_left,black,transparent)] lg:block" />
      <div className="wrap relative grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            {hero.eyebrow}
          </motion.p>
          <h1
            id="hero-title"
            className="mt-6 font-display font-semibold tracking-tightest"
            style={{ fontSize: "clamp(2.2rem, 1rem + 5vw, 4.9rem)", lineHeight: 0.98 }}
          >
            {hero.title.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={cn("block", i === 1 && "text-clay")}
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, ease, delay: 0.1 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="mt-8 max-w-[33rem] text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.45 }}
          >
            {hero.subtitle}
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.6 }}
          >
            <ButtonLink href={`#${CONTACT_ID}`} size="lg" className="justify-between sm:justify-center" onClick={() => track("cta_click", { location: "hero" })}>
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href="#servicios" size="lg" variant="secondary" className="justify-between sm:justify-center">
              {hero.secondaryCta}
            </ButtonLink>
          </motion.div>
          <motion.div
            className="mt-12 border-t border-line pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <p className="text-sm text-muted">{hero.toolsLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {hero.tools.map((t) => (
                <li key={t} className="rounded-full bg-sand px-3.5 py-1.5 text-sm font-medium text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 30, rotate: -1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.3 }}
        >
          <FlowCard />
        </motion.div>
      </div>
    </section>
  );
}

type Status = "Nueva" | "Asignada" | "Respondida";
const rows = [
  { title: "Visita técnica", source: "WhatsApp", icon: MessageCircle, who: "AN" },
  { title: "Presupuesto de obra", source: "Correo", icon: Mail, who: "LE" },
  { title: "Reparación urgente", source: "Formulario web", icon: FileText, who: "SO" },
];

/** Ilustración animada: consultas que se ordenan solas en un tablero (datos ficticios). */
function FlowCard() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? 7 : 0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % 10), 1300);
    return () => window.clearInterval(id);
  }, [reduce]);

  const status = (i: number): Status => (step > i + 4 ? "Respondida" : step > i + 1 ? "Asignada" : "Nueva");
  const done = rows.filter((_, i) => status(i) === "Respondida").length;

  return (
    <div className="relative mx-auto max-w-[30rem]">
      <div className="rounded-[28px] bg-card p-5 shadow-[0_40px_80px_-40px_rgba(22,19,15,.45)] ring-1 ring-line sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-semibold tracking-tight">Tablero de consultas</p>
            <p className="text-[13px] text-muted" aria-live="off">
              {done} de 3 respondidas
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-sand px-2.5 py-1 text-[12px] font-medium text-muted"><span className="sm:hidden">Datos ficticios</span><span className="hidden sm:inline">Ejemplo · datos ficticios</span></span>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-sand">
          <motion.div className="h-full rounded-full bg-clay" animate={{ width: `${(done / 3) * 100}%` }} transition={{ duration: 0.6, ease }} />
        </div>
        <ul className="mt-5 space-y-2.5">
          {rows.map((r, i) => {
            const s = status(i);
            const Icon = r.icon;
            return (
              <li key={r.title} className="flex items-center gap-3 rounded-2xl bg-white px-3.5 py-3 ring-1 ring-line/70">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sand text-ink">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold">{r.title}</span>
                  <span className="block text-[12.5px] text-muted">{r.source}</span>
                </span>
                <AnimatePresence initial={false}>
                  {s !== "Nueva" && (
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-semibold text-paper max-sm:hidden"
                      aria-hidden
                    >
                      {r.who}
                    </motion.span>
                  )}
                </AnimatePresence>
                <span
                  className={cn(
                    "inline-flex w-auto shrink-0 sm:w-[6.9rem] items-center justify-center gap-1 rounded-full px-2 py-1 text-[12px] font-semibold transition-colors duration-500",
                    s === "Nueva" && "bg-sand text-muted",
                    s === "Asignada" && "bg-clay/10 text-clay",
                    s === "Respondida" && "bg-sage/10 text-sage",
                  )}
                >
                  {s === "Respondida" && <Check className="h-3 w-3" aria-hidden />}
                  {s}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <motion.div
        className="absolute -bottom-7 -left-3 flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-paper shadow-xl sm:-left-8"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.7, ease }}
      >
        <BellRing className="h-4 w-4 text-ember" aria-hidden />
        <span className="text-[13px] leading-tight">
          <span className="block font-semibold">Recordatorio automático</span>
          <span className="block text-paper/70">Presupuesto de obra · mañana 10 h</span>
        </span>
      </motion.div>
    </div>
  );
}
