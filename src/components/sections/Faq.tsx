import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { faq } from "@/content/copy";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="preguntas" aria-labelledby="faq-title" className="py-24 sm:py-28 lg:py-32">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow">{faq.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="faq-title" className="h-section mt-4">
              {faq.title}
            </h2>
          </Reveal>
        </div>
        <ul className="border-t border-line lg:col-span-8">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-line">
                <h3>
                  <button
                    id={`faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{item.q}</span>
                    <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors", isOpen ? "bg-ink text-paper" : "bg-sand group-hover:bg-line")} aria-hidden>
                      <Plus className={cn("h-5 w-5 transition-transform duration-300", isOpen && "rotate-45")} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 text-[17px] leading-relaxed text-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
