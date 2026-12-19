import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Mail, MessageCircle, FileText, RotateCcw, BellRing } from "lucide-react";
import { demo } from "@/content/copy";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const items = [
  { title: "Visita técnica", source: "WhatsApp", icon: MessageCircle, who: "Ana" },
  { title: "Presupuesto de obra", source: "Correo", icon: Mail, who: "Leo" },
  { title: "Reparación urgente", source: "Formulario web", icon: FileText, who: "Sofía" },
];

export function Demo() {
  const [mode, setMode] = useState<"antes" | "con">("antes");
  const [done, setDone] = useState(0);
  const next = items[done];

  return (
    <section aria-labelledby="demo-title" className="px-3 sm:px-4">
      <div className="relative overflow-hidden rounded-[32px] bg-ink py-20 text-paper sm:rounded-[40px] sm:py-24 lg:py-28">
        <div aria-hidden className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-clay/25 blur-[110px]" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-paper/65">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden />
                {demo.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="demo-title" className="mt-5 font-display font-semibold tracking-tightest text-paper" style={{ fontSize: "clamp(2.4rem, 1.4rem + 3.6vw, 4.4rem)", lineHeight: 1 }}>
                {demo.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/70">{demo.text}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <div role="group" aria-label="Elegí una vista" className="mt-8 inline-flex rounded-full bg-paper/10 p-1">
                {(["antes", "con"] as const).map((m) => (
                  <button
                    key={m}
                    aria-pressed={mode === m}
                    onClick={() => setMode(m)}
                    className={cn(
                      "relative min-h-[44px] rounded-full px-5 text-[15px] font-medium transition-colors",
                      mode === m ? "text-ink" : "text-paper/75 hover:text-paper",
                    )}
                  >
                    {mode === m && <motion.span layoutId="demo-pill" className="absolute inset-0 -z-0 rounded-full bg-paper" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                    <span className="relative">{m === "antes" ? demo.before : demo.after}</span>
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="rounded-[28px] bg-paper p-5 text-ink shadow-2xl sm:p-7" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                {mode === "antes" ? (
                  <motion.div key="antes" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} transition={{ duration: 0.35 }}>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold tracking-tight">Mensajes dispersos</h3>
                      <span className="rounded-full bg-red-50 px-2.5 py-1 text-[12px] font-semibold text-red-700">3 canales · sin seguimiento</span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {items.map((it, i) => (
                        <li key={it.title} className="flex items-center gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-line" style={{ transform: `rotate(${[-1.2, 0.8, -0.6][i]}deg)` }}>
                          <span className="grid h-9 w-9 place-items-center rounded-xl bg-sand"><it.icon className="h-4 w-4" aria-hidden /></span>
                          <span className="flex-1">
                            <span className="block text-[15px] font-semibold">{it.title}</span>
                            <span className="block text-[13px] text-muted">{it.source}</span>
                          </span>
                          <span className="rounded-full bg-sand px-2.5 py-1 text-[12px] font-semibold text-muted">Sin asignar</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => { setMode("con"); setDone(0); }}
                      className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-paper transition-colors hover:bg-clay"
                    >
                      Asignar consultas al equipo →
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key="con" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.35 }}>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold tracking-tight">Panel de consultas</h3>
                      <span className="rounded-full bg-sage/10 px-2.5 py-1 text-[12px] font-semibold text-sage">{done} de 3 respondidas</span>
                    </div>
                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-sand">
                      <motion.div className="h-full rounded-full bg-sage" animate={{ width: `${(done / 3) * 100}%` }} />
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {items.map((it, i) => {
                        const ok = i < done;
                        return (
                          <li key={it.title} className="flex items-center gap-3 rounded-2xl bg-white p-3.5 ring-1 ring-line">
                            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-[12px] font-semibold text-paper">{it.who.slice(0, 2).toUpperCase()}</span>
                            <span className="flex-1">
                              <span className="block text-[15px] font-semibold">{it.title}</span>
                              <span className="flex items-center gap-1 text-[13px] text-muted"><BellRing className="h-3 w-3" aria-hidden /> {it.who} · recordatorio activo</span>
                            </span>
                            <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-semibold", ok ? "bg-sage/10 text-sage" : "bg-clay/10 text-clay")}>
                              {ok && <Check className="h-3 w-3" aria-hidden />}
                              {ok ? "Respondida" : "Pendiente"}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                    {next ? (
                      <button onClick={() => setDone((d) => d + 1)} className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-paper transition-colors hover:bg-clay">
                        Marcar «{next.title}» como respondida <Check className="h-4 w-4" aria-hidden />
                      </button>
                    ) : (
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <p className="font-semibold text-sage">Todo respondido y con seguimiento.</p>
                        <button onClick={() => { setMode("antes"); setDone(0); }} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-sand px-4 text-[14px] font-medium hover:bg-line">
                          <RotateCcw className="h-4 w-4" aria-hidden /> Reiniciar demo
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
