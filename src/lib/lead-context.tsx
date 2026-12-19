import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { CONTACT_ID } from "@/config/site";

/**
 * Permite que cualquier CTA de servicio lleve al formulario con el servicio ya elegido.
 */
type Ctx = { service: string; chooseService: (id: string) => void; setService: (id: string) => void };

const LeadContext = createContext<Ctx | null>(null);

export function LeadProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState("");
  const chooseService = useCallback((id: string) => {
    setService(id);
    document.getElementById(CONTACT_ID)?.scrollIntoView({ behavior: "smooth", block: "start" });
    // Mover el foco al formulario para usuarios de teclado y lector de pantalla.
    window.setTimeout(() => document.getElementById("lead-name")?.focus({ preventScroll: true }), 650);
  }, []);
  return <LeadContext.Provider value={{ service, chooseService, setService }}>{children}</LeadContext.Provider>;
}

export function useLead() {
  const ctx = useContext(LeadContext);
  if (!ctx) throw new Error("useLead debe usarse dentro de <LeadProvider>");
  return ctx;
}
