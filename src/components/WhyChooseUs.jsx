import { MapPin, Phone, ShieldCheck } from "lucide-react";
import Button from "./Button";
import DynamicIcon from "./DynamicIcon";
import WhatsAppIcon from "./WhatsAppIcon";
import { benefits, site } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

export default function WhyChooseUs() {
  return (
    <section id="about" className="section-y bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            Why Choose Us
          </span>
          <h2 className="h2 mt-3">Why Choose Our Sofa Repair Services?</h2>
          <p className="lead mt-4">
            We help homeowners in New Palam Vihar, Dwarka Expressway and nearby
            Gurugram areas repair, refresh and renovate their sofas.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            From worn fabric and flattened cushions to recliner issues and
            wooden frame repairs, we assess your sofa and discuss suitable
            repair options before the work begins.
          </p>

          <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-navy">
            <MapPin className="h-4 w-4 text-orange-700" aria-hidden="true" />
            Local service in New Palam Vihar &amp; nearby Gurugram
          </div>

          <div className="mt-7 rounded-2xl border border-navy/10 bg-mist p-6">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-orange-700">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Personal enquiry support
            </p>
            <p className="mt-3 font-display text-lg font-bold text-navy">
              Have a specific sofa issue in mind?
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Call or WhatsApp us and share your sofa details. We will discuss
              the right repair approach with you.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Button
                href={site.phoneHref}
                size="sm"
                className="w-full sm:w-auto"
                onClick={() =>
                  track("phone_click", { location: "why_choose_us" })
                }
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </Button>
              <Button
                href={whatsappHref()}
                variant="outline"
                size="sm"
                className="w-full sm:w-auto"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track("whatsapp_click", { location: "why_choose_us" })
                }
              >
                <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                <DynamicIcon name={benefit.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold leading-snug text-navy">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
