import { FileText, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { site } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

export default function FloatingCTA() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/95 px-3 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] pt-2 shadow-[0_-10px_30px_rgba(16,33,45,0.1)] backdrop-blur md:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={site.phoneHref}
            onClick={() =>
              track("phone_click", { location: "mobile_sticky_bar" })
            }
            className="flex h-12 items-center justify-center gap-1.5 rounded-xl bg-navy text-[13px] font-bold text-white active:scale-[0.99]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call
          </a>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              track("whatsapp_click", { location: "mobile_sticky_bar" })
            }
            className="flex h-12 items-center justify-center gap-1.5 rounded-xl bg-whatsapp text-[13px] font-bold text-white active:scale-[0.99]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href="#contact"
            className="flex h-12 items-center justify-center gap-1.5 rounded-xl bg-orange text-[13px] font-bold text-navy-900 active:scale-[0.99]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Get Quote
          </a>
        </div>
      </div>

      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          track("whatsapp_click", { location: "floating_desktop" })
        }
        className="group fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:-translate-y-0.5 hover:scale-105 md:flex"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/30 [animation-duration:2.5s]" />
        <WhatsAppIcon className="h-7 w-7" />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
          Chat with us
        </span>
      </a>
    </>
  );
}
