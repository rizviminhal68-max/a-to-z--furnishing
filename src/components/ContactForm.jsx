import { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import Button from "./Button";
import SectionHeading from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";
import { serviceOptions, site } from "../lib/site";
import { track } from "../lib/analytics";
import {
  buildEnquiryMessage,
  openWhatsApp,
  whatsappHref,
} from "../lib/whatsapp";
import { normalizeIndianMobile, validateEnquiry } from "../lib/validation";

const initialValues = {
  name: "",
  phone: "",
  service: "",
  location: "",
  description: "",
  company: "",
};

const baseInput =
  "w-full rounded-xl border bg-white px-3.5 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-muted/60 focus:border-orange focus:ring-2 focus:ring-orange/20";

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle" });
  const [submittedName, setSubmittedName] = useState("");
  const startedRef = useRef(false);
  const fallbackUrlRef = useRef("");
  const fallbackTrackedRef = useRef(false);

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    track("quote_form_start", { location: "contact_form" });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));

    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        return next;
      });
    }

    if (status.type !== "idle" && status.type !== "sending") {
      setStatus({ type: "idle" });
    }
  };

  const handleFallbackClick = (method) => {
    track("whatsapp_click", { location: "quote_form_fallback" });
    if (method !== "whatsapp_handoff" && !fallbackTrackedRef.current) {
      fallbackTrackedRef.current = true;
      track("quote_form_submit", {
        method,
        service: values.service,
        area: values.location,
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    markStarted();

    if (values.company) {
      return;
    }

    const nextErrors = validateEnquiry(values, serviceOptions);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: "idle" });
      const firstKey = ["name", "phone", "service", "location"].find(
        (key) => nextErrors[key],
      );
      if (firstKey) {
        document.getElementById(`field-${firstKey}`)?.focus();
      }
      return;
    }

    const localPhone = normalizeIndianMobile(values.phone);
    const payload = {
      name: values.name.trim(),
      phone: localPhone,
      service: values.service,
      location: values.location.trim(),
      description: values.description.trim(),
    };
    const waMessage = buildEnquiryMessage(payload);
    const waUrl = whatsappHref(waMessage);
    fallbackUrlRef.current = waUrl;
    fallbackTrackedRef.current = false;

    if (site.formEndpoint) {
      setStatus({ type: "sending" });
      try {
        const body = {
          ...payload,
          source: "Website enquiry form",
          page: window.location.href,
          submittedAt: new Date().toISOString(),
        };
        if (site.formAccessKey) {
          body.access_key = site.formAccessKey;
        }

        const response = await fetch(site.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(body),
        });

        let data = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }

        const wasRejected =
          !response.ok || data?.success === false || data?.ok === false;
        if (wasRejected) {
          throw new Error(
            typeof data?.message === "string" && data.message.trim()
              ? data.message
              : "We could not send your enquiry right now. Please try again.",
          );
        }

        setSubmittedName(payload.name);
        setStatus({ type: "success" });
        track("quote_form_submit", {
          method: "form",
          service: payload.service,
          area: payload.location,
        });
        setValues(initialValues);
        setErrors({});
      } catch (error) {
        setStatus({
          type: "error",
          message:
            error instanceof Error && error.message
              ? error.message
              : "We could not send your enquiry right now. Please try again.",
        });
      }
      return;
    }

    const opened = openWhatsApp(waUrl);
    setStatus({ type: "handoff", opened });
    track("quote_form_submit", {
      method: "whatsapp",
      service: payload.service,
      area: payload.location,
    });
  };

  return (
    <section id="contact" className="section-y bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Get a Free Quote"
          title="Tell Us About Your Sofa Repair Requirement"
          description="Share a few details and we will discuss the right repair options for your sofa. Prefer to speak? Call or WhatsApp us directly."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="card p-6 sm:p-8 lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              onFocus={markStarted}
              noValidate
              aria-label="Sofa repair enquiry form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="field-name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-navy/70"
                  >
                    Customer Name <span className="text-orange-700">*</span>
                  </label>
                  <input
                    id="field-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "error-name" : undefined}
                    className={`${baseInput} h-12 ${
                      errors.name ? "border-red-400" : "border-navy/15"
                    }`}
                  />
                  {errors.name ? (
                    <p id="error-name" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-phone"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-navy/70"
                  >
                    Phone Number <span className="text-orange-700">*</span>
                  </label>
                  <input
                    id="field-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "error-phone" : undefined}
                    className={`${baseInput} h-12 ${
                      errors.phone ? "border-red-400" : "border-navy/15"
                    }`}
                  />
                  {errors.phone ? (
                    <p id="error-phone" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-service"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-navy/70"
                  >
                    Required Service <span className="text-orange-700">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="field-service"
                      name="service"
                      value={values.service}
                      onChange={handleChange}
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={
                        errors.service ? "error-service" : undefined
                      }
                      className={`${baseInput} h-12 appearance-none pr-10 ${
                        values.service ? "text-ink" : "text-muted/80"
                      } ${errors.service ? "border-red-400" : "border-navy/15"}`}
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                      aria-hidden="true"
                    />
                  </div>
                  {errors.service ? (
                    <p
                      id="error-service"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.service}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="field-location"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-navy/70"
                  >
                    Location / Area <span className="text-orange-700">*</span>
                  </label>
                  <input
                    id="field-location"
                    name="location"
                    type="text"
                    autoComplete="address-level2"
                    value={values.location}
                    onChange={handleChange}
                    placeholder="e.g. New Palam Vihar, Sector 23"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={
                      errors.location ? "error-location" : undefined
                    }
                    className={`${baseInput} h-12 ${
                      errors.location ? "border-red-400" : "border-navy/15"
                    }`}
                  />
                  {errors.location ? (
                    <p
                      id="error-location"
                      className="mt-1.5 text-xs font-medium text-red-600"
                    >
                      {errors.location}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="field-description"
                    className="mb-1.5 flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-[0.12em] text-navy/70"
                  >
                    <span>Brief Description of Problem</span>
                    <span className="text-[10px] font-medium normal-case tracking-normal text-muted">
                      Optional
                    </span>
                  </label>
                  <textarea
                    id="field-description"
                    name="description"
                    rows={4}
                    maxLength={600}
                    value={values.description}
                    onChange={handleChange}
                    placeholder="Tell us about your sofa and the issue, e.g. 3-seater fabric sofa with sagging cushions."
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description ? "error-description" : undefined
                    }
                    className={`${baseInput} resize-y py-3 ${
                      errors.description ? "border-red-400" : "border-navy/15"
                    }`}
                  />
                  <div className="mt-1.5 flex items-start justify-between gap-3">
                    {errors.description ? (
                      <p
                        id="error-description"
                        className="text-xs font-medium text-red-600"
                      >
                        {errors.description}
                      </p>
                    ) : (
                      <span />
                    )}
                    <span className="text-[10px] text-muted">
                      {values.description.length}/600
                    </span>
                  </div>
                </div>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="field-company">Company</label>
                <input
                  id="field-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.company}
                  onChange={handleChange}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="mt-6 w-full"
                disabled={status.type === "sending"}
              >
                {status.type === "sending" ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" aria-hidden="true" />
                    GET A FREE QUOTE
                  </>
                )}
              </Button>

              <p className="mt-3 text-center text-xs leading-relaxed text-muted">
                By submitting, you agree to be contacted about your sofa repair
                enquiry. Your details are used only to respond to your enquiry.
              </p>

              {status.type === "success" ? (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4"
                >
                  <p className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    Enquiry sent successfully
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-emerald-900/80">
                    Thank you, {submittedName}. We have received your details
                    and will contact you to discuss your sofa repair
                    requirement.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                      href={site.phoneHref}
                      size="sm"
                      onClick={() =>
                        track("phone_click", {
                          location: "quote_form_success",
                        })
                      }
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call Now
                    </Button>
                    <Button
                      href={whatsappHref()}
                      variant="outline"
                      size="sm"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        track("whatsapp_click", {
                          location: "quote_form_success",
                        })
                      }
                    >
                      <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                      WhatsApp
                    </Button>
                  </div>
                </div>
              ) : null}

              {status.type === "handoff" ? (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-navy/15 bg-mist p-4"
                >
                  <p className="flex items-center gap-2 text-sm font-bold text-navy">
                    <WhatsAppIcon className="h-5 w-5 text-whatsapp" />
                    Your enquiry is ready in WhatsApp
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {status.opened
                      ? "WhatsApp opened in a new tab with your details. Press send to deliver your enquiry."
                      : "Please tap the button below to open WhatsApp with your details, then press send."}
                  </p>
                  <p className="mt-1 text-xs text-muted/80">
                    We only receive your enquiry after you press send in
                    WhatsApp.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                      href={fallbackUrlRef.current}
                      variant="whatsapp"
                      size="sm"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        handleFallbackClick("whatsapp_handoff")
                      }
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Open WhatsApp
                    </Button>
                    <Button
                      href={site.phoneHref}
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        track("phone_click", { location: "quote_form_handoff" })
                      }
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call Instead
                    </Button>
                  </div>
                </div>
              ) : null}

              {status.type === "error" ? (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4"
                >
                  <p className="flex items-center gap-2 text-sm font-bold text-red-700">
                    <AlertCircle className="h-5 w-5" aria-hidden="true" />
                    We could not send your enquiry
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-red-800/90">
                    {status.message} Your details have not been submitted yet.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button
                      href={fallbackUrlRef.current}
                      variant="whatsapp"
                      size="sm"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        handleFallbackClick("whatsapp_error_fallback")
                      }
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Send on WhatsApp
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setStatus({ type: "idle" })}
                    >
                      Try Again
                    </Button>
                  </div>
                </div>
              ) : null}
            </form>
          </div>

          <aside className="flex flex-col gap-5 lg:col-span-2">
            <div className="rounded-2xl bg-navy p-6 text-white shadow-soft sm:p-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange">
                Direct Contact
              </p>
              <p className="mt-2 font-display text-xl font-bold">
                Prefer to talk directly?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Call or WhatsApp us with your sofa type and the issue. It is the
                quickest way to discuss your requirement.
              </p>

              <a
                href={site.phoneHref}
                onClick={() =>
                  track("phone_click", { location: "contact_aside" })
                }
                className="mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.08]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange text-navy-900">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    Call now
                  </span>
                  <span className="mt-0.5 block text-lg font-bold text-white">
                    {site.phoneDisplay}
                  </span>
                </span>
              </a>

              <Button
                href={whatsappHref()}
                variant="whatsapp"
                className="mt-3 w-full"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track("whatsapp_click", { location: "contact_aside" })
                }
              >
                <WhatsAppIcon className="h-5 w-5" />
                Chat on WhatsApp
              </Button>

              <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-slate-300">
                <p className="flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                    aria-hidden="true"
                  />
                  {site.address || site.serviceAreaFull}
                </p>
                {site.hours ? (
                  <p className="flex items-start gap-2">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                      aria-hidden="true"
                    />
                    {site.hours}
                  </p>
                ) : null}
                {site.email ? (
                  <p className="flex items-start gap-2">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${site.email}`}
                      className="break-all font-semibold text-white hover:text-orange"
                    >
                      {site.email}
                    </a>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-mist p-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-navy">
                <ShieldCheck className="h-4 w-4 text-orange-700" aria-hidden="true" />
                Helpful details to share
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li className="flex gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-orange-700"
                    aria-hidden="true"
                  />
                  Sofa type — 3-seater, L-shaped, recliner or other
                </li>
                <li className="flex gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-orange-700"
                    aria-hidden="true"
                  />
                  The service you need or the problem you see
                </li>
                <li className="flex gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-orange-700"
                    aria-hidden="true"
                  />
                  Your area in Gurugram
                </li>
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-muted/80">
                You can also share sofa photos on WhatsApp to help us understand
                the requirement.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
