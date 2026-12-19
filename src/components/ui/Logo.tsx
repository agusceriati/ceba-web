import logoDark from "@/assets/logo-ceba.png";
import logoLight from "@/assets/logo-ceba-light.png";
import { cn } from "@/lib/cn";

/**
 * Logo oficial de CEBÁ (la bombilla sobre la Á).
 * - dark: letras negras, para fondos claros (barra de navegación).
 * - light: letras crema, para fondos oscuros (footer).
 * Para reemplazarlo, cambiá los archivos en src/assets/ (ideal: SVG o PNG con fondo transparente).
 */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <img
      src={tone === "dark" ? logoDark : logoLight}
      alt="CEBÁ"
      width={174}
      height={120}
      decoding="async"
      className={cn("h-10 w-auto", className)}
    />
  );
}
