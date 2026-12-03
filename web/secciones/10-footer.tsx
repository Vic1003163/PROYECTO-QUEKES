// Sección 10 · Footer (plan 4b, 2026-11-29): primero el tagline del mural en grande con barrido, la mascota y
// "Pedir por WhatsApp", centrados a propósito: es el único centro de la página (regla 5, 2026-11-30); abajo y en pequeño, contacto, horario y aviso de privacidad (lo [PENDIENTE] incluido).

import { IconoInstagram } from "@/components/iconos/icono-instagram";
import { IconoWhatsapp } from "@/components/iconos/icono-whatsapp";
import Image from "next/image";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";
import { TEXTOS } from "@/contenido/textos";
import { NEGOCIO, whatsapp, MENSAJE_GENERAL } from "@/contenido/negocio";

const T = TEXTOS.footer;
const enlace = "inline-flex min-h-11 items-center gap-2 transition-colors hover:text-crema";

export function Footer() {
  return (
    <footer data-fondo="oscuro" className="bg-chocolate px-5 pt-16 pb-32 text-crema sm:pb-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-6 text-center">
          <Image src="/fotos/mascota-pie.webp" alt="La mascota de QUEKES saludando, pintada en la pared del local" width={400} height={315} className="size-24 shrink-0 rounded-full object-cover object-[45%_40%] sm:size-32" />
          <p className="titulo-seccion text-balance">
            <DiaTextReveal text={T.tagline} textColor="var(--crema)" />
          </p>
        </div>
        <a href={whatsapp(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer" className="mx-auto mt-8 flex w-fit min-h-14 items-center gap-2 neu-boton rounded-full px-7 text-[1.1rem] font-semibold">
          <IconoWhatsapp className="size-5" /> {TEXTOS.barra}
        </a>

        <div className="mt-14 flex flex-col gap-6 border-t border-crema/15 pt-8 text-[0.92rem] text-crema/75 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Image src="/fotos/wordmark.webp" alt="QUEKES" width={220} height={110} className="h-auto w-28" />
            <p className="mt-3 max-w-sm">{T.resumen}</p>
          </div>
          <ul className="space-y-1">
            <li>{NEGOCIO.direccion}</li>
            <li>Horario: {NEGOCIO.horario}</li>
            <li className="flex flex-wrap gap-x-5">
              <a href={whatsapp(MENSAJE_GENERAL)} target="_blank" rel="noopener noreferrer" className={enlace}>
                <IconoWhatsapp className="size-4" /> {NEGOCIO.whatsappVisible}
              </a>
              <a href={NEGOCIO.instagram} target="_blank" rel="noopener noreferrer" className={enlace}>
                <IconoInstagram className="size-4" /> {NEGOCIO.instagramVisible}
              </a>
            </li>
            <li>{T.privacidad}</li>
            <li>© 2026 QUEKES.</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
