// Central content store for Boopathy M. — Multidisciplinary Designer portfolio.
// Swap image URLs / copy here when real project assets are available.

export const PROFILE = {
  name: "Boopathy M.",
  role: "Multidisciplinary Designer",
  tagline: "I turn ideas into cinematic visuals — from brand systems to AI-powered motion.",
  experienceYears: "2+",
  email: "hello@boopathym.design",
  phone: "+91 90000 00000",
  location: "Tamil Nadu, India",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Behance", href: "https://behance.net" },
    { label: "WhatsApp", href: "https://wa.me/919000000000" },
  ],
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const IMAGES = {
  heroBg: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead",
  aboutWorkspace: "https://images.unsplash.com/photo-1758553026412-bc1da0ebd366",
  grainTexture: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
  motionAbstract: "https://images.unsplash.com/photo-1764258560286-b3aa856c8ff0",
};

export const ABOUT = {
  heading: "A designer who thinks in frames, brands, and pixels.",
  paragraphs: [
    "I'm Boopathy M., a multidisciplinary designer with 2+ years of experience crafting visual identities, motion stories, and AI-driven creative work for brands, political campaigns, and personal ventures.",
    "My practice sits at the intersection of classic design craft — typography, branding, layout — and the new wave of AI creative tools. I use Midjourney, Runway, Kling AI and Veo alongside Photoshop and After Effects to move faster without losing intention.",
    "Whether it's a brand system, a campaign video, or a pitch deck, I obsess over the same thing: making every frame feel deliberate.",
  ],
  stats: [
    { value: "2+", label: "Years of Experience" },
    { value: "40+", label: "Projects Delivered" },
    { value: "15+", label: "Brands & Campaigns" },
    { value: "10+", label: "AI Tools Mastered" },
  ],
};

export const SKILLS = [
  {
    title: "Visual Design",
    span: "col-span-12 md:col-span-7",
    description: "Graphic Design, Branding, Social Media Creatives, Presentation Design.",
    items: ["Graphic Design", "Branding", "Social Creatives", "Presentation Design"],
  },
  {
    title: "Motion & Video",
    span: "col-span-12 md:col-span-5",
    description: "Motion Graphics, Video Editing, cinematic storytelling.",
    items: ["Motion Graphics", "Video Editing", "Sound Sync"],
  },
  {
    title: "AI Creative Systems",
    span: "col-span-12 md:col-span-5",
    description: "AI Visual Design & AI Video Generation using next-gen models.",
    items: ["AI Visual Design", "AI Video Generation", "Prompt Engineering"],
  },
  {
    title: "Strategy & Direction",
    span: "col-span-12 md:col-span-7",
    description: "Creative Direction and Political Campaign Design for real-world impact.",
    items: ["Creative Direction", "Political Campaign Design", "Brand Strategy"],
  },
];

export const SERVICES = [
  {
    title: "Brand Identity",
    span: "col-span-12 md:col-span-5",
    description: "Logos, color systems, and visual languages that make brands unforgettable.",
    number: "01",
  },
  {
    title: "Motion Graphics & Editing",
    span: "col-span-12 md:col-span-7",
    description: "Reels, ads, and cinematic edits with rhythm and polish — for social and broadcast.",
    number: "02",
  },
  {
    title: "AI Visual & Video Generation",
    span: "col-span-12 md:col-span-7",
    description: "Concept-to-frame AI production using Midjourney, Runway, Kling AI, and Veo.",
    number: "03",
  },
  {
    title: "Political Campaign Design",
    span: "col-span-12 md:col-span-5",
    description: "High-stakes campaign visuals — posters, digital creatives, and rapid turnarounds.",
    number: "04",
  },
  {
    title: "Presentation Design",
    span: "col-span-12 md:col-span-5",
    description: "Investor decks and pitch presentations built to persuade, in Figma & Gamma.",
    number: "05",
  },
  {
    title: "Creative Direction",
    span: "col-span-12 md:col-span-7",
    description: "End-to-end creative vision — from concept boards to final delivery.",
    number: "06",
  },
];

export const PROJECTS = [
  {
    id: "nova-skincare",
    title: "Nova Skincare",
    category: "Branding",
    year: "2025",
    description: "A minimal, editorial brand identity for a clean-beauty skincare label.",
    image: "https://images.unsplash.com/photo-1695634183934-eeb0e7688f6d",
  },
  {
    id: "aether-ai",
    title: "Aether",
    category: "AI Visual Design",
    year: "2025",
    description: "AI-generated visual campaign exploring color, form, and surreal abstraction.",
    image: "https://images.unsplash.com/photo-1557264322-b44d383a2906",
  },
  {
    id: "midnight-city",
    title: "Midnight City",
    category: "Motion & Video",
    year: "2024",
    description: "Neon-noir motion reel edited for a nightlife brand's social launch.",
    image: "https://images.unsplash.com/photo-1561344640-2453889cde5b",
  },
  {
    id: "pulse-direction",
    title: "Pulse",
    category: "Creative Direction",
    year: "2024",
    description: "Full creative direction for a music collective's visual universe.",
    image: "https://images.unsplash.com/photo-1654198340681-a2e0fc449f1b",
  },
  {
    id: "vote-for-change",
    title: "Vote For Change",
    category: "Political Campaign",
    year: "2024",
    description: "Rapid-turnaround poster and digital creative system for a local campaign.",
    image: "https://images.unsplash.com/photo-1775496231074-9e94bf62dc17",
  },
  {
    id: "horizon-capital",
    title: "Horizon Capital",
    category: "Presentation Design",
    year: "2023",
    description: "Investor pitch deck design blending data storytelling with bold visuals.",
    image: "https://images.unsplash.com/photo-1654119895136-6aad918f412c",
  },
];

export const PROJECT_FILTERS = ["All", "Branding", "AI Visual Design", "Motion & Video", "Creative Direction", "Political Campaign", "Presentation Design"];

export const EXPERIENCE = [
  {
    period: "2024 — Present",
    title: "Freelance Multidisciplinary Designer",
    org: "Independent",
    description: "Delivering branding, motion, and AI-driven creative work for startups, personal brands, and political campaigns.",
  },
  {
    period: "2023 — 2024",
    title: "Graphic & Motion Designer",
    org: "Creative Studio (Contract)",
    description: "Led social media creative systems and short-form video editing for consumer brands.",
  },
  {
    period: "2022 — 2023",
    title: "Junior Graphic Designer",
    org: "Design Agency",
    description: "Started my journey in branding and print/digital design, building the foundation for a multidisciplinary practice.",
  },
];

export const TOOLS = [
  "Photoshop", "Illustrator", "After Effects", "Premiere Pro", "Figma", "Canva",
  "ChatGPT", "Claude", "Midjourney", "Runway", "Kling AI", "Veo", "Gamma",
];
