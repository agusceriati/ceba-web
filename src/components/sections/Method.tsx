import { motion } from "motion/react";
import { method } from "@/content/copy";
import { Reveal } from "@/components/ui/Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export function Method() {
  return (
    <section id="metodo" aria-labelledby="method-title" className="py-24 sm:py-28 lg:py-32">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">{method.eyebrow}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="method-title" className="h-section mt-4">
                {method.title}
              </h2>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="lead">{method.intro}</p>
          </Reveal>
        </div>

        <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-line lg:block" />
          <motion.span
            aria-hidden
            className="absolute left-0 right-0 top-[22px] hidden h-px origin-left bg-clay lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: 1.6, ease }}
          />
          {method.steps.map((s, i) => (
            <motion.li
              key={s.number}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.7, ease, delay: 0.25 + i * 0.25 }}
            >
              <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full bg-ink text-sm font-semibold tabular-nums text-paper ring-8 ring-paper">
                {s.number}
              </span>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
