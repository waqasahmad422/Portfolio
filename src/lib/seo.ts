import type { Metadata } from "next";
import { faqs, projects, site, type Project } from "@/data/site";

type PageMeta = { title: string; description: string; path: string; image?: string };

/** Per-page metadata: title, description, canonical URL and social previews. */
export function pageMetadata({ title, description, path, image = site.ogImage }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: `${site.name}, ${site.role}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [image],
    },
  };
}

const abs = (path: string) => new URL(path, site.url).toString();

export const ids = {
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
};

export function personSchema() {
  return {
    "@type": "Person",
    "@id": ids.person,
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    url: site.url,
    image: abs(site.portrait),
    email: `mailto:${site.email}`,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.countryCode,
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Peshawar" },
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "BS Computer Science" },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certificate",
        name: "Advanced Web Development",
        recognizedBy: { "@type": "Organization", name: "National Vocational and Technical Training Commission (NAVTTC)" },
      },
    ],
    knowsAbout: [
      "Full-stack web development",
      "MERN stack",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PHP",
      "MySQL",
      "JavaScript",
      "TypeScript",
      "Responsive web design",
      "SEO",
    ],
    sameAs: [site.social.github, site.social.linkedin],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: site.url,
    name: `${site.name} | ${site.role}`,
    description: site.description,
    inLanguage: "en",
    author: { "@id": ids.person },
    publisher: { "@id": ids.person },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqSchema(list = faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function projectSchema(p: Project) {
  return {
    "@type": "CreativeWork",
    "@id": abs(`/projects/${p.slug}#work`),
    name: p.title,
    description: p.description.join(" "),
    url: abs(`/projects/${p.slug}`),
    image: abs(p.image.src),
    creator: { "@id": ids.person },
    keywords: p.tech.join(", "),
    sameAs: [p.live, ...(p.repo ? [p.repo] : [])],
  };
}

export function projectListSchema() {
  return {
    "@type": "ItemList",
    name: `Projects by ${site.name}`,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: abs(`/projects/${p.slug}`),
      name: p.title,
    })),
  };
}

export { abs };
