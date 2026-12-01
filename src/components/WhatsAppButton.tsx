import { whatsappLink } from "@/lib/site";
import { Icon } from "./Icon";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a VERTEX por WhatsApp (se abre en una pestaña nueva)"
      className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#1f8f4e] text-white shadow-[0_6px_20px_rgb(19_35_58/0.25)] transition-transform duration-150 hover:scale-105 active:scale-95"
    >
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}
