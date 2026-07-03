import type { LucideIcon } from "lucide-react";
import {
  Code2, Server, Database, LayoutTemplate, Rocket, Wrench,
  LineChart, ShieldCheck, Gauge, GraduationCap, Smartphone,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Navigation                                                          */
/* ------------------------------------------------------------------ */
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Process", href: "#process" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

/* ------------------------------------------------------------------ */
/*  Trusted By                                                          */
/* ------------------------------------------------------------------ */
export const trustedLogos = [
  "Google", "Microsoft", "Amazon", "Netflix",
  "Adobe", "Spotify", "GitHub",
];

/* ------------------------------------------------------------------ */
/*  Values                                                              */
/* ------------------------------------------------------------------ */
export const values = [
  {
    title: "Professionalism",
    text: "We treat every project with enterprise-grade discipline, clear communication and dependable delivery.",
  },
  {
    title: "Innovation",
    text: "Modern stacks, clean architecture and forward-thinking solutions built to last.",
  },
  {
    title: "Transparency",
    text: "Honest timelines, clear pricing and open collaboration from kickoff to launch.",
  },
  {
    title: "Customer Satisfaction",
    text: "Your success is our metric. We support you well beyond deployment.",
  },
];

/* ------------------------------------------------------------------ */
/*  Services                                                            */
/* ------------------------------------------------------------------ */
export interface ServiceCategory {
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string[];
  accent: string;
}

export const services: ServiceCategory[] = [
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "Pixel-perfect, interactive interfaces that feel instant and look premium across every device.",
    tags: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    accent: "from-[#00e5ff]/30 to-transparent",
  },
  {
    icon: Server,
    title: "Backend Development",
    desc: "Robust APIs, authentication and business logic engineered for reliability and scale.",
    tags: ["Node.js", "Express.js", "REST APIs", "Authentication", "Database Integration"],
    accent: "from-[#7c3aed]/30 to-transparent",
  },
  {
    icon: Database,
    title: "Databases",
    desc: "Efficient, secure data layers designed for integrity, speed and future growth.",
    tags: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Supabase"],
    accent: "from-[#00ffa3]/25 to-transparent",
  },
  {
    icon: LayoutTemplate,
    title: "Responsive Web Design",
    desc: "Landing pages, business sites, e-commerce and portfolios tuned for every screen.",
    tags: ["Landing Pages", "Portfolio", "Business Sites", "E-commerce", "Dashboards"],
    accent: "from-[#00e5ff]/25 to-transparent",
  },
  {
    icon: Wrench,
    title: "Admin Panels",
    desc: "Powerful admin dashboards that make managing your product effortless.",
    tags: ["Admin Panels", "Role Management", "Analytics", "Content Management"],
    accent: "from-[#7c3aed]/25 to-transparent",
  },
  {
    icon: Rocket,
    title: "Deployment",
    desc: "Hassle-free hosting, domain setup, SSL and a live, production-ready product.",
    tags: ["Hosting", "Maintenance", "Performance Optimization", "CI/CD"],
    accent: "from-[#00ffa3]/30 to-transparent",
  },
];

/* ------------------------------------------------------------------ */
/*  Optional Services                                                    */
/* ------------------------------------------------------------------ */
export const optionalServices = [
  { icon: LineChart, title: "Data Analytics", text: "Turn raw data into clear, actionable business insight." },
  { icon: LayoutTemplate, title: "Business Dashboards", text: "Real-time dashboards built around your KPIs." },
  { icon: Code2, title: "Reports & Excel Automation", text: "Automated reports that save hours every week." },
  { icon: Gauge, title: "SQL Data Analysis", text: "Deep data analysis powered by optimized queries." },
  { icon: Database, title: "Database Management", text: "Ongoing management, backups and optimization." },
  { icon: Wrench, title: "Website Maintenance", text: "Updates, fixes and monitoring for total peace of mind." },
];

