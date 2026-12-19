import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, CONTACT_ID } from "@/config/site";
import { useActiveSection, useScrolled } from "@/hooks/useScroll";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/cn";

const ids = ["inicio", ...nav.map((n) => n.id), CONTACT_ID] as const;

export function Navbar() {
  const scrolled = useScrolled(24);
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => menuRef.current?.querySelector<HTMLElement>("a")?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      toggleRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const on = () => mq.matches && setOpen(false);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
        scrolled || open ? "bg-paper/85 shadow-[0_1px_0_rgb(var(--c-line))] backdrop-blur-md" : "bg-transparent",
      )}
    >
      <nav aria-label="Principal" className="wrap flex h-[72px] items-center justify-between gap-6">
        <a href="#inicio" className="rounded-lg" aria-label="CEBÁ, ir al inicio" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 min-[900px]:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors",
                  active === item.id ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-clay"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ButtonLink
            href={`#${CONTACT_ID}`}
            className="hidden sm:inline-flex"
            onClick={() => track("cta_click", { location: "navbar" })}
          >
            Hablemos
          </ButtonLink>
          <button
            ref={toggleRef}
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center rounded-full bg-sand text-ink transition-colors hover:bg-line min-[900px]:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line min-[900px]:hidden"
          >
            <ul className="wrap py-4">
              {[...nav, { id: CONTACT_ID, label: "Contacto" }].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[56px] items-center border-b border-line font-display text-2xl font-semibold tracking-tight text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="wrap pb-6">
              <ButtonLink
                href={`#${CONTACT_ID}`}
                size="lg"
                className="w-full justify-between"
                onClick={() => {
                  setOpen(false);
                  track("cta_click", { location: "mobile_menu" });
                }}
              >
                Contanos tu idea
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
