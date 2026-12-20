/**
 * All site content lives here. Pages, structured data (JSON-LD), the sitemap
 * and /llms.txt are generated from these objects, so edit facts in one place.
 */

export const site = {
  url: "https://waqasahmadshah.vercel.app",
  name: "Waqas Ahmad Shah",
  shortName: "Waqas",
  role: "Full-Stack Web Developer",
  tagline: "MERN and PHP developer building fast, reliable websites and web apps.",
  description:
    "Waqas Ahmad Shah is a full-stack web developer from Peshawar, Pakistan. He builds responsive websites and web applications with React, Node.js, Express and MongoDB (MERN) and with PHP and MySQL.",
  location: { city: "Peshawar", region: "Khyber Pakhtunkhwa", country: "Pakistan", countryCode: "PK" },
  email: "waqasahmad545818@gmail.com",
  phone: "+923209955837",
  phoneDisplay: "+92 320 9955837",
  whatsapp: "923209955837",
  formEndpoint: "https://formsubmit.co/ajax/waqasahmad545818@gmail.com",
  available: true,
  cv: "/CV.pdf",
  portrait: "/images/waqas-800.webp",
  logo: "/images/logo-circle.webp",
  ogImage: "/images/og-image.jpg",
  social: {
    github: "https://github.com/waqasahmad422",
    linkedin: "https://www.linkedin.com/in/waqas-ahmad-shah/",
  },
  education: "BS Computer Science, University of Peshawar (2021 – 2025)",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

export type SkillGroup = { title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js", "TypeScript", "Bootstrap", "jQuery", "Responsive design"] },
  { title: "Backend", items: ["Node.js", "Express.js", "PHP", "REST APIs", "Laravel (learning)"] },
  { title: "Databases", items: ["MongoDB", "MySQL", "Firebase"] },
  { title: "Tools", items: ["Git", "GitHub", "Vercel"] },
  { title: "Design and marketing", items: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "Premiere Pro", "SEO", "Meta Ads", "Google Ads"] },
];

/** Short list for the home page strip. */
export const coreStack = ["React.js", "Node.js", "Express.js", "MongoDB", "PHP", "MySQL", "JavaScript", "Bootstrap"];

export type TimelineItem = { date: string; title: string; place: string; text: string };

export const educationTimeline: TimelineItem[] = [
  {
    date: "2021 – 2025",
    title: "BS Computer Science",
    place: "University of Peshawar",
    text: "A strong foundation in programming, web technologies, databases and software engineering. Academic projects gave me practical frontend and backend experience.",
  },
  {
    date: "2019 – 2021",
    title: "FSc Computer Science",
    place: "Government Degree College Shabqadar, Charsadda",
    text: "Computer science and mathematics, which built the fundamentals of computing and programming.",
  },
  {
    date: "2017 – 2019",
    title: "Matric in Science",
    place: "Adil Educare Model School, Shabqadar",
    text: "Core science subjects and a strong academic foundation.",
  },
];

export const certifications: TimelineItem[] = [
  {
    date: "Sep 2025 – Nov 2025",
    title: "Advanced Web Development",
    place: "National Vocational and Technical Training Commission (NAVTTC)",
    text: "React.js, TypeScript, Firebase, Node.js, Express.js and MongoDB, with a focus on building responsive, dynamic web applications.",
  },
  {
    date: "Dec 2024 – Feb 2025",
    title: "Web Development",
    place: "Arfa Karim Technology Incubator, Peshawar",
    text: "Hands-on training in HTML, CSS, JavaScript, Bootstrap, PHP and MySQL.",
  },
];

export type Service = {
  slug: string;
  icon: IconName;
  title: string;
  summary: string;
  includes: string[];
};

export type IconName =
  | "code"
  | "layers"
  | "laptop"
  | "mobile"
  | "gauge"
  | "wrench"
  | "palette"
  | "search";

