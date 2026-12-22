import {
  BrainCircuit,
  Code2,
  Database,
  Github,
  Linkedin,
  PanelsTopLeft,
  Wrench,
} from "lucide-react";
import type { Experience, Project, SkillGroup, SocialLink } from "../types/portfolio";

/* Portfolyodaki tüm değişken içerik bu dosyada tutulur. */
export const profile = {
  name: "Melisa Uyar",
  shortName: "MU",
  eyebrow: "Merhaba, ben Melisa",
  headline: "Web uygulamaları ve Shopify deneyimleri geliştiriyorum.",
  summary:
    "React, FastAPI ve PostgreSQL ile arayüzden veritabanına uzanan projeler üzerinde çalışıyorum.",
  about:
    "Bireysel projelerimde Budget Buddy ile bütçe takibi ve hesap yetkilendirmesi, Liora ile dijital davetiye ve misafir yanıtları, Scraply ile tarayıcı tarafı şifreleme üzerinde çalışıyorum. Bu projelerde React, Next.js, FastAPI, Supabase ve PostgreSQL kullanıyorum.",
  email: "melisauyar5225@gmail.com",
  phone: "+90 537 428 00 11",
  location: "Muğla, Türkiye",
  resumeUrls: { tr: "/melisa-uyar-cv.pdf", en: "/melisa-uyar-cv.pdf", de: "/melisa-uyar-lebenslauf.pdf" },
};

export const navigation = [
  { label: "Hakkımda", href: "#about" },
  { label: "Uzmanlık", href: "#skills" },
  { label: "Projeler", href: "#projects" },
  { label: "Deneyim", href: "#experience" },
  { label: "İletişim", href: "#contact" },
];

export const metrics = [
  { value: "9", label: "Öne çıkan proje" },
  { value: "2025", label: "Mezuniyet yılı" },
  { value: "Uzaktan", label: "Çalışma tercihi" },
];

export const socials: SocialLink[] = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/melisa-uyar-78653a200", icon: Linkedin },
  { label: "GitHub", url: "https://github.com/melisau", icon: Github },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend Development",
    description: "Güvenilir API'ler ve sürdürülebilir sunucu uygulamaları",
    icon: Code2,
    skills: ["Node.js", "Python", "FastAPI", "REST API Development", "Supabase", "PostgreSQL"],
  },
  {
    title: "Frontend Development",
    description: "Modern, responsive ve kullanıcı odaklı web arayüzleri",
    icon: PanelsTopLeft,
    skills: ["React", "HTML5", "CSS3", "JavaScript", "Shopify Liquid", "Responsive UI/UX"],
  },
  {
    title: "Database",
    description: "İlişkisel ve bulut tabanlı veri çözümleri",
    icon: Database,
    skills: ["Supabase", "PostgreSQL", "MongoDB", "Relational Database Design", "SQL Queries", "RLS"],
  },
  {
    title: "Tools & Technologies",
    description: "Tasarım, geliştirme ve versiyon kontrol araçları",
    icon: Wrench,
    skills: ["Git & GitHub", "Agile/Scrum", "Figma to Code", "Web Performance Optimization", "VS Code", "Figma"],
  },
  {
    title: "Additional Knowledge",
    description: "Bilgisayar mühendisliği temelleri ve yazılım yaklaşımı",
    icon: BrainCircuit,
    skills: ["Web Crypto API", "JWT Authentication", "WCAG 2.1 AA", "Client-Side Encryption", "Software Architecture", "Secure Data Handling"],
  },
];

