import { ArrowRight, MapPin, Phone } from "lucide-react";
import Button from "./Button";
import WhatsAppIcon from "./WhatsAppIcon";
import { site } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="h-1 w-full bg-orange" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange/10"
        aria-hidden="true"
      />

      <div className="container-x section-y relative">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow justify-center text-orange-400">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            Ready to restore your sofa?
            <span className="h-px w-6 bg-current" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-[2rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Give Your Old Sofa a Fresh New Look!
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Looking for reliable sofa repair services in Gurugram? Contact us
            today to discuss your requirements.
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              href={site.phoneHref}
              size="lg"
              onClick={() => track("phone_click", { location: "final_cta" })}
            >
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
              CALL NOW
            </Button>
            <Button
              href={whatsappHref()}
              variant="whatsapp"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { location: "final_cta" })}
            >
              <WhatsAppIcon className="h-5 w-5" />
              WHATSAPP US
            </Button>
            <Button href="#contact" variant="ghost" size="lg">
              GET FREE QUOTE
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 text-sm text-slate-400 sm:flex-row sm:gap-6">
            <a
              href={site.phoneHref}
              onClick={() =>
                track("phone_click", { location: "final_cta_number" })
              }
              className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-orange"
            >
              <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
            <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
              New Palam Vihar &middot; Dwarka Expressway &middot; Gurugram
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