export const services: Service[] = [
  {
    slug: "full-stack-web-apps",
    icon: "layers",
    title: "Full-stack web applications",
    summary: "Dashboards, management systems and portals with logins, roles and a real database behind them.",
    includes: ["MERN stack (MongoDB, Express, React, Node.js)", "PHP and MySQL", "Role-based access and secure logins", "REST APIs"],
  },
  {
    slug: "frontend-development",
    icon: "code",
    title: "Frontend development",
    summary: "Clean, well-structured interfaces in React or plain HTML, CSS and JavaScript, built for usability and speed.",
    includes: ["React.js components", "HTML, CSS and JavaScript", "Bootstrap layouts", "Accessible markup"],
  },
  {
    slug: "responsive-websites",
    icon: "mobile",
    title: "Responsive business websites",
    summary: "Mobile-friendly websites for businesses and personal brands that work smoothly on every screen size.",
    includes: ["Landing pages", "Multi-page business sites", "Contact and WhatsApp forms", "Deployment to Vercel"],
  },
  {
    slug: "design-to-code",
    icon: "laptop",
    title: "Design to code",
    summary: "I turn a design file or a reference site into a careful, responsive page you can launch.",
    includes: ["Pixel-careful layouts", "Reusable components"],
  },
  {
    slug: "seo-and-performance",
    icon: "search",
    title: "SEO and website optimization",
    summary: "Faster load times and better search visibility, so people and AI assistants can find and understand your site.",
    includes: ["Technical and on-page SEO", "Structured data (schema.org)", "Image and font optimization", "Core Web Vitals fixes"],
  },
  {
    slug: "website-support",
    icon: "wrench",
    title: "Website support",
    summary: "Content updates, bug fixes and small improvements to keep your website running smoothly.",
    includes: ["Bug fixes", "Content and feature updates"],
  },
  {
    slug: "graphic-design",
    icon: "palette",
    title: "Graphics for web and social",
    summary: "Logos, banners and social media graphics that match your website and brand.",
    includes: ["Photoshop, Illustrator and Canva", "Social media posts and banners", "Short promo videos in Premiere Pro"],
  },
];

export const process = [
  { title: "Tell me what you need", text: "Send a message with your idea, the pages or features you want, and any designs or examples you like." },
  { title: "Plan and agree", text: "I suggest the stack, the pages and a timeline, so we agree on scope before any code is written." },
  { title: "Build and review", text: "I build in steps and share a live preview link so you can review and ask for changes." },
  { title: "Launch and support", text: "I deploy the site, hand over access and stay available for fixes and updates." },
];

export type Project = {
  slug: string;
  title: string;
  category: "fullstack" | "frontend";
  featured?: boolean;
  summary: string;
  description: string[];
  features?: string[];
  tech: string[];
  image: { src: string; width: number; height: number; alt: string };
  live: string;
  repo?: string;
  demoLogins?: { role: string; username: string; password: string }[];
};

