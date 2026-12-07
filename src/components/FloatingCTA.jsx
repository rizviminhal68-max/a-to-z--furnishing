import { Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { site } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

export default function FloatingCTA() {
  return (
    <>
      <div className="fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] right-4 z-40 flex flex-col gap-3 md:hidden">
        <a
          href={site.phoneHref}
          onClick={() =>
            track("phone_click", { location: "mobile_floating_call" })
          }
          className="flex h-14 w-14 items-center justify-center rounded-full bg-orange text-navy-900 shadow-lift ring-1 ring-black/5 transition-transform active:scale-95"
          aria-label={`Call ${site.name} on ${site.phoneDisplay}`}
        >
          <Phone className="h-6 w-6" aria-hidden="true" />
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            track("whatsapp_click", { location: "mobile_floating_whatsapp" })
          }
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift ring-1 ring-black/5 transition-transform active:scale-95"
          aria-label="Chat with us on WhatsApp"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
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
