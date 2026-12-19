import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, QrCode, Wrench, Inbox, CalendarCheck, Sparkles } from "lucide-react";
import { services } from "@/content/copy";
import { CONTACT_ID } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { useLead } from "@/lib/lead-context";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

export function Services() {
  const [active, setActive] = useState(services.items[0].id);
  const { setService } = useLead();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = services.items.find((s) => s.id === active)!;
  const idx = services.items.findIndex((s) => s.id === active);

  const onKey = (e: KeyboardEvent) => {
    const n = services.items.length;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (idx + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (idx - 1 + n) % n;
    if (next >= 0) {
      e.preventDefault();
      setActive(services.items[next].id);
      tabs.current[next]?.focus();
    }
  };

  return (
    <section id="servicios" aria-labelledby="services-title" className="py-24 sm:py-28 lg:py-32">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">{services.eyebrow}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="services-title" className="h-section mt-4">
                {services.title}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="lead max-w-sm">{services.intro}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12">
          <div role="tablist" aria-label="Servicios" aria-orientation="vertical" className="grid gap-2 lg:col-span-5" onKeyDown={onKey}>
            {services.items.map((s, i) => {
              const on = s.id === active;
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  ref={(el) => (tabs.current[i] = el)}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${s.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => {
                    setActive(s.id);
                    track("service_open", { service: s.id });
                  }}
                  className={cn(
                    "group relative flex items-start gap-4 rounded-3xl p-5 text-left transition-colors duration-300 sm:p-6",
                    on ? "bg-ink text-paper" : "bg-card ring-1 ring-line hover:bg-white",
                  )}
                >
                  <span
                    className={cn(
                      "grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition-colors",
                      on ? "bg-clay text-white" : "bg-sand text-ink",
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className={cn("font-display text-xl font-semibold tracking-tight sm:text-[22px]", on ? "text-paper" : "text-ink")}>
                        {s.title}
                      </span>
                      <span className={cn("text-sm tabular-nums", on ? "text-paper/50" : "text-muted")}>{s.number}</span>
                    </span>
                    <span className={cn("mt-1 block text-[15px] leading-snug", on ? "text-paper/75" : "text-muted")}>{s.summary}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                role="tabpanel"
                id={`panel-${current.id}`}
                aria-labelledby={`tab-${current.id}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease }}
                className="flex h-full flex-col overflow-hidden rounded-[28px] bg-card ring-1 ring-line"
              >
                <div className="grain relative grid min-h-[270px] place-items-center border-b border-line bg-sand/60 p-6 sm:p-8">
                  <Visual id={current.id} />
                  <span className="absolute right-4 top-4 rounded-full bg-white/80 px-2.5 py-1 text-[12px] font-medium text-muted">
                    Ejemplo ilustrativo
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-sm font-semibold text-clay">{services.exampleLabel}</p>
                  <p className="mt-2 font-display text-[22px] font-medium leading-snug tracking-tight text-ink sm:text-2xl">
                    {current.example}
                  </p>
                  <div className="mt-auto pt-7">
                    <ButtonLink
                      href={`#${CONTACT_ID}`}
                      onClick={() => {
                        setService(current.title);
                        track("cta_click", { location: "service", service: current.id });
                      }}
                    >
                      {services.cta}
                    </ButtonLink>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Mini ilustraciones por servicio (HTML/CSS, editables) ---------- */

function Visual({ id }: { id: string }) {
  if (id === "desarrollo") return <AppVisual />;
  if (id === "automatizacion") return <FlowVisual />;
  if (id === "procesos") return <ProcessVisual />;
  return <DataVisual />;
}

const pop = (i: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease, delay: 0.1 + i * 0.12 },
});

function AppVisual() {
  return (
    <div className="flex items-center gap-6" aria-hidden>
      <motion.div {...pop(0)} className="hidden h-24 w-24 place-items-center rounded-2xl bg-white ring-1 ring-line sm:grid">
        <QrCode className="h-12 w-12 text-ink" />
      </motion.div>
      <ArrowRight className="hidden h-5 w-5 text-muted sm:block" />
      <motion.div {...pop(1)} className="w-[13.5rem] rounded-[26px] bg-ink p-2.5 shadow-xl">
        <div className="rounded-[20px] bg-paper p-3">
          <p className="text-[11px] font-semibold text-muted">Reclamo #024</p>
          <p className="mt-0.5 text-[14px] font-semibold">Pérdida en cocina</p>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-white p-2 ring-1 ring-line">
            <Wrench className="h-3.5 w-3.5 text-clay" />
            <span className="text-[12px] font-medium">Técnico asignado</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-sand">
            <motion.div className="h-full rounded-full bg-sage" initial={{ width: "10%" }} animate={{ width: "70%" }} transition={{ duration: 1.2, delay: 0.5, ease }} />
          </div>
          <p className="mt-1.5 text-[11px] text-muted">En camino</p>
        </div>
      </motion.div>
    </div>
  );
}

function FlowVisual() {
  const nodes = [
    { icon: Inbox, t: "Pedido de presupuesto" },
    { icon: Sparkles, t: "Oportunidad creada" },
    { icon: CalendarCheck, t: "Próximo contacto agendado" },
  ];
  return (
    <div className="flex w-full max-w-md flex-col items-stretch gap-2" aria-hidden>
      {nodes.map((n, i) => (
        <div key={n.t}>
          <motion.div {...pop(i)} className="flex items-center gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-line">
            <span className={cn("grid h-9 w-9 place-items-center rounded-xl", i === 1 ? "bg-clay text-white" : "bg-sand text-ink")}>
              <n.icon className="h-4 w-4" />
            </span>
            <span className="text-[14px] font-semibold">{n.t}</span>
            <span className="ml-auto text-[12px] text-muted">{i === 0 ? "Recibido" : "Automático"}</span>
          </motion.div>
          {i < nodes.length - 1 && (
            <motion.div
              className="mx-auto h-5 w-px origin-top bg-clay/60"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.25 + i * 0.12, duration: 0.3 }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function ProcessVisual() {
  const steps = [
    { who: "Ventas", t: "Pide los datos clave al inicio" },
    { who: "Técnica", t: "Cotiza con una plantilla" },
    { who: "Dirección", t: "Aprueba solo si supera el monto" },
  ];
  return (
    <ol className="grid w-full max-w-lg gap-2.5" aria-hidden>
      {steps.map((s, i) => (
        <motion.li key={s.t} {...pop(i)} className="grid grid-cols-[6.5rem_1fr] items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-line" style={{ marginLeft: `${i * 18}px` }}>
          <span className="rounded-lg bg-sand px-2 py-1 text-center text-[12px] font-semibold text-muted">{s.who}</span>
          <span className="flex items-center gap-2 text-[14px] font-semibold">
            <Check className="h-4 w-4 shrink-0 text-sage" />
            {s.t}
          </span>
        </motion.li>
      ))}
    </ol>
  );
}

function DataVisual() {
  const bars = [
    { l: "Servicio A", v: 72 },
    { l: "Servicio B", v: 45 },
    { l: "Servicio C", v: 88 },
    { l: "Servicio D", v: 31 },
  ];
  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-5 ring-1 ring-line" aria-hidden>
      <p className="text-[13px] font-semibold">Margen por servicio</p>
      <p className="text-[11px] text-muted">Datos ficticios</p>
      <div className="mt-4 space-y-3">
        {bars.map((b, i) => (
          <div key={b.l} className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
            <span className="text-[12px] text-muted">{b.l}</span>
            <div className="h-3 rounded-full bg-sand">
              <motion.div
                className={cn("h-full rounded-full", b.v === 88 ? "bg-clay" : "bg-ink/80")}
                initial={{ width: 0 }}
                animate={{ width: `${b.v}%` }}
                transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.1 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
