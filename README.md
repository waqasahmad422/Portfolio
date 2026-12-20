# Waqas Ahmad Shah — Portfolio

Personal portfolio of Waqas Ahmad Shah, full-stack web developer (MERN and PHP).
Built with **Next.js (React)**, **TypeScript** and **Tailwind CSS v4**. Every page is pre-rendered as static HTML, so it is fast and fully readable by search engines and AI assistants.

Live: https://waqasahmadshah.vercel.app/

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
npm start          # serve the production build
```

Deploy: push to GitHub with the Vercel project connected. `vercel.json` tells Vercel this is a Next.js app.

## Structure

```
src/data/site.ts        ALL content: profile, skills, services, projects, FAQ, education
src/app/                pages (App Router)
  page.tsx              /            home
  about/page.tsx        /about
  services/page.tsx     /services    services, process, FAQ
  projects/page.tsx     /projects    filterable project grid
  projects/[slug]/      /projects/…  one page per project (generated from site.ts)
  contact/page.tsx      /contact     contact form + WhatsApp
  sitemap.ts, robots.ts, manifest.ts, llms.txt/route.ts
  globals.css           Tailwind import + the colour tokens (light and dark)
src/components/         header, footer, cards, form, FAQ, JSON-LD, UI primitives
src/lib/seo.ts          per-page metadata and schema.org structured data
public/                 images, CV.pdf
```

## Editing content

Almost everything is in `src/data/site.ts`:

- **Add a project:** add an object to `projects` and a ~900px-wide WebP screenshot to `public/images/projects/`. Its page, card, sitemap entry, structured data and llms.txt entry are created automatically. Add `repo` for a "Source code" button and `demoLogins` for a demo login box.
- **Services, skills, FAQ, education:** edit the matching arrays.
- **Contact:** `email`, `phone`, `whatsapp` and `formEndpoint` (FormSubmit) on `site`.

## Design

One palette only: warm white, near-black and one brown accent, with a dark mode.
Colours are CSS variables in `src/app/globals.css` and are used through Tailwind tokens (`bg-canvas`, `text-ink`, `text-muted`, `bg-brand`, `border-line` …). Do not use Tailwind's default colour classes, so the palette stays consistent.

## SEO, AEO and GEO

- **SEO:** unique title, description and canonical URL per page; Open Graph and Twitter cards; `sitemap.xml` (with images) and `robots.txt`.
- **Structured data (JSON-LD):** `Person`, `WebSite`, `ProfilePage`, `AboutPage`, `ContactPage`, `ProfessionalService` with an offer catalogue, `FAQPage`, `ItemList`, `CreativeWork` per project and `BreadcrumbList` on inner pages.
- **AEO (answer engines):** an answer-first "At a glance" block on the home page and FAQ sections with short, factual answers.
- **GEO (AI search):** `/llms.txt` summarises the site in plain text, `robots.txt` explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended …), and facts are stated consistently across pages so assistants can cite them.

After deploying, submit `https://waqasahmadshah.vercel.app/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Accessibility

Keyboard navigable with a skip link and visible focus, one `h1` per page, labelled form fields, reduced-motion support and light/dark themes. Checked with axe-core (WCAG 2.1 AA): no violations.
