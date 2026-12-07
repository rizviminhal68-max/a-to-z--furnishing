import { site } from "./site";

export function whatsappHref(message = site.whatsappMessage) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export function serviceEnquiryHref(service) {
  return whatsappHref(
    `Hello, I am looking for ${service.toLowerCase()} services in Gurugram. Please share the details and pricing.`,
  );
}

export function buildEnquiryMessage({
  name,
  phone,
  service,
  location,
  description,
}) {
  return [
    "Hello, I would like to enquire about sofa repair services in Gurugram.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    `Location: ${location}`,
    description ? `Problem: ${description}` : null,
    "",
    "Please share the details and pricing.",
  ]
    .filter(Boolean)
    .join("\n");
}

export function openWhatsApp(url) {
  try {
    const popup = window.open(url, "_blank");
    if (popup) popup.opener = null;
    return Boolean(popup);
  } catch {
    return false;
  }
}
