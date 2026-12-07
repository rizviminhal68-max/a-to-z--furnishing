import { MapPin, Phone } from "lucide-react";
import Button from "./Button";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";
import { areas, site } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

export default function ServiceAreas() {
  return (
    <section id="areas" className="relative overflow-hidden bg-navy">
      <div
        className="pointer-events-none absolute -left-32 -top-40 h-[420px] w-[420px] rounded-full border border-white/5"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-56 -right-24 h-[520px] w-[520px] rounded-full border border-white/5"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-8 h-[360px] w-[360px] rounded-full border border-orange/10"
        aria-hidden="true"
      />

      <div className="container-x section-y relative grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Service Areas"
            title="Serving New Palam Vihar and Nearby Areas"
            description="Looking for sofa repair near New Palam Vihar or Dwarka Expressway? Contact us to discuss your sofa repair requirements and check service availability in your area."
            light
          />

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              href={site.phoneHref}
              onClick={() => track("phone_click", { location: "service_areas" })}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </Button>
            <Button
              href={whatsappHref()}
              variant="ghost"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track("whatsapp_click", { location: "service_areas" })
              }
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              Check Availability
            </Button>
          </div>

          <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
            <a
              href={site.phoneHref}
              onClick={() =>
                track("phone_click", { location: "service_areas_number" })
              }
              className="font-semibold text-white transition-colors hover:text-orange"
            >
              {site.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-orange">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Areas we serve
          </p>

          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {areas.map((area) => (
              <li
                key={area.name}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-sm ${
                  area.primary
                    ? "border-orange/40 bg-orange/10 font-semibold text-white"
                    : area.nearby
                      ? "border-dashed border-white/15 text-slate-300"
                      : "border-white/10 bg-white/[0.03] text-slate-200"
                }`}
              >
                <span className="flex items-center gap-2">
                  <MapPin
                    className={`h-3.5 w-3.5 shrink-0 ${
                      area.primary ? "text-orange" : "text-slate-400"
                    }`}
                    aria-hidden="true"
                  />
                  {area.name}
                </span>
                {area.primary ? (
                  <span className="rounded-full bg-orange px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-navy-900">
                    Primary
                  </span>
                ) : null}
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-white/10 pt-4 text-sm text-slate-400">
            Your area not listed?{" "}
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track("whatsapp_click", { location: "service_areas_panel" })
              }
              className="font-semibold text-orange underline decoration-orange/40 underline-offset-4 hover:text-orange-400"
            >
              Ask us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
