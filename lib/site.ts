export type NavItem = {
  id: string;
  label: string;
};

export type Service = {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: "house" | "buildings" | "armchair" | "paint";
};

export type Project = {
  number: string;
  category: string;
  name: string;
  location: string;
  description: string;
  image: string;
  alt: string;
};

const configuredSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim();

export const siteUrl = /^https?:\/\//.test(configuredSiteUrl)
  ? configuredSiteUrl.replace(/\/$/, "")
  : "http://localhost:3000";

export const absoluteUrl = (path: string) =>
  `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

const configuredWhatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
  /\D/g,
  "",
);

export const site = {
  name: "Avenir Build & Design",
  shortName: "Avenir",
  tagline: "Thoughtfully designed. Beautifully built.",
  brandLine: "Built around your vision.",
  category: "Construction and interior design",
  location: "Chennai, Tamil Nadu, India",
  locality: "Chennai, Tamil Nadu",
  email: "hello@avenirbuild.example",
  phoneDisplay: "+91 98765 43210",
  whatsappDisplay: "+91 98765 43210",
  whatsappNumber:
    configuredWhatsapp.length >= 8 ? configuredWhatsapp : "919876543210",
  hours: "Monday to Saturday, 9:00 AM to 6:00 PM",
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",
  description:
    "Avenir Build & Design is a fictional construction and interior design studio in Chennai, created as a portfolio demonstration. The practice focuses on thoughtful planning, refined interiors and quality craftsmanship.",
  shortDescription:
    "A construction and interior design studio shaped around thoughtful planning, refined interiors and quality craftsmanship.",
};

export const contact = {
  emailHref: `mailto:${site.email}`,
  phoneHref: `tel:+${site.phoneDisplay.replace(/\D/g, "")}`,
  whatsappHref: `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    "Hello Avenir, I would like to discuss a project.",
  )}`,
};

export const formspreeEndpoint = (
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? ""
).trim();

export const isFormspreeConfigured =
  /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(formspreeEndpoint) &&
  !formspreeEndpoint.includes("YOUR_FORM_ID");

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "process", label: "Process" },
  { id: "faq", label: "FAQ" },
];

export const hero = {
  eyebrow: "Construction and interior design",
  headlineLines: ["Spaces designed", "with purpose.", "Built to last."],
  headline: "Spaces designed with purpose. Built to last.",
  description:
    "From architectural planning to refined interiors, we bring thoughtful design and practical construction together to create spaces that feel right.",
  cta: "Request a project consultation",
  proof: "Residential and commercial project solutions.",
  image: "/images/hero-courtyard-residence.jpg",
  alt: "A contemporary residence at dusk with warm interior light and a mature tree in the foreground.",
  imageLabel: "Concept study 01",
  imageTitle: "The Courtyard Residence",
  imageLocation: "Chennai, Tamil Nadu",
};

export const about = {
  eyebrow: "About the studio",
  heading: "Building spaces around the way you live.",
  lead:
    "We believe every successful space begins with understanding how people live, work and interact with their surroundings. Our approach combines considered design with practical execution.",
  body:
    "The studio works across residential and commercial projects, from early planning and material direction to the details that shape how a space feels every day.",
};

export const benefits = [
  {
    title: "Thoughtful space planning",
    description:
      "Every project starts with understanding the space, the requirements and the outcome you have in mind.",
  },
  {
    title: "Design at the centre",
    description:
      "Design decisions are considered alongside how the space will be built and used.",
  },
  {
    title: "Practical material selection",
    description:
      "Materials are chosen for how they look, how they age and how they suit the way you live.",
  },
  {
    title: "Attention to detail",
    description:
      "The smaller junctions, finishes and transitions receive the same care as the larger moves.",
  },
];

export const tagline = {
  eyebrow: "Our point of view",
  lines: ["Every space begins with an idea.", "We bring that idea into form."],
};

export const services: Service[] = [
  {
    number: "01",
    title: "Residential construction",
    description:
      "Comfortable, functional homes shaped by careful planning, durable materials and architectural detail.",
    image: "/images/service-residential.jpg",
    alt: "A two storey home with warm timber cladding and white render, set against a green landscape.",
    icon: "house",
  },
  {
    number: "02",
    title: "Commercial construction",
    description:
      "Practical and welcoming environments for offices, retail spaces and businesses.",
    image: "/images/service-commercial.jpg",
    alt: "A contemporary office interior with glass partitions and shared work areas.",
    icon: "buildings",
  },
  {
    number: "03",
    title: "Interior design",
    description:
      "Materials, lighting, furniture and spatial planning brought together into a cohesive interior.",
    image: "/images/service-interior.jpg",
    alt: "A bright living room with a grey sofa, wooden tables and soft natural light.",
    icon: "armchair",
  },
  {
    number: "04",
    title: "Renovation and remodeling",
    description:
      "Existing spaces reworked to improve function, appearance and everyday use.",
    image: "/images/service-renovation.jpg",
    alt: "An open plan living space with a timber staircase and a grey sofa.",
    icon: "paint",
  },
];

export const projects: Project[] = [
  {
    number: "01",
    category: "Residential architecture",
    name: "The Courtyard Residence",
    location: "Chennai, Tamil Nadu",
    description:
      "A contemporary family residence designed around natural light, open spaces and a peaceful central courtyard.",
    image: "/images/project-courtyard-residence.jpg",
    alt: "Concept visual of a contemporary residence with timber screens, warm render and a sheltered courtyard.",
  },
  {
    number: "02",
    category: "Commercial interior design",
    name: "The Meridian Workspace",
    location: "Bengaluru, Karnataka",
    description:
      "A modern office environment combining collaborative work areas, warm materials and functional planning.",
    image: "/images/project-meridian-workspace.jpg",
    alt: "Concept visual of a quiet workspace with long shared tables, warm timber and soft daylight.",
  },
  {
    number: "03",
    category: "Interior design",
    name: "The Solace Retreat",
    location: "Coimbatore, Tamil Nadu",
    description:
      "A calm residential interior featuring natural textures, neutral tones and carefully considered lighting.",
    image: "/images/project-solace-retreat.jpg",
    alt: "Concept visual of a calm living room with neutral furniture, natural textures and layered lighting.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discuss",
    description:
      "Understand your requirements, ideas and project goals.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Develop a considered design direction around your needs.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "Coordinate the work from planning through execution.",
  },
];

export const values = [
  {
    title: "Clear communication",
    description: "You know what is happening, what comes next and why.",
  },
  {
    title: "Thoughtful planning",
    description: "Decisions are made with the whole space in mind.",
  },
  {
    title: "Functional design",
    description: "The result should work as well as it looks.",
  },
  {
    title: "Material awareness",
    description: "Materials are selected for texture, durability and context.",
  },
  {
    title: "Attention to detail",
    description: "The finish is considered at every scale.",
  },
];

export const faqs = [
  {
    question: "What types of projects do you work on?",
    answer:
      "The studio works on residential and commercial projects, including new construction, interior design and renovation. Each enquiry is reviewed against the scope, site and stage of the project.",
  },
  {
    question: "Do you provide both construction and interior design services?",
    answer:
      "Yes. Construction and interior design can be approached together or as separate scopes, depending on what the project needs.",
  },
  {
    question: "Can I request only interior design services?",
    answer:
      "Yes. Interior design can be commissioned on its own for a home, office or commercial space. The scope is agreed before work begins.",
  },
  {
    question: "How does the consultation process work?",
    answer:
      "The first step is a conversation about your space, requirements and goals. From there, we can discuss the project scope, the information needed and a suitable next step.",
  },
  {
    question: "Can you work with an existing architectural plan?",
    answer:
      "Yes. Existing drawings and plans can be reviewed as part of the brief. We can then advise on how the design, materials and execution can be coordinated.",
  },
  {
    question: "Can I discuss my project budget before starting?",
    answer:
      "Yes. Budget is part of the initial conversation. It helps define the scope and the material direction, and it is reviewed alongside the project requirements.",
  },
  {
    question: "How can I request a project estimate?",
    answer:
      "Send an enquiry through the form or contact the studio directly. Include the project type, location and a short description so the request can be reviewed properly.",
  },
];

export const riskSteps = [
  {
    title: "Share the brief",
    description:
      "Tell us what you have in mind, where the project is and what stage it has reached.",
  },
  {
    title: "Talk through the practicalities",
    description:
      "We will discuss scope, budget, materials and any plans you already have.",
  },
  {
    title: "Decide what comes next",
    description:
      "The next step is agreed together once the scope is clear.",
  },
];

export const projectTypes = [
  "Residential construction",
  "Commercial construction",
  "Interior design",
  "Renovation and remodeling",
  "Not sure yet",
];

export const budgetRanges = [
  "Prefer not to say",
  "Under ₹50 lakh",
  "₹50 lakh to ₹1 crore",
  "₹1 crore to ₹2 crore",
  "Above ₹2 crore",
];

export const seo = {
  title: "Avenir Build & Design | Construction and Interior Design",
  description:
    "A fictional construction and interior design studio in Chennai, created as a portfolio demonstration. Explore services, concept projects and a considered design approach.",
  ogAlt:
    "A warm contemporary interior with natural materials, used as the Avenir Build & Design portfolio demonstration image.",
};
