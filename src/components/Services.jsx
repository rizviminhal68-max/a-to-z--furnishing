import { ArrowRight, Phone } from "lucide-react";
import Button from "./Button";
import DynamicIcon from "./DynamicIcon";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";
import { services, site } from "../lib/site";
import { track } from "../lib/analytics";
import { serviceEnquiryHref, whatsappHref } from "../lib/whatsapp";

export default function Services() {
  return (
    <section id="services" className="section-y bg-mist">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete Sofa Repair Solutions in Gurugram"
          description="From a single damaged cushion to a full sofa makeover, explore the repair and upholstery options we offer for homes in New Palam Vihar and nearby areas."
        />

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <article
              key={service.slug}
              className="group relative flex flex-col rounded-2xl border border-navy/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-orange/40 hover:shadow-lift"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-orange">
                  <DynamicIcon name={service.icon} className="h-[22px] w-[22px]" />
                </span>
                <span className="text-xs font-bold tracking-wider text-navy/20">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy">
                {service.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {service.description}
              </p>

              <a
                href={serviceEnquiryHref(service.title)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track("service_enquiry_click", {
                    service: service.title,
                    location: "services_card",
                  })
                }
                className="mt-5 inline-flex items-center gap-1.5 border-t border-navy/10 pt-4 text-sm font-bold text-orange-700 transition-all hover:gap-2.5 hover:text-orange-600"
              >
                Enquire Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-navy p-6 shadow-soft sm:mt-12 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-display text-lg font-bold text-white sm:text-xl">
              Not sure which service your sofa needs?
            </p>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-slate-300">
              Share your sofa type and the problem you are facing. We will help
              you identify the right repair option.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <Button
              href={site.phoneHref}
              size="sm"
              className="w-full sm:w-auto"
              onClick={() =>
                track("phone_click", { location: "services_help_panel" })
              }
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </Button>
            <Button
              href={whatsappHref()}
              variant="whatsapp"
              size="sm"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
              onClick={() =>
                track("whatsapp_click", { location: "services_help_panel" })
              }
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
