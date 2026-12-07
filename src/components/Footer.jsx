import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { navLinks, services, site, areas } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 pb-28 pt-14 text-slate-400 md:pb-10 lg:pt-16">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1fr] lg:gap-12">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Professional sofa repair, fabric replacement, cushioning,
              reupholstery and renovation services for homes in New Palam Vihar,
              Dwarka Expressway and nearby Gurugram areas.
            </p>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={site.phoneHref}
                  onClick={() =>
                    track("phone_click", { location: "footer" })
                  }
                  className="flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-orange"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                    <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                  </span>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    track("whatsapp_click", { location: "footer" })
                  }
                  className="flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-[#25D366]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  </span>
                  WhatsApp Enquiry
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5">
                  <MapPin className="h-4 w-4 text-orange" aria-hidden="true" />
                </span>
                <span className="pt-1.5">
                  {site.address || site.serviceAreaFull}
                </span>
              </li>
              {site.hours ? (
                <li className="flex items-start gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5">
                    <Clock className="h-4 w-4 text-orange" aria-hidden="true" />
                  </span>
                  <span className="pt-1.5">{site.hours}</span>
                </li>
              ) : null}
              {site.email ? (
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-orange"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                      <Mail className="h-4 w-4 text-orange" aria-hidden="true" />
                    </span>
                    {site.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-orange"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-orange"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">
              Service Locations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {areas.map((area) => (
                <li key={area.name} className="flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange/80"
                    aria-hidden="true"
                  />
                  {area.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <p className="text-slate-400">
            Sofa Repair in New Palam Vihar, Dwarka Expressway &amp; Gurugram
          </p>
        </div>
      </div>
    </footer>
  );
}