/* ------------------------------------------------------------------ */
/*  Why Choose                                                          */
/* ------------------------------------------------------------------ */
export const whyChoose = [
  { icon: Smartphone, label: "Responsive Design", text: "Flawless on phones, tablets and desktops." },
  { icon: Gauge, label: "Fast Loading", text: "Performance tuned for instant interactions." },
  { icon: ShieldCheck, label: "Secure Development", text: "Security baked into every layer." },
  { icon: Code2, label: "Clean Code", text: "Maintainable, documented and future-proof." },
  { icon: Rocket, label: "Scalable Architecture", text: "Built to grow with your business." },
  { icon: LineChart, label: "SEO Optimized", text: "Structured to rank and reach the right audience." },
  { icon: Gauge, label: "Affordable Pricing", text: "Premium quality without the premium shock." },
  { icon: ShieldCheck, label: "1 Year Free Hosting", text: "Live and hosted for a full year, on us." },
  { icon: Wrench, label: "1 Year Free Maintenance", text: "Supported and optimized for twelve months." },
  { icon: GraduationCap, label: "Customer Support", text: "Responsive help whenever you need it." },
];

/* ------------------------------------------------------------------ */
/*  Tech Stack                                                          */
/* ------------------------------------------------------------------ */
export interface TechGroup {
  label: string;
  icon: LucideIcon;
  accent: string;
  items: { name: string; desc: string }[];
}

