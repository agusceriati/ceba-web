import { ArrowUp, Instagram, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { nav, site, CONTACT_ID } from "@/config/site";
import { services } from "@/content/copy";
import { Logo } from "@/components/ui/Logo";
import { whatsappLink } from "@/lib/leads";

export function Footer() {
  const year = new Date().getFullYear();
  const wa = whatsappLink();
  const socials = [
    site.social.instagram && { href: site.social.instagram, label: "Instagram", Icon: Instagram },
    site.social.linkedin && { href: site.social.linkedin, label: "LinkedIn", Icon: Linkedin },
    wa && { href: wa, label: "WhatsApp", Icon: MessageCircle },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof Mail }[];
  const linkCls = "inline-flex min-h-[36px] items-center text-paper/70 transition-colors hover:text-paper";

  return (
    <footer className="bg-ink text-paper">
      <div className="wrap grid gap-12 pb-10 pt-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-paper/70">{site.description}</p>
          <p className="mt-5 flex items-center gap-2 text-[15px] text-paper/85">
            <MapPin className="h-4 w-4 text-ember" aria-hidden />
            {site.location}
          </p>
          {site.contact.email && (
            <a href={`mailto:${site.contact.email}`} className={`${linkCls} mt-1 gap-2`}>
              <Mail className="h-4 w-4" aria-hidden />
              {site.contact.email}
            </a>
          )}
          {socials.length > 0 && (
            <div className="mt-5 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} de CEBÁ (se abre en una pestaña nueva)`}
                  className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-paper/20 transition-colors hover:bg-paper hover:text-ink"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          )}
        </div>
        <nav aria-label="Secciones" className="md:col-span-3">
          <h2 className="text-sm font-semibold text-paper">Navegación</h2>
          <ul className="mt-4 space-y-1 text-[15px]">
            {[...nav, { id: CONTACT_ID, label: "Contacto" }].map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className={linkCls}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold text-paper">Servicios</h2>
          <ul className="mt-4 space-y-1 text-[15px]">
            {services.items.map((s) => (
              <li key={s.id}>
                <a href="#servicios" className={linkCls}>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap">
        <div className="flex flex-col gap-3 border-t border-paper/10 py-6 text-[13px] text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <a href="#inicio" className="inline-flex items-center gap-1.5 hover:text-paper">
            Volver arriba <ArrowUp className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
