import { signals } from "@/content/copy";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export function Signals() {
  return (
    <section aria-labelledby="signals-title" className="border-y border-line bg-card py-20 sm:py-24">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="eyebrow">{signals.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="signals-title" className="h-section mt-4">
              {signals.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead mt-5">{signals.closing}</p>
          </Reveal>
        </div>
        <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {signals.items.map(({ icon: Icon, text }) => (
            <StaggerItem
              as="li"
              key={text}
              className="group flex gap-4 rounded-3xl bg-paper p-6 ring-1 ring-line transition-colors duration-300 hover:bg-white sm:p-7"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sand text-ink transition-colors duration-300 group-hover:bg-clay group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <p className="pt-1.5 text-[17px] font-medium leading-snug text-ink">{text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