export const projects: Project[] = [
  {
    slug: "marble-factory-management-system",
    title: "Marble Factory Management System",
    category: "fullstack",
    featured: true,
    summary: "A full-stack system that runs a marble factory: purchases, production, sales, payments and profit reports.",
    description: [
      "MarbleFlow is a full-stack marble factory management system built with PHP, MySQL and Bootstrap 5.",
      "It tracks purchases, production with wastage, sales invoicing, payments and expenses, with a live dashboard and profit reports. It is secure, transaction-safe and role-based.",
    ],
    features: ["Purchases and stock", "Production with wastage tracking", "Sales invoicing and payments", "Expenses", "Live dashboard and profit reports", "Role-based access"],
    tech: ["PHP 8.2", "MySQL", "JavaScript", "Bootstrap 5"],
    image: { src: "/images/projects/marble.webp", width: 900, height: 428, alt: "MarbleFlow factory dashboard with stock, sales and profit cards" },
    live: "https://marblefactory.infinityfree.me/",
    demoLogins: [{ role: "Admin", username: "admin", password: "admin123" }],
  },
  {
    slug: "online-examination-system",
    title: "Online Examination System",
    category: "fullstack",
    featured: true,
    summary: "A secure exam platform with admin, teacher and student portals, timed exams and cheating protection.",
    description: [
      "A secure full-stack exam platform with role-based access for admins, teachers and students.",
      "It supports section-wise timed exams with MCQ and descriptive questions, automatic answer saving, fullscreen enforcement and browser-violation detection to protect exam integrity.",
    ],
    features: ["Admin, teacher and student portals", "Section-wise timed exams", "MCQ and descriptive questions", "Automatic answer saving", "Fullscreen enforcement", "Browser-violation detection"],
    tech: ["PHP 8.2", "MySQL", "JavaScript", "Bootstrap"],
    image: { src: "/images/projects/exam-system.webp", width: 900, height: 402, alt: "Online Examination System home page with Admin, Teacher and Student portals" },
    live: "https://oems.infinityfreeapp.com/?i=1",
    demoLogins: [
      { role: "Admin", username: "admin", password: "password" },
      { role: "Teacher", username: "teacher1", password: "password" },
      { role: "Student", username: "student1", password: "password" },
    ],
  },
  {
    slug: "elegencia-hotel-website",
    title: "Elegencia",
    category: "frontend",
    featured: true,
    summary: "A luxury hotel and resort landing page with a full-width hero and a booking bar.",
    description: ["A luxury hotel and resort landing page with a full-width hero and a check-in, check-out and guests booking bar."],
    tech: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    image: { src: "/images/projects/elegencia.webp", width: 900, height: 401, alt: "Elegencia hotel website with a booking search bar over a night photo of a luxury hotel" },
    live: "https://elegencia-phi.vercel.app/",
  },
  {
    slug: "kbiz-business-website",
    title: "Kbiz Clone",
    category: "frontend",
    summary: "A static clone of a modern business website with a clean, structured layout.",
    description: ["A static clone of a modern business website with a clean, structured layout and responsive page sections."],
    tech: ["HTML", "CSS", "Bootstrap 5", "JavaScript"],
    image: { src: "/images/projects/kbiz.webp", width: 900, height: 401, alt: "Kbiz business website with a dark hero section and a Get Started button" },
    live: "https://kbiz-livid.vercel.app/",
    repo: "https://github.com/waqasahmad422/Kbiz",
  },
  {
    slug: "bizcell-landing-page",
    title: "Bizcell Clone",
    category: "frontend",
    summary: "A responsive business consulting landing page focused on layout and modern UI.",
    description: ["A responsive business landing page clone focused on layout, styling and modern UI design."],
    tech: ["HTML", "CSS", "Responsive"],
    image: { src: "/images/projects/bizcell.webp", width: 900, height: 403, alt: "Bizcell business consulting landing page with a Contact Us button" },
    live: "https://apnabizcellclone.vercel.app/",
  },
  {
    slug: "random-joke-generator",
    title: "Random Joke Generator",
    category: "frontend",
    summary: "A small interactive app that shows a new joke on every click and counts them.",
    description: ["A small interactive app: press the button for a new joke, with a counter of how many you've generated."],
    tech: ["JavaScript", "HTML", "CSS"],
    image: { src: "/images/projects/random-joke.webp", width: 900, height: 403, alt: "Random joke generator showing a joke in a card with a Get Joke button" },
    live: "https://waqas-random-joke.vercel.app/",
  },
];

export const faqs = [
  {
    q: "Who is Waqas Ahmad Shah?",
    a: "Waqas Ahmad Shah is a full-stack web developer from Peshawar, Pakistan. He holds a BS in Computer Science from the University of Peshawar and builds websites and web applications with the MERN stack (MongoDB, Express.js, React.js, Node.js) and with PHP and MySQL.",
  },
  {
    q: "What services does Waqas offer?",
    a: "Full-stack web applications, frontend development in React or HTML, CSS and JavaScript, responsive business websites, design-to-code conversion, SEO and website optimization, website support, and graphics for web and social media.",
  },
  {
    q: "Which technologies does he work with?",
    a: "React.js, Node.js, Express.js, MongoDB, PHP, MySQL, JavaScript, TypeScript, HTML, CSS, Bootstrap and Firebase, with Git and GitHub for version control. He is currently learning Laravel.",
  },
  {
    q: "Is Waqas available for freelance projects?",
    a: "Yes. He is available for freelance work. The fastest way to reach him is WhatsApp at +92 320 9955837, or the contact form on this site.",
  },
  {
    q: "What has he built?",
    a: "Projects include a Marble Factory Management System and an Online Examination System, both built with PHP and MySQL, plus responsive frontend sites such as the Elegencia hotel landing page. Each project has a live demo on the Projects page.",
  },
  {
    q: "How do I start a project with him?",
    a: "Send a message through the contact form or WhatsApp describing what you want to build. He replies with questions, a suggested stack and a plan before any work starts.",
  },
];

export const categories = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-stack" },
  { id: "frontend", label: "Frontend" },
] as const;