export const techGroups: TechGroup[] = [
  {
    label: "Frontend",
    icon: Code2,
    accent: "text-[#00e5ff]",
    items: [
      { name: "HTML5", desc: "Semantic, accessible markup foundations." },
      { name: "CSS3", desc: "Modern, responsive styling systems." },
      { name: "JavaScript", desc: "Dynamic, interactive web experiences." },
      { name: "TypeScript", desc: "Type-safe, scalable front-end code." },
      { name: "React", desc: "Component-driven user interfaces." },
      { name: "Next.js", desc: "Production-ready full-stack framework." },
      { name: "Tailwind CSS", desc: "Utility-first, design-consistent UI." },
    ],
  },
  {
    label: "Backend",
    icon: Server,
    accent: "text-[#7c3aed]",
    items: [
      { name: "Python", desc: "Versatile, readable server-side language." },
      { name: "Django", desc: "Batteries-included Python web framework." },
      { name: "FastAPI", desc: "High-performance async APIs." },
      { name: "Flask", desc: "Lightweight, flexible micro-framework." },
      { name: "Node.js", desc: "Fast, event-driven JavaScript runtime." },
      { name: "Express.js", desc: "Minimal, robust API framework." },
    ],
  },
  {
    label: "Database",
    icon: Database,
    accent: "text-[#00ffa3]",
    items: [
      { name: "MySQL", desc: "Reliable, battle-tested relational data." },
      { name: "PostgreSQL", desc: "Powerful, standards-compliant SQL." },
      { name: "MongoDB", desc: "Flexible, schema-less NoSQL storage." },
      { name: "Firebase", desc: "Realtime, serverless managed data." },
    ],
  },
  {
    label: "Tools",
    icon: Wrench,
    accent: "text-[#00e5ff]",
    items: [
      { name: "Git", desc: "Industry-standard version control." },
      { name: "GitHub", desc: "Collaboration, CI and code hosting." },
      { name: "VS Code", desc: "Fast, extensible development editor." },
    ],
  },
  {
    label: "Future Technologies",
    icon: Rocket,
    accent: "text-[#7c3aed]",
    items: [
      { name: "Docker", desc: "Portable, containerized applications." },
      { name: "AWS", desc: "Scalable, global cloud infrastructure." },
      { name: "Kubernetes", desc: "Automated container orchestration." },
      { name: "CI/CD Pipelines", desc: "Automated, reliable delivery." },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  How We Work (vertical process)                                      */
/* ------------------------------------------------------------------ */
export interface ProcessStep {
  step: string;
  title: string;
  text: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "1",
    title: "Requirement Discussion",
    text: "Meet the client, understand goals, budget, timeline and business requirements.",
  },
  {
    step: "2",
    title: "Requirement Analysis",
    text: "Break down features, define project scope and prepare a clear development roadmap.",
  },
  {
    step: "3",
    title: "UI/UX Design",
    text: "Design clean wireframes, layouts and user-friendly interfaces aligned with your brand.",
  },
  {
    step: "4",
    title: "Development",
    text: "Build the frontend, backend, APIs, authentication and core business logic.",
  },
  {
    step: "5",
    title: "Database Integration",
    text: "Design secure, scalable databases and connect them seamlessly to the application.",
  },
  {
    step: "6",
    title: "Testing & Quality Assurance",
    text: "Cross-browser testing, mobile responsiveness, performance optimization and bug fixing.",
  },
  {
    step: "7",
    title: "Client Review",
    text: "Present the completed website, collect feedback and make revisions if required.",
  },
  {
    step: "8",
    title: "Deployment",
    text: "Deploy to production, configure hosting, connect the domain and enable SSL.",
  },
  {
    step: "9",
    title: "Maintenance",
    text: "Provide one year of maintenance, bug fixes, performance improvements and technical support.",
  },
];

/* ------------------------------------------------------------------ */
/*  What's included in every package                                    */
/* ------------------------------------------------------------------ */
export const includedFeatures = [
  "Clean Source Code", "Mobile Responsive Design", "Modern UI/UX",
  "Contact Forms", "Domain Connection", "Website Deployment",
  "SSL Certificate Setup", "SEO Friendly Structure", "Performance Optimization",
  "Cross Browser Compatibility", "Security Best Practices", "Documentation",
  "Free Bug Fixes", "One Year Hosting", "One Year Maintenance",
  "Basic Training (if required)",
];

/* ------------------------------------------------------------------ */
/*  Stats                                                               */
/* ------------------------------------------------------------------ */
export const stats = [
  { value: 120, suffix: "+", label: "Projects Delivered" },
  { value: 95, suffix: "+", label: "Happy Clients" },
  { value: 14, suffix: " Days", label: "Average Delivery Time" },
  { value: 30, suffix: "+", label: "Technologies Mastered" },
  { value: 6, suffix: "+", label: "Years of Experience" },
];

/* ------------------------------------------------------------------ */
/*  Portfolio                                                          */
/* ------------------------------------------------------------------ */
export interface Project {
  name: string;
  category: string;
  desc: string;
  stack: string[];
  gradient: string;
  icon: LucideIcon;
}

export const projects: Project[] = [
  {
    name: "Apex Business Suite",
    category: "Business Website",
    desc: "A conversion-focused corporate site with animated storytelling and a CMS-driven blog.",
    stack: ["React", "Node.js", "PostgreSQL", "Tailwind"],
    gradient: "from-[#00e5ff]/40 via-[#7c3aed]/30 to-transparent",
    icon: LayoutTemplate,
  },
  {
    name: "Saffron Kitchen",
    category: "Restaurant Website",
    desc: "An appetizing food ordering experience with menu management and table reservations.",
    stack: ["Next.js", "Express", "MongoDB", "Stripe"],
    gradient: "from-[#7c3aed]/40 via-[#00ffa3]/25 to-transparent",
    icon: Rocket,
  },
  {
    name: "Studio Folio",
    category: "Portfolio Website",
    desc: "A minimal, gallery-grade portfolio for a creative studio with buttery smooth transitions.",
    stack: ["React", "Framer Motion", "Firebase"],
    gradient: "from-[#00ffa3]/40 via-[#00e5ff]/25 to-transparent",
    icon: Code2,
  },
  {
    name: "Haven Estates",
    category: "Real Estate Website",
    desc: "Property listings with advanced filters, map search and an agent lead-capture system.",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Mapbox"],
    gradient: "from-[#00e5ff]/40 via-[#7c3aed]/30 to-transparent",
    icon: LayoutTemplate,
  },
  {
    name: "Nimbus Host",
    category: "Hosting Dashboard",
    desc: "A multi-tenant hosting control panel with live metrics, billing and usage analytics.",
    stack: ["React", "Express", "Redis", "MySQL"],
    gradient: "from-[#7c3aed]/40 via-[#00e5ff]/25 to-transparent",
    icon: Server,
  },
  {
    name: "LearnSphere",
    category: "Learning Platform",
    desc: "An online learning platform with courses, video streaming, quizzes and progress tracking.",
    stack: ["React", "Node.js", "MongoDB", "Stripe"],
    gradient: "from-[#00ffa3]/40 via-[#7c3aed]/25 to-transparent",
    icon: Rocket,
  },
  {
    name: "TrendCart",
    category: "E-commerce Store",
    desc: "A high-converting storefront with cart, checkout, payments and inventory management.",
    stack: ["Next.js", "Express", "PostgreSQL", "Stripe"],
    gradient: "from-[#00e5ff]/40 via-[#00ffa3]/25 to-transparent",
    icon: Rocket,
  },
  {
    name: "Insight Board",
    category: "Analytics Dashboard",
    desc: "A real-time analytics dashboard with customizable charts and exportable reports.",
    stack: ["React", "Python", "FastAPI", "PostgreSQL"],
    gradient: "from-[#7c3aed]/40 via-[#00e5ff]/25 to-transparent",
    icon: LineChart,
  },
];

/* ------------------------------------------------------------------ */
/*  Pricing                                                            */
/* ------------------------------------------------------------------ */
export interface PricingPlan {
  name: string;
  tagline: string;
  price: string;
  period: string;
  popular?: boolean;
  cta: string;
  features: string[];
}

export const pricingPlans: PricingPlan[] = [
  {
    name: "Basic",
    tagline: "Perfect for personal websites.",
    price: "₹14,999",
    period: "one-time",
    cta: "Get Started",
    features: [
      "Responsive Website",
      "Up to 5 Pages",
      "Contact Form",
      "Basic SEO",
      "1 Year Hosting",
      "1 Year Maintenance",
      "Fast Delivery Time",
    ],
  },
  {
    name: "Intermediate",
    tagline: "Perfect for startups.",
    price: "₹34,999",
    period: "one-time",
    popular: true,
    cta: "Get Started",
    features: [
      "Everything in Basic",
      "Admin Dashboard",
      "Authentication",
      "Database",
      "API Integration",
      "Blog Module",
      "Analytics",
      "Priority Support",
    ],
  },
  {
    name: "Advanced",
    tagline: "Perfect for businesses.",
    price: "₹74,999",
    period: "one-time",
    cta: "Get Started",
    features: [
      "Everything in Intermediate",
      "Custom Features",
      "Advanced Backend",
      "Payment Gateway",
      "CRM Integration",
      "Role Management",
      "Cloud Database",
      "Advanced Security",
      "Performance Optimization",
      "Unlimited Support (1 Year)",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Add-on services                                                    */
/* ------------------------------------------------------------------ */
export const addOns = [
  { title: "Additional Pages", price: "₹2,000", unit: "per page" },
  { title: "Payment Gateway Integration", price: "₹5,000", unit: "flat" },
  { title: "Blog / CMS", price: "₹6,000", unit: "flat" },
  { title: "Custom API Integration", price: "₹8,000", unit: "flat" },
  { title: "Database Design & Optimization", price: "₹8,000", unit: "flat" },
  { title: "Admin Dashboard", price: "₹10,000", unit: "flat" },
  { title: "Data Analytics Dashboard", price: "₹12,000", unit: "flat" },
  { title: "Monthly Maintenance", price: "₹2,500", unit: "per month (after first year)" },
];

/* ------------------------------------------------------------------ */
/*  Maintenance services                                               */
/* ------------------------------------------------------------------ */
export const maintenanceServices = [
  { icon: Wrench, title: "Bug Fixes", text: "Quick resolution of any issues that appear." },
  { icon: ShieldCheck, title: "Security Updates", text: "Stay protected with timely patches." },
  { icon: Gauge, title: "Performance Optimization", text: "Keep your site fast and responsive." },
  { icon: Server, title: "Server Monitoring", text: "Proactive monitoring of uptime and health." },
  { icon: Database, title: "Database Maintenance", text: "Backups, cleanup and optimization." },
  { icon: Code2, title: "Minor Content Updates", text: "Text, image and section tweaks." },
  { icon: LineChart, title: "Uptime Monitoring", text: "Instant alerts if anything goes down." },
  { icon: GraduationCap, title: "Technical Support", text: "Friendly help whenever you need it." },
  { icon: ShieldCheck, title: "Backup Assistance", text: "Regular, reliable data backups." },
  { icon: Gauge, title: "Regular Health Checks", text: "Scheduled reviews to keep things smooth." },
];

/* ------------------------------------------------------------------ */
/*  Testimonials                                                       */
/* ------------------------------------------------------------------ */
export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Priya Nair",
    role: "Founder",
    company: "Brew & Bloom Café",
    quote:
      "Noob-Devs delivered our café website ahead of schedule and exactly to spec. The design is gorgeous and customers love it.",
    initials: "PN",
  },
  {
    name: "Arjun Mehta",
    role: "CEO",
    company: "FinEdge Analytics",
    quote:
      "Professional, transparent and incredibly fast. They built our analytics dashboard with features we didn't know were possible.",
    initials: "AM",
  },
  {
    name: "Sara Thomas",
    role: "Marketing Lead",
    company: "Haven Estates",
    quote:
      "Communication was excellent throughout. The final product exceeded our expectations and converted visitors into leads.",
    initials: "ST",
  },
  {
    name: "Daniel Roy",
    role: "Startup Founder",
    company: "TrendCart",
    quote:
      "Affordable pricing without compromising quality. Our e-commerce store runs flawlessly and looks premium.",
    initials: "DR",
  },
  {
    name: "Meera Iyer",
    role: "Product Manager",
    company: "LearnSphere",
    quote:
      "From wireframe to launch, the process was smooth and well-organized. The code quality is outstanding.",
    initials: "MI",
  },
  {
    name: "Karthik Rao",
    role: "Director",
    company: "Apex Group",
    quote:
      "Reliable, talented and genuinely invested in our success. We couldn't have asked for a better development partner.",
    initials: "KR",
  },
];

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */
export const faqs = [
  {
    q: "How long does development take?",
    a: "Timelines vary by scope, but most websites are delivered within 1-3 weeks and full-stack applications within 4-8 weeks. We'll share a detailed timeline after our initial discussion.",
  },
  {
    q: "Can I request custom features?",
    a: "Absolutely. Every project is built around your requirements. We'll scope custom features during the analysis phase and recommend the best approach.",
  },
  {
    q: "Will I receive the source code?",
    a: "Yes. You receive complete, well-documented source code along with deployment instructions and a handover document.",
  },
  {
    q: "Do you provide hosting?",
    a: "Yes, every package includes one full year of free hosting, domain connection, SSL setup and deployment.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Of course. We can refresh your UI, restructure content, improve performance and modernize your tech stack while preserving your brand.",
  },
  {
    q: "Can you maintain my website after launch?",
    a: "Yes, we include one year of free maintenance and offer flexible monthly plans for ongoing support after that.",
  },
];

/* ------------------------------------------------------------------ */
/*  Contact                                                            */
/* ------------------------------------------------------------------ */
export const projectTypes = [
  "Personal Website", "Business Website", "Portfolio", "Landing Page",
  "E-Commerce", "Dashboard", "Full-Stack Application", "Other",
];

export const budgetOptions = [
  "Under ₹15,000", "₹15,000 – ₹35,000", "₹35,000 – ₹75,000",
  "₹75,000 – ₹1,50,000", "₹1,50,000+",
];
