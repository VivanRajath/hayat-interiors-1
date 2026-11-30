// Content sourced from the current hayatinteriors.com site.

export const site = {
  name: "Hayat Interiors",
  tagline: "Designs That Feel Like Home",
  phone: "+91 98862 76722",
  phoneHref: "tel:+919886276722",
  email: "hello@hayatinteriors.com",
  whatsapp:
    "https://wa.me/919886276722?text=Hi%20Hayat%20Interiors%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.",
  whatsappNumber: "919886276722",
  address:
    "First Floor, 513/C, 4th Block, above Nilambur Furniture, 1st Stage, Telecom Layout, HBR Layout, Bangalore, Karnataka 560043",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hayat+Interiors+HBR+Layout+Bangalore",
  socials: {
    instagram: "https://www.instagram.com/hayatinteriors",
    facebook: "https://www.facebook.com/hayatinteriors",
    linkedin: "https://www.linkedin.com/company/hayatinteriors",
    youtube: "https://www.youtube.com/@hayatinteriors",
  },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Projects", href: "/our-projects" },
  { label: "Design Process", href: "/design-process" },
  { label: "About", href: "/about-hayat-interiors" },
  { label: "Contact", href: "/contact" },
];

export const heroSlides = [
  {
    image: "/hero1.jpg",
    caption:
      "A traditional villa reimagined as a sleek, modern home with better flow and light.",
  },
  {
    image: "/hero2.jpg",
    caption: "Transforming spaces through meticulous, considered design.",
  },
  {
    image: "/hero3.jpg",
    caption: "Marble floors and contemporary furniture in a calm, open apartment.",
  },
];

export const stats = [
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 100, suffix: "+", label: "Projects Completed" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 15, suffix: "+", label: "Team Members" },
];

