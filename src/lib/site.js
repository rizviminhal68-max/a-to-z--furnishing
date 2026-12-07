// Central business configuration. Update these details without touching the UI.
export const site = {
  name: "A to Z Furnishing",
  tagline: "Sofa Repair & Upholstery",
  // Phone: shown to visitors / used in tel: links
  phoneDisplay: "+91 80775 71617",
  phoneLocal: "80775 71617",
  phoneHref: "tel:+918077571617",
  // WhatsApp: country code + number, digits only
  whatsappNumber: "918077571617",
  whatsappMessage:
    "Hello, I am looking for sofa repair services in Gurugram. Please share the details and pricing.",
  city: "Gurugram",
  region: "Haryana",
  country: "India",
  serviceAreaShort: "New Palam Vihar & nearby Gurugram",
  serviceAreaFull: "New Palam Vihar, Dwarka Expressway, Gurugram, Haryana",
  // Add these only once verified. Leave empty to hide them on the website.
  address: "",
  email: "",
  hours: "",
  mapsUrl: "",
  // Add your deployed domain here and in index.html, robots.txt and sitemap.xml.
  website: "https://your-domain.com/",
  // Optional form backend (see .env.example). Leave empty for WhatsApp fallback.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || "",
  formAccessKey: import.meta.env.VITE_FORM_ACCESS_KEY || "",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const valuePoints = [
  "Quality Sofa Repair Solutions",
  "Multiple Fabric & Design Options",
  "Convenient Enquiry & Booking",
];

export const trustItems = [
  {
    title: "Professional Sofa Repair",
    icon: "wrench",
  },
  {
    title: "Quality Materials",
    icon: "shield",
  },
  {
    title: "Multiple Repair Solutions",
    icon: "layers",
  },
  {
    title: "Local Gurugram Service",
    icon: "pin",
  },
];

export const services = [
  {
    slug: "sofa-repair",
    title: "Sofa Repair",
    icon: "wrench",
    description:
      "Repair sagging seats, worn upholstery and frame issues to bring comfort and structure back to your sofa.",
  },
  {
    slug: "sofa-fabric-replacement",
    title: "Sofa Fabric Replacement",
    icon: "swatches",
    description:
      "Replace old or damaged sofa fabric with a fresh material that suits your interiors and everyday use.",
  },
  {
    slug: "sofa-cushion-replacement",
    title: "Sofa Cushion Replacement",
    icon: "armchair",
    description:
      "Restore comfort with replacement seat and back cushions that fit your sofa and preferred firmness.",
  },
  {
    slug: "sofa-foam-replacement",
    title: "Sofa Foam Replacement",
    icon: "layers",
    description:
      "Upgrade flattened, tired foam with suitable foam for better support and a more comfortable seat.",
  },
  {
    slug: "sofa-reupholstery",
    title: "Sofa Reupholstery",
    icon: "scissors",
    description:
      "Full sofa reupholstery for a complete visual refresh, including fabric selection and careful fitting.",
  },
  {
    slug: "recliner-repair",
    title: "Recliner Repair",
    icon: "recliner",
    description:
      "Repair recliner mechanisms, seating support and upholstery so your recliner works smoothly again.",
  },
  {
    slug: "sofa-renovation",
    title: "Sofa Renovation",
    icon: "sparkles",
    description:
      "Give an older sofa a complete makeover with new fabric, foam, cushioning and finishing touches.",
  },
  {
    slug: "sofa-polishing-frame-repair",
    title: "Sofa Polishing / Wooden Frame Repair",
    icon: "hammer",
    description:
      "Repair and polish wooden sofa frames and visible woodwork to improve strength and appearance.",
  },
];

export const benefits = [
  {
    title: "Convenient Local Service",
    icon: "pin",
    description:
      "Based in New Palam Vihar and serving nearby Gurugram areas, so arranging your sofa repair is simple.",
  },
  {
    title: "Multiple Sofa Repair Solutions",
    icon: "wrench",
    description:
      "From fabric and cushion replacement to reupholstery and recliner repair, discuss your requirement in one place.",
  },
  {
    title: "Fabric and Material Options",
    icon: "swatches",
    description:
      "Choose from a range of fabric and foam options based on your budget, comfort and interior style.",
  },
  {
    title: "Attention to Repair Quality",
    icon: "badge",
    description:
      "We focus on careful fitting, neat finishing and the details that make a visible difference.",
  },
  {
    title: "Personalised Enquiry Support",
    icon: "heart",
    description:
      "Share your sofa type and issue, and we will help you understand the right repair approach and estimate.",
  },
  {
    title: "Solutions for Different Sofa Types",
    icon: "sofa",
    description:
      "Fabric, corner, L-shaped, recliner and standard sofas can be assessed for suitable repair options.",
  },
];

// Final work photos. Images live in public/images/gallery/. To swap a photo,
// replace the file or update its image path below.
export const galleryItems = [
  {
    title: "Three-Seater Sofa Refresh",
    location: "New Palam Vihar",
    service: "Fabric Replacement",
    variant: "three-seater",
    image: "/images/gallery/gallery-1.jpg",
    imageAlt:
      "Completed three-seater sofa fabric replacement in New Palam Vihar",
  },
  {
    title: "L-Shaped Corner Sofa Renovation",
    location: "Dwarka Expressway",
    service: "Reupholstery",
    variant: "l-shape",
    image: "/images/gallery/gallery-2.jpg",
    imageAlt:
      "Completed L-shaped corner sofa reupholstery near Dwarka Expressway",
  },
  {
    title: "Recliner Sofa Restoration",
    location: "Palam Vihar",
    service: "Recliner Repair",
    variant: "recliner",
    image: "/images/gallery/gallery-3.jpg",
    imageAlt: "Completed recliner sofa restoration in Palam Vihar",
  },
  {
    title: "Classic Sofa Reupholstery",
    location: "Sector 21, Gurugram",
    service: "Reupholstery",
    variant: "three-seater",
    image: "/images/gallery/gallery-4.jpg",
    imageAlt: "Completed classic sofa reupholstery in Sector 21, Gurugram",
  },
  {
    title: "Corner Sofa Fabric Replacement",
    location: "Sector 22, Gurugram",
    service: "Fabric Replacement",
    variant: "l-shape",
    image: "/images/gallery/gallery-5.jpg",
    imageAlt: "Completed corner sofa fabric replacement in Sector 22, Gurugram",
  },
  {
    title: "Recliner Mechanism Repair",
    location: "Sector 23, Gurugram",
    service: "Recliner Repair",
    variant: "recliner",
    image: "/images/gallery/gallery-6.jpg",
    imageAlt: "Completed recliner mechanism repair in Sector 23, Gurugram",
  },
  {
    title: "Sofa Foam Replacement",
    location: "New Palam Vihar",
    service: "Foam Replacement",
    variant: "three-seater",
    image: "/images/gallery/gallery-7.jpg",
    imageAlt: "Completed sofa foam replacement in New Palam Vihar",
  },
  {
    title: "L-Shaped Sofa Reupholstery",
    location: "Dwarka Expressway",
    service: "Reupholstery",
    variant: "l-shape",
    image: "/images/gallery/gallery-8.jpg",
    imageAlt: "Completed L-shaped sofa reupholstery near Dwarka Expressway",
  },
  {
    title: "Recliner Upholstery Makeover",
    location: "Palam Vihar",
    service: "Reupholstery",
    variant: "recliner",
    image: "/images/gallery/gallery-9.jpg",
    imageAlt: "Completed recliner upholstery makeover in Palam Vihar",
  },
  {
    title: "Sofa Cushion Replacement",
    location: "Sector 21, Gurugram",
    service: "Cushion Replacement",
    variant: "three-seater",
    image: "/images/gallery/gallery-10.jpg",
    imageAlt: "Completed sofa cushion replacement in Sector 21, Gurugram",
  },
  {
    title: "Corner Sofa Renovation",
    location: "Sector 22, Gurugram",
    service: "Sofa Renovation",
    variant: "l-shape",
    image: "/images/gallery/gallery-11.jpg",
    imageAlt: "Completed corner sofa renovation in Sector 22, Gurugram",
  },
  {
    title: "Recliner Sofa Refresh",
    location: "Sector 23, Gurugram",
    service: "Recliner Repair",
    variant: "recliner",
    image: "/images/gallery/gallery-12.jpg",
    imageAlt: "Completed recliner sofa refresh in Sector 23, Gurugram",
  },
];

export const processSteps = [
  {
    title: "Contact Us",
    icon: "phone",
    description:
      "Call, WhatsApp or send the enquiry form with your basic details.",
  },
  {
    title: "Discuss Your Requirements",
    icon: "message",
    description:
      "Tell us about your sofa type, its condition and the service you need.",
  },
  {
    title: "Get Your Repair Estimate",
    icon: "receipt",
    description:
      "We discuss the scope of work and share a quotation based on your requirement.",
  },
  {
    title: "Proceed With Your Sofa Repair",
    icon: "sofa",
    description:
      "Approve the estimate and schedule your sofa repair at a convenient time.",
  },
];

export const areas = [
  { name: "New Palam Vihar", primary: true },
  { name: "Dwarka Expressway" },
  { name: "Palam Vihar" },
  { name: "Sector 21, Gurugram" },
  { name: "Sector 22, Gurugram" },
  { name: "Sector 23, Gurugram" },
  { name: "Nearby Gurugram locations", nearby: true },
];

// Replace these placeholders with genuine, verified customer feedback before launch.
// Never publish invented names, ratings or reviews.
export const testimonials = [
  {
    text: "This space is reserved for a verified customer review about our sofa repair service.",
    service: "Sofa Repair",
    area: "New Palam Vihar",
  },
  {
    text: "This space is reserved for a verified customer review about our sofa fabric and cushion replacement service.",
    service: "Fabric & Cushion Replacement",
    area: "Dwarka Expressway",
  },
  {
    text: "This space is reserved for a verified customer review about our sofa renovation and recliner repair service.",
    service: "Sofa Renovation",
    area: "Palam Vihar",
  },
];

export const faqs = [
  {
    question: "Do you provide sofa repair services in New Palam Vihar?",
    answer:
      "Yes, we provide sofa repair services in New Palam Vihar and nearby areas of Gurugram. Contact us with your sofa details and we will confirm availability for your location.",
  },
  {
    question: "What types of sofas can you repair?",
    answer:
      "We handle fabric sofas, corner and L-shaped sofas, recliner sofas and standard 1, 2 and 3-seater sofas, subject to an assessment of the frame, foam and upholstery.",
  },
  {
    question: "Can you replace old sofa fabric?",
    answer:
      "Yes. We offer sofa fabric replacement with a range of fabric options. Share your sofa type and preferred fabric so we can discuss suitable choices and a quotation.",
  },
  {
    question: "Do you provide sofa foam and cushion replacement?",
    answer:
      "Yes, we provide sofa foam and cushion replacement. The right foam density and cushion firmness can be discussed based on your comfort preference and sofa design.",
  },
  {
    question: "Can you repair recliner sofas?",
    answer:
      "We offer recliner sofa repair for common issues such as mechanism problems, sagging cushions and worn upholstery. Contact us with the issue details so we can advise further.",
  },
  {
    question: "How can I get a sofa repair quotation?",
    answer:
      "Call or WhatsApp us with your sofa type, the service you need and your location. You can also use the enquiry form on this page. We will discuss your requirements and share a quotation.",
  },
  {
    question: "How can I contact you for sofa repair services?",
    answer:
      "You can call us at +91 80775 71617, message us on WhatsApp, or submit the enquiry form on this page.",
  },
  {
    question: "Which areas of Gurugram do you serve?",
    answer:
      "We primarily serve New Palam Vihar, Dwarka Expressway, Palam Vihar, Sector 21, Sector 22, Sector 23 and nearby areas of Gurugram. Contact us to confirm service availability for your location.",
  },
];

export const serviceOptions = [
  "Sofa Repair",
  "Sofa Fabric Replacement",
  "Sofa Cushion Replacement",
  "Sofa Foam Replacement",
  "Sofa Reupholstery",
  "Recliner Repair",
  "Sofa Renovation",
  "Other",
];
