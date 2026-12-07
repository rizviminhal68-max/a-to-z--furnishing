import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Phone, X, ZoomIn } from "lucide-react";
import Button from "./Button";
import SectionHeading from "./SectionHeading";
import SofaScene from "./SofaScene";
import WhatsAppIcon from "./WhatsAppIcon";
import { galleryItems, site } from "../lib/site";
import { track } from "../lib/analytics";
import { whatsappHref } from "../lib/whatsapp";

function GalleryVisual({ item }) {
  if (item.image) {
    return (
      <img
        src={item.image}
        alt={item.imageAlt || `${item.title} finished sofa work`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    );
  }

  return <SofaScene variant={item.variant} state="after" />;
}

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;
  const activeItem = isOpen ? galleryItems[activeIndex] : null;

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? i : (i - 1 + galleryItems.length) % galleryItems.length,
      ),
    [],
  );
  const next = useCallback(
    () =>
      setActiveIndex((i) => (i === null ? i : (i + 1) % galleryItems.length)),
    [],
  );

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close, prev, next]);

  return (
    <section id="gallery" className="section-y bg-mist">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Work"
          title="Finished Sofa Work Gallery"
          align="center"
          className="mx-auto"
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {galleryItems.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${item.imageAlt || item.title}`}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card transition-shadow duration-300 hover:shadow-lift focus-visible:outline-none"
            >
              <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                <GalleryVisual item={item} />
              </div>

              <span
                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy-950/0 opacity-0 transition-all duration-300 group-hover:bg-navy-950/35 group-hover:opacity-100 group-focus-visible:bg-navy-950/35 group-focus-visible:opacity-100"
                aria-hidden="true"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-navy shadow-lg">
                  <ZoomIn className="h-5 w-5" />
                </span>
              </span>
            </button>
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

      {isOpen ? (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-950/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-white sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-white sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {activeItem.image ? (
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt || `${activeItem.title} finished sofa work`}
                className="max-h-[85vh] w-full object-contain"
              />
            ) : (
              <div className="aspect-[4/3] w-full">
                <SofaScene variant={activeItem.variant} state="after" />
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-white sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-widest text-white/70">
            {activeIndex + 1} / {galleryItems.length}
          </p>
        </div>
      ) : null}
    </section>
  );
}