export const projectFilters = ['all', 'web', 'mobile', 'game', 'shopify'] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export const projects: Project[] = [
  {
    title: "Liora",
    slug: "luma",
    kinds: ['web'],
    category: "Event Platform",
    summary: "An event platform combining visual invitation editing, mobile previews, private RSVP links and shared memory albums.",
    technologies: ["JavaScript","FastAPI","PostgreSQL","R2","GSAP"],
    year: "Personal Project",
    accent: "#31594d",
    image: "/projects/liora-card.webp",
    preview: "/projects/liora-preview.mp4",
    sourceUrl: "https://github.com/melisau/luma-frontend",
    liveUrl: "https://liora.melisauyar.com/",
  },
  {
    title: "Mitzi: Draw & Rescue Cats",
    slug: "mitzi-paw-path",
    kinds: ['game', 'mobile'],
    category: "2D Game Development",
    summary: "Live on Google Play: a 2D mobile game with drawing and dual paw joysticks, four environments, eight cats, a two-room home and persistent care.",
    technologies: ["Unity","C#","2D Physics","Android"],
    year: "Live on Google Play",
    accent: "#8b5cf6",
    image: "/projects/mitzi-card.webp",
    preview: "/projects/mitzi-preview.mp4",
    sourceUrl: "https://github.com/melisau/Mitzi",
  },
  {
    title: "Scraply",
    slug: "pin-paper-journal",
    kinds: ['web', 'mobile'],
    category: "Encrypted Journal Application",
    summary: "An end-to-end encrypted digital journal, live on the web and coming soon to Google Play: paper-style pages, photos, stickers and drawings, a vision board, recovery codes and a Flutter Android app sharing the same encryption.",
    technologies: ["Next.js","TypeScript","Flutter","Supabase","Web Crypto"],
    year: "Personal Project",
    accent: "#9a5c67",
    image: "/projects/scraply-landing.webp",
    imageFit: "contain",
    sourceUrl: "https://github.com/melisau/pin-paper-journal",
    liveUrl: "https://scraply.melisauyar.com/",
  },
  {
    title: "Be a Real Developer",
    slug: "be-a-real-developer",
    kinds: ['web'],
    category: "Developer Learning Platform",
    summary: "A developer practice platform combining 1,312 questions across 13 areas, code labs and project acceptance tests with personal routes and separate AI feedback.",
    technologies: ["JavaScript","Workers / D1","QuickJS","Docker / Piston","OpenAI API"],
    year: "Personal Project",
    accent: "#2563eb",
    image: "/projects/be-a-real-developer.png",
    imageFit: "contain",
    sourceUrl: "https://github.com/melisau/RealDev",
    liveUrl: "https://realdev.melisauyar.com/",
  },
  {
    title: "Budget Buddy",
    slug: "budget-buddy",
    kinds: ['web'],
    category: "Finance Platform",
    summary: "A finance app combining personal budgets and savings goals with selective family sharing, shared shopping and surprise gift wishlists.",
    technologies: ["Next.js","Supabase Auth","PostgreSQL","Groq","Docker"],
    year: "Personal Project · Jan 2025 — Present",
    accent: "#0f766e",
    image: "/projects/budget-buddy.png",
    sourceUrl: "https://github.com/melisau/budget-buddy",
    liveUrl: "https://budgetbuddy.melisauyar.com/",
    imageFit: "contain",
  },
  {
    title: "Atatürk Digital Archive",
    slug: "ataturk-digital-archive",
    kinds: ['web', 'shopify'],
    category: "Digital Archive",
    summary: "A BusinessUp project I contributed to, featuring a large-scale digital archive with multi-filter galleries, PDF viewing, light/dark mode, and interactive content sections.",
    technologies: ["Shopify", "Liquid", "JavaScript", "Metafields"],
    year: "BusinessUp · Professional Project",
    accent: "#b91c1c",
    image: "https://ataturkarsivi.com/cdn/shop/files/Ataturk.jpg?v=1747747216&width=1200",
    imageFit: "contain",
    imageBackground: "#000000",
    liveUrl: "https://ataturkarsivi.com/",
  },
  {
    title: "Custom Shopify Theme Development",
    slug: "shopify-theme-development",
    kinds: ['web', 'shopify'],
    category: "Shopify Development",
    summary: "Custom Shopify Liquid themes and sections for client projects, with a focus on performance and user experience optimization.",
    technologies: ["Shopify", "Liquid", "HTML", "CSS", "JavaScript"],
    year: "Feb 2025 — Jul 2025",
    accent: "#16a34a",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&auto=format&q=85",
  },
  {
    title: "Rogi",
    slug: "rogi",
    kinds: ['web'],
    category: "Website Audit Platform",
    summary: "A live-site and local-source audit tool with multi-page checks, JavaScript rendering, project report history and evidence-based findings.",
    technologies: ["Node.js","Neon PostgreSQL","Neon Auth","Babel","Playwright"],
    year: "Personal Project",
    accent: "#c8f56a",
    image: "/projects/rogi.png",
    imageFit: "contain",
    sourceUrl: "https://github.com/melisau/Rogi",
  },
  {
    title: "Navilo",
    slug: "navilo",
    kinds: ['mobile'],
    category: "Mobile Application",
    summary: "A Flutter app that reads product labels by barcode or photo and checks ingredients against transparent rules, dietary preferences and allergens, with a sourced offline catalogue.",
    technologies: ["Flutter","Dart","ML Kit OCR","Supabase","PostgreSQL"],
    year: "In Development",
    accent: "#073f3c",
    image: "/projects/navilo.svg",
    imageFit: "contain",
    sourceUrl: "https://github.com/melisau/Navilo",
  },
];

export const experience: Experience[] = [
  {
    title: "Full-Stack Developer · Bireysel Projeler",
    organization: "Bireysel Projeler",
    period: "Ağustos 2025 — Günümüz",
    description: "Budget Buddy, Scraply ve Liora'yı bireysel projeler olarak tasarlıyor ve geliştiriyorum. Bütçe takibi, tarayıcı tarafı şifreleme ve dijital davetiye akışları üzerinde çalışıyor; arayüz, API ve veri modellerini geliştiriyorum.",
  },
  {
    title: "Junior Full-Stack Developer · Full-Stack Developer Intern",
    organization: "BusinessUp",
    period: "Temmuz 2024 — Ağustos 2025",
    description: "BusinessUp'ta Temmuz 2024'te Full-Stack Developer Intern olarak başladım ve Temmuz 2025'te Junior Full-Stack Developer rolüne geçtim. Bu süreçte ölçeklenebilir Shopify mağazaları ve dinamik medya arşivleri geliştirdim; Shopify Liquid ve Metafields ile özel galeriler ve filtreler oluşturdum, geleneksel perakende markalarının arayüzlerini responsive Shopify temalarına dönüştürdüm.",
  },
  {
    title: "Bilgisayar Mühendisliği (Lisans)",
    organization: "Manisa Celal Bayar Üniversitesi · Manisa, Türkiye",
    period: "Mezuniyet: Temmuz 2025",
    description: "Yazılım geliştirme, algoritmalar, veri yapıları, nesne yönelimli programlama, veritabanı sistemleri, yapay zekâ, veri madenciliği, bilgisayar ağları, işletim sistemleri ve mikroişlemciler alanlarında eğitim aldım. Teorik bilgilerimi Java, Python, Spring Boot, PostgreSQL, SvelteKit, FastAPI ve Shopify ile geliştirdiğim projelerle pekiştirdim.",
  },
];
