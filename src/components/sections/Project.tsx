import { motion } from "motion/react";
import { project } from "@/content/copy";
import { CONTACT_ID } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { useLead } from "@/lib/lead-context";

const ease = [0.22, 1, 0.36, 1] as const;

function Leaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M32 58C32 40 38 22 56 8 58 30 48 50 32 58z" fill="#5B8C4E" />
      <path d="M32 58C30 42 22 26 8 18 6 38 16 54 32 58z" fill="#3F6B3A" />
      <path d="M32 58C35 42 42 28 52 16M32 58C29 44 22 32 12 23" stroke="#F6F0E7" strokeOpacity=".55" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

export function Project() {
  const { setService } = useLead();
  return (
    <section id="proyectos" aria-labelledby="project-title" className="border-t border-line bg-card py-24 sm:py-28 lg:py-32">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <div className="relative grid aspect-[5/4] place-items-center overflow-hidden rounded-[32px] bg-sage">
            <div aria-hidden className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_30%_20%,#7FAE6E,transparent_55%)]" />
            <svg aria-hidden viewBox="0 0 400 320" className="absolute inset-0 h-full w-full opacity-25">
              <circle cx="200" cy="160" r="120" fill="none" stroke="#F6F0E7" />
              <circle cx="200" cy="160" r="170" fill="none" stroke="#F6F0E7" />
            </svg>
            <motion.div
              className="relative w-[44%] max-w-[220px] rounded-[34px] bg-ink p-2.5 shadow-[0_40px_60px_-25px_rgba(0,0,0,.6)]"
              initial={{ y: 40, rotate: -8, opacity: 0 }}
              whileInView={{ y: 0, rotate: -6, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease }}
            >
              <div className="flex aspect-[9/17] flex-col items-center justify-center rounded-[26px] bg-paper">
                <Leaf className="h-16 w-16" />
                <p className="mt-3 text-center font-display text-[22px] font-bold leading-[1.02] tracking-tight text-ink">
                  Yerba
                  <br />
                  Nueva
                </p>
              </div>
            </motion.div>
            <span className="absolute bottom-4 right-4 rounded-full bg-ink/70 px-3 py-1 text-[12px] font-medium text-paper">{project.visualNote}</span>
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow">{project.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="project-title" className="h-section mt-4">
              {project.name}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-sage/10 px-3 py-1.5 text-sm font-semibold text-sage">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
              </span>
              {project.status}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <h3 className="mt-8 text-2xl font-semibold tracking-tight">{project.title}</h3>
          </Reveal>
          {project.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.2 + i * 0.05}>
              <p className="lead mt-4">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            <ButtonLink href={`#${CONTACT_ID}`} className="mt-8" onClick={() => setService("Una app o sitio web")}>
              {project.cta}
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
