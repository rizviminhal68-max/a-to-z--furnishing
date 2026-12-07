import { useEffect, useState } from "react";
import { MapPin, Menu, Phone, X } from "lucide-react";
import Button from "./Button";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { navLinks, site } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

export default function Header() {
  const [open, setOpen] = useState(false);
  const waLink = whatsappHref();

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <div className="hidden bg-navy text-slate-300 md:block">
        <div className="container-x flex h-10 items-center justify-between gap-4 text-xs">
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
            <span>
              New Palam Vihar &middot; Dwarka Expressway &middot; Gurugram
            </span>
          </p>
          <a
            href={site.phoneHref}
            onClick={() => track("phone_click", { location: "header_topbar" })}
            className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-orange"
          >
            <Phone className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
            <span className="text-slate-300">Call for enquiries:</span>
            {site.phoneDisplay}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-navy/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-20">
          <Logo />

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-semibold text-navy/80 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-orange after:transition-all after:duration-200 hover:text-navy hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track("whatsapp_click", { location: "header_desktop" })
              }
              className="hidden h-12 w-12 items-center justify-center rounded-xl border border-whatsapp/20 bg-whatsapp/5 text-whatsapp transition-colors hover:bg-whatsapp/10 lg:inline-flex"
              aria-label="Chat with us on WhatsApp"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>

            <a
              href={site.phoneHref}
              onClick={() => track("phone_click", { location: "header" })}
              className="hidden h-12 items-center gap-2.5 rounded-xl bg-orange px-4 text-navy-900 shadow-sm transition-colors hover:bg-orange-600 sm:inline-flex"
              aria-label={`Call now on ${site.phoneDisplay}`}
            >
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
              <span className="flex flex-col items-start leading-none">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">
                  Call now
                </span>
                <span className="mt-1 text-sm font-extrabold tracking-tight">
                  {site.phoneLocal}
                </span>
              </span>
            </a>

            <a
              href={site.phoneHref}
              onClick={() =>
                track("phone_click", { location: "header_mobile_icon" })
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange text-navy-900 sm:hidden"
              aria-label="Call now"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/15 text-navy transition-colors hover:bg-navy-50 lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`${open ? "block" : "hidden"} border-t border-navy/10 bg-white lg:hidden`}
        >
          <nav
            className="container-x flex flex-col py-3"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-navy/5 py-3 text-base font-semibold text-navy last:border-0"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 pb-4">
              <Button
                href={site.phoneHref}
                variant="primary"
                size="sm"
                onClick={() =>
                  track("phone_click", { location: "header_mobile_menu" })
                }
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </Button>
              <Button
                href={waLink}
                variant="whatsapp"
                size="sm"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track("whatsapp_click", { location: "header_mobile_menu" })
                }
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </Button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
