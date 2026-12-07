import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import Button from "./Button";
import WhatsAppIcon from "./WhatsAppIcon";
import { site, valuePoints } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

export default function Hero() {
  const waLink = whatsappHref();

  return (
    <section id="home" className="relative overflow-hidden bg-mist">
      <div className="container-x grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-20">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-navy shadow-sm sm:text-[11px]">
            <MapPin className="h-3.5 w-3.5 text-orange-700" aria-hidden="true" />
            Sofa Repair Services in Gurugram
          </span>

          <h1 className="mt-5 text-[2.1rem] font-extrabold leading-[1.06] tracking-tight text-navy sm:text-[2.8rem] lg:text-[3.35rem]">
            Professional Sofa Repair Services in{" "}
            <span className="relative whitespace-nowrap"><span className="relative z-10">New Palam Vihar,</span><span className="absolute inset-x-0 bottom-1 z-0 h-2.5 rounded-sm bg-orange/35 sm:h-3" aria-hidden="true" /></span>{" "}
            Gurugram
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Give your old or damaged sofa a fresh new look with professional
            sofa repair, fabric replacement, cushioning and renovation services.
          </p>

          <ul className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-5">
            {valuePoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm font-semibold text-navy"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-orange-700"
                  aria-hidden="true"
                />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              href={site.phoneHref}
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => track("phone_click", { location: "hero" })}
            >
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
              CALL NOW
            </Button>
            <Button
              href="#contact"
              variant="dark"
              size="lg"
              className="w-full sm:w-auto"
            >
              GET FREE QUOTE
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </Button>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { location: "hero" })}
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl border border-whatsapp/25 bg-whatsapp/5 px-5 text-sm font-bold text-whatsapp transition-colors hover:bg-whatsapp/10 sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp Us
            </a>
          </div>

          <p className="mt-4 text-sm text-muted">
            Share your sofa type and location for a suitable repair estimate.
          </p>

          <a
            href={site.phoneHref}
            onClick={() => track("phone_click", { location: "hero_number" })}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy/80 transition-colors hover:text-navy"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
              <Phone className="h-3.5 w-3.5 text-orange-700" aria-hidden="true" />
            </span>
            Call us: {site.phoneDisplay}
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <div
            className="absolute -right-3 -top-3 hidden h-28 w-28 rounded-[1.5rem] border-2 border-orange/30 sm:block"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-navy-50 shadow-soft sm:rounded-[2rem]">
            <picture>
              <source
                type="image/webp"
                srcSet="/images/hero-800.webp 800w, /images/hero-1200.webp 1200w, /images/hero-1600.webp 1600w"
                sizes="(min-width: 1024px) 46vw, 100vw"
              />
              <img
                src="/images/hero-800.jpg"
                alt="Stylish sofa in a bright living room — professional sofa repair and upholstery services in Gurugram"
                width="800"
                height="1000"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
            </picture>

            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-navy shadow-sm backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-orange-700" aria-hidden="true" />
              Local service &middot; Gurugram
            </span>

            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-lift backdrop-blur sm:left-5 sm:right-auto sm:w-[312px] sm:p-5">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-orange-700">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-orange"
                  aria-hidden="true"
                />
                Need Your Sofa Repaired?
              </p>
              <p className="mt-2 font-display text-lg font-extrabold leading-snug text-navy">
                Get in touch with us today.
              </p>
              <Button
                href={waLink}
                variant="whatsapp"
                size="sm"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 w-full"
                onClick={() =>
                  track("whatsapp_click", { location: "hero_enquiry_card" })
                }
              >
                <WhatsAppIcon className="h-4 w-4" />
                CHAT ON WHATSAPP
              </Button>
              <a
                href={site.phoneHref}
                onClick={() =>
                  track("phone_click", { location: "hero_enquiry_card" })
                }
                className="mt-2 flex h-9 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-navy/80 transition-colors hover:bg-navy-50 hover:text-navy"
              >
                <Phone className="h-4 w-4 text-orange-700" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