export const videos = [
  { id: "NExCvcMeFcg", title: "Project Walkthrough" },
  { id: "QnrlSgLXHw8", title: "Project Walkthrough" },
  { id: "wldmqdKIObw", title: "Project Walkthrough" },
  { id: "cslJ9ba7g_Q", title: "Project Walkthrough" },
  { id: "buc1W0X8Aso", title: "3BHK Walkthrough — Purva Atmosphere" },
  { id: "9TSTbZWbQuM", title: "Real Client Testimonial" },
  { id: "pWJGHWunxzo", title: "Minimal, Warm, Luxurious" },
  { id: "UWGEHDpz4BA", title: "Project Showcase" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
  price: string;
  timeline: string;
  features: string[];
};

export const services: Service[] = [
  {
    slug: "residential",
    title: "Residential Interior Design",
    short: "Whole-home transformations",
    description:
      "Complete home transformations that blend modern aesthetics with Indian cultural elements — designed around the way your family lives.",
    image: "/assets/Living.jpg",
    price: "₹18L – ₹35L",
    timeline: "3–6 months",
    features: ["Space planning", "Custom joinery", "Material curation", "3D visualisation"],
  },
  {
    slug: "modular",
    title: "Modular Solutions",
    short: "Kitchens, wardrobes & storage",
    description:
      "Modular kitchens, wardrobes and storage designed for Indian cooking and family storage needs.",
    image: "/home/kitchen.png",
    price: "₹2.5L – ₹8L",
    timeline: "6–10 weeks",
    features: ["Ergonomic kitchens", "Wardrobes", "Premium hardware", "10-year warranty"],
  },
  {
    slug: "luxury-styling",
    title: "Luxury Styling",
    short: "Curated furniture & textiles",
    description:
      "Curated furniture and textile styling that pairs global luxury with Indian craft.",
    image: "/home/luxury-styling.jpg",
    price: "₹5L – ₹15L",
    timeline: "8–12 weeks",
    features: ["Furniture sourcing", "Soft furnishings", "Art & décor", "Styling handover"],
  },
  {
    slug: "renovation",
    title: "Renovation & Restoration",
    short: "Heritage home modernisation",
    description:
      "Modernising heritage homes while keeping their architectural character intact.",
    image: "/renovation.jpeg",
    price: "₹15L – ₹40L",
    timeline: "4–8 months",
    features: ["Structural upgrades", "Heritage detailing", "Modern amenities", "Restoration"],
  },
  {
    slug: "turnkey",
    title: "Turnkey Projects",
    short: "End-to-end delivery",
    description:
      "End-to-end project management for NRI families and busy professionals — one team, one point of contact.",
    image: "/assets/Foyer-Area.jpg",
    price: "₹25L – ₹60L",
    timeline: "4–7 months",
    features: ["Single point of contact", "Live updates", "Vendor management", "Remote approvals"],
  },
  {
    slug: "consultation",
    title: "Consultation Services",
    short: "Expert design guidance",
    description:
      "Professional design guidance for homeowners who want to manage their own projects.",
    image: "/home/consultation.png",
    price: "₹50K – ₹2L",
    timeline: "2–4 weeks",
    features: ["Layout advice", "Mood boards", "Material selection", "Vendor referrals"],
  },
  {
    slug: "ceiling-flooring",
    title: "False Ceiling & Flooring",
    short: "Ceilings & seamless epoxy",
    description: "Designer false ceilings and seamless epoxy flooring for a refined finish.",
    image: "/home/flooring.jpg",
    price: "₹75K – ₹5L",
    timeline: "2–6 weeks",
    features: ["Gypsum & POP ceilings", "Epoxy floors", "Cove lighting", "Acoustic options"],
  },
  {
    slug: "lighting",
    title: "Lighting",
    short: "Specialists & smart lights",
    description: "Layered ambient, task and accent lighting — including smart, app-controlled fixtures.",
    image: "/home/lighting.jpg",
    price: "₹30K – ₹4L",
    timeline: "2–6 weeks",
    features: ["Lighting design", "Smart fixtures", "Scenes & dimming", "Feature lights"],
  },
  {
    slug: "automation",
    title: "Home Automation",
    short: "Smart devices & Alexa",
    description: "Alexa-powered automation for lighting, climate and everyday convenience.",
    image: "/automation-image.png",
    price: "₹25K – ₹3L",
    timeline: "1–4 weeks",
    features: ["Voice control", "Climate control", "Smart switches", "Security integration"],
  },
];

export const testimonials = [
  {
    name: "Priya & Rajesh Sharma",
    location: "Koramangala, Bangalore",
    project: "3BHK Apartment Transformation",
    text: "Hayat Interiors transformed our apartment into a dream home that perfectly balances modern aesthetics with our Indian heritage. The team understood our need for a space that works for our joint family while maintaining contemporary elegance.",
  },
  {
    name: "Arjun Mehta",
    location: "Whitefield, Bangalore",
    project: "Villa Interior Design",
    text: "As an NRI managing this project remotely, I was initially concerned about the process. But Hayat Interiors made it seamless with regular video updates and transparent communication. The final result exceeded our expectations.",
  },
  {
    name: "Ananya & Vikram Reddy",
    location: "Indiranagar, Bangalore",
    project: "Heritage Home Restoration",
    text: "We wanted to preserve the character of our heritage home while making it suitable for modern living. They respected the original architecture, restored traditional elements, and seamlessly integrated modern amenities. Truly exceptional craftsmanship!",
  },
  {
    name: "Meera & Sunil Patel",
    location: "Jayanagar, Bangalore",
    project: "Contemporary Bungalow",
    text: "From concept to completion, Hayat Interiors delivered a beautiful, functional bungalow that fit our family's lifestyle. Their design choices brought in light and warmth while keeping storage and utility in mind.",
  },
  {
    name: "Neha & Rohit Verma",
    location: "HSR Layout, Bangalore",
    project: "Modern Farmhouse",
    text: "We wanted a modern farmhouse feel that still felt cozy. Hayat Interiors nailed the brief — natural textures, a cohesive palette, and clever space planning. The finished home feels effortless and inviting.",
  },
];

export type Project = {
  slug: string;
  title: string;
  location: string;
  type: "Apartment" | "Villa";
  style: string;
  area: string;
  year: number;
  cover: string;
  gallery: string[];
  description: string;
  quote?: { text: string; by: string };
};

export const projects: Project[] = [
  {
    slug: "the-alabaster-home",
    title: "The Alabaster Home",
    location: "Purva Atmosphere, Thanisandra",
    type: "Apartment",
    style: "Contemporary",
    area: "2,800 sq.ft",
    year: 2025,
    cover: "/Alabaster-Home/4.png",
    gallery: ["/Alabaster-Home/4.png", "/Alabaster-Home/5.png", "/Alabaster-Home/6.png", "/Alabaster-Home/7.png"],
    description:
      "The Alabaster Home embraces calm, neutral tones with sculptural millwork and warm natural finishes to create a sophisticated, livable interior.",
    quote: { text: "Our home feels like a calm retreat — sophisticated yet warm.", by: "Puravankara Homeowner" },
  },
  {
    slug: "the-statura-residence",
    title: "The Statura Residence",
    location: "Krishvi Statura, Bangalore",
    type: "Apartment",
    style: "Contemporary",
    area: "2,600 sq.ft",
    year: 2025,
    cover: "/The-Statura-Residence/1.jpg",
    gallery: [
      "/The-Statura-Residence/1.jpg",
      "/The-Statura-Residence/2.jpg",
      "/The-Statura-Residence/3.jpg",
      "/The-Statura-Residence/4.jpg",
    ],
    description:
      "A refined material palette with practical, family-friendly planning. Custom joinery, layered lighting, and a restrained colour palette give every room a calm, contemporary feel.",
    quote: { text: "Hayat Interiors gave our home a look that feels both modern and inviting.", by: "Krishvi Statura Homeowner" },
  },
  {
    slug: "the-willow-residence",
    title: "The Willow Residence",
    location: "Purva Atmosphere, Thanisandra",
    type: "Apartment",
    style: "Contemporary",
    area: "2,800 sq.ft",
    year: 2025,
    cover: "/The-Willow-Residence/willow_0.jpg",
    gallery: [
      "/The-Willow-Residence/willow_0.jpg",
      "/The-Willow-Residence/willow_1.jpeg",
      "/The-Willow-Residence/willow_10.jpeg",
      "/The-Willow-Residence/willow_11.jpeg",
    ],
    description:
      "A warmer, nature-inspired approach — soft wood tones, woven textures, and gentle lighting come together for a relaxed, contemporary home.",
  },
  {
    slug: "serene-sanctuary-villa",
    title: "Serene Sanctuary Villa",
    location: "Whitefield, Bangalore",
    type: "Villa",
    style: "Contemporary",
    area: "3,500 sq.ft",
    year: 2025,
    cover: "/serene/1.png",
    gallery: ["/serene/1.png", "/serene/2.png"],
    description:
      "A contemporary villa blending modern design principles with timeless Indian craftsmanship, featuring custom woodwork and natural materials.",
  },
  {
    slug: "modern-minimalist-apartment",
    title: "Modern Minimalist Apartment",
    location: "Hebbal, Bangalore",
    type: "Apartment",
    style: "Minimalist",
    area: "2,100 sq.ft",
    year: 2025,
    cover: "/modern-minimalistic/1.jpg",
    gallery: ["/modern-minimalistic/1.jpg", "/modern-minimalistic/2.jpg"],
    description:
      "Designed for a tech professional, with smart home integration, modular furniture and distinct zones for work, rest and family.",
  },
  {
    slug: "eco-conscious-apartment",
    title: "Eco-Conscious Apartment",
    location: "Sarjapur, Bangalore",
    type: "Apartment",
    style: "Minimalist",
    area: "1,600 sq.ft",
    year: 2025,
    cover: "/eco-cons/1.png",
    gallery: ["/eco-cons/1.png", "/eco-cons/2.png"],
    description:
      "Sustainable luxury — recycled wood flooring, low-VOC paints, energy-efficient systems and biophilic design throughout.",
  },
];

export const brands = [
  { name: "Century Plyboards", logo: "/brands/Century_Plyboards.svg.png" },
  { name: "Greenply", logo: "/brands/Greenply_logo.svg.png" },
  { name: "Saint-Gobain", logo: "/brands/Saint-Gobain.png" },
  { name: "Asian Paints", logo: "/brands/asianpaints.png" },
  { name: "Häfele", logo: "/brands/hafele.png" },
  { name: "Hettich", logo: "/brands/hettich.svg" },
  { name: "Kridha", logo: "/brands/kridha.jpg" },
  { name: "Merino", logo: "/brands/merino.png" },
  { name: "Philips", logo: "/brands/philips.png" },
];

export const phases = [
  {
    n: "01",
    title: "Discovery & Consultation",
    duration: "1–2 weeks",
    text: "We understand your lifestyle, budget and inspiration. Deliverables: project brief, site analysis, budget framework, timeline and mood boards.",
  },
  {
    n: "02",
    title: "Design Concept Development",
    duration: "2–3 weeks",
    text: "Layouts, material palettes and 3D visualisations that bring the concept to life before a single panel is cut.",
  },
  {
    n: "03",
    title: "Design Refinement",
    duration: "2–3 weeks",
    text: "We iterate with you on every detail — finishes, fittings and joinery — until the design is signed off.",
  },
  {
    n: "04",
    title: "Procurement & Fabrication",
    duration: "3–6 weeks",
    text: "Materials sourced from trusted partners and furniture crafted in our own carpentry workshop.",
  },
  {
    n: "05",
    title: "Installation & Execution",
    duration: "3–6 weeks",
    text: "On-site execution with quality checkpoints, live site updates and a dedicated project manager.",
  },
  {
    n: "06",
    title: "Styling & Handover",
    duration: "1–2 weeks",
    text: "Final styling, deep cleaning and a walkthrough — your home, ready to live in, with maintenance guides.",
  },
];

export const principles = [
  { title: "Cultural Authenticity", text: "Designs rooted in Indian heritage, expressed with a contemporary voice." },
  { title: "Mindful Luxury", text: "Luxury that is considered, lasting and never excessive." },
  { title: "Functional Beauty", text: "Every beautiful detail also earns its place in daily life." },
  { title: "Sustainable Choices", text: "Responsible materials and energy-efficient solutions." },
  { title: "Collaborative Process", text: "You are part of every decision, from brief to handover." },
  { title: "Timeless Design", text: "Spaces that age gracefully, beyond passing trends." },
];
