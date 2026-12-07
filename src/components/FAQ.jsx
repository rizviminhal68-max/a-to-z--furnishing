import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import Button from "./Button";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";
import { faqs, site } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-y bg-mist">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title="Sofa Repair Questions, Answered"
            description="Practical answers to the questions we hear most often from homeowners in New Palam Vihar and nearby Gurugram areas."
          />

          <div className="mt-8 rounded-2xl bg-navy p-6 text-white shadow-soft">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange">
              Still have a question?
            </p>
            <p className="mt-2 font-display text-xl font-bold">
              Talk to us directly.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Share your sofa type and the issue you are facing. We will help
              you understand the next step.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <Button
                href={site.phoneHref}
                size="sm"
                className="w-full sm:w-auto"
                onClick={() => track("phone_click", { location: "faq" })}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </Button>
              <Button
                href={whatsappHref()}
                variant="ghost"
                size="sm"
                className="w-full sm:w-auto"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { location: "faq" })}
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-navy/10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-b border-navy/10">
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold leading-snug text-navy sm:text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                        isOpen
                          ? "rotate-180 border-orange bg-orange text-navy-900"
                          : "border-navy/15 text-navy"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  hidden={!isOpen}
                  className="pb-5 pr-10 text-sm leading-relaxed text-muted sm:text-[15px]"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
