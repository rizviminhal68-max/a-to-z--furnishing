import { MapPin, Phone } from "lucide-react";
import BeforeAfter from "./BeforeAfter";
import Button from "./Button";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";
import { galleryItems, site } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

export default function BeforeAfterGallery() {
  return (
    <section id="gallery" className="section-y bg-mist">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Before & After"
            title="See the Difference Professional Sofa Repair Makes"
            description="Compare the difference a considered repair or reupholstery can make to the look and comfort of a sofa."
          />
          <p className="max-w-xs text-sm leading-relaxed text-muted sm:text-right">
            Placeholder visuals are shown below and will be replaced with
            genuine project photos.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-2xl border border-navy/10 bg-white p-3 shadow-card"
            >
              <BeforeAfter
                before={item.beforeImage}
                after={item.afterImage}
                beforeAlt={item.beforeAlt}
                afterAlt={item.afterAlt}
                variant={item.variant}
                className="aspect-[4/3] rounded-xl"
              />
              <div className="flex items-start justify-between gap-3 px-2 pt-4">
                <div>
                  <h3 className="font-display text-base font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                    <MapPin className="h-3 w-3 text-orange-700" aria-hidden="true" />
                    {item.location}
                  </p>
                </div>
                <span className="rounded-full bg-orange-50 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-orange-700">
                  Placeholder
                </span>
              </div>
              <p className="px-2 pb-1 pt-2 text-[11px] leading-relaxed text-muted/80">
                Sample visual — actual project photo to be added.
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-display text-lg font-bold text-navy sm:text-xl">
              Want a fresh new look for your sofa?
            </p>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
              Send us a few details about your sofa and we will discuss the
              repair, fabric and cushioning options available.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <Button
              href={site.phoneHref}
              size="sm"
              className="w-full sm:w-auto"
              onClick={() => track("phone_click", { location: "gallery" })}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </Button>
            <Button
              href={whatsappHref()}
              variant="whatsapp"
              size="sm"
              className="w-full sm:w-auto"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { location: "gallery" })}
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </Button>
            <Button
              href="#contact"
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
            >
              Get Free Quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
