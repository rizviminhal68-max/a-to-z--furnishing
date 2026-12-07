import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Quote, Wrench } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { testimonials } from "../lib/site";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const showPrevious = () =>
    setIndex((value) => (value - 1 + testimonials.length) % testimonials.length);
  const showNext = () => setIndex((value) => (value + 1) % testimonials.length);

  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Customers Say"
          description="We publish genuine, verified customer feedback only. Until verified reviews are available, the cards below remain as clearly marked placeholders."
          align="center"
        />

        <div className="mx-auto mt-10 max-w-3xl sm:mt-12">
          <div className="card relative overflow-hidden p-7 sm:p-10">
            <Quote
              className="absolute right-7 top-7 h-14 w-14 text-orange/15"
              aria-hidden="true"
            />
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-orange-700">
              <span
                className="h-1.5 w-1.5 rounded-full bg-orange"
                aria-hidden="true"
              />
              Awaiting verified review
            </span>

            <div aria-live="polite" className="min-h-[120px] sm:min-h-[110px]">
              <blockquote className="relative mt-5 font-display text-lg font-semibold leading-relaxed text-navy sm:text-2xl">
                &ldquo;{current.text}&rdquo;
              </blockquote>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-navy/10 pt-5 text-sm text-muted">
              <span className="flex items-center gap-1.5">
                <Wrench className="h-4 w-4 text-orange-700" aria-hidden="true" />
                {current.service}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-orange-700" aria-hidden="true" />
                {current.area}
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={showPrevious}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:border-navy/30 hover:bg-navy-50"
              aria-label="Show previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((item, dotIndex) => (
                <button
                  key={item.text}
                  type="button"
                  onClick={() => setIndex(dotIndex)}
                  className={`h-2 rounded-full transition-all ${
                    dotIndex === index
                      ? "w-6 bg-orange"
                      : "w-2 bg-navy/20 hover:bg-navy/40"
                  }`}
                  aria-label={`Show testimonial ${dotIndex + 1}`}
                  aria-current={dotIndex === index ? "true" : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={showNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:border-navy/30 hover:bg-navy-50"
              aria-label="Show next testimonial"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-muted">
            We publish genuine, verified customer feedback only — never invented
            reviews, names or ratings.
          </p>
        </div>
      </div>
    </section>
  );
}
