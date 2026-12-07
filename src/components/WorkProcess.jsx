import { Phone } from "lucide-react";
import Button from "./Button";
import DynamicIcon from "./DynamicIcon";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";
import { processSteps, site } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

export default function WorkProcess() {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Process"
          title="How Our Sofa Repair Process Works"
          description="A straightforward process from your first message to the completed repair, with clear communication at each step."
          align="center"
        />

        <div className="relative mt-12 grid gap-9 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          <div
            className="absolute bottom-0 left-7 top-0 w-px bg-navy/10 lg:hidden"
            aria-hidden="true"
          />
          <div
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-navy/15 lg:block"
            aria-hidden="true"
          />

          {processSteps.map((step, index) => (
            <div
              key={step.title}
              className="relative z-10 flex gap-5 lg:block lg:text-center"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-navy/10 bg-white text-navy shadow-sm ring-8 ring-white lg:mx-auto">
                <DynamicIcon name={step.icon} className="h-6 w-6" />
              </span>
              <div className="lg:mt-5">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-700">
                  Step {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted lg:mx-auto">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={site.phoneHref}
            onClick={() => track("phone_click", { location: "process" })}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Today
          </Button>
          <Button
            href={whatsappHref()}
            variant="outline"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { location: "process" })}
          >
            <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
            Chat on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
