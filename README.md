# Ayush Sharma — Developer Portfolio

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r185-000000?style=flat&logo=three.js&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-0055FF?style=flat&logo=framer&logoColor=white)

A dark-themed personal portfolio built with **React 19**, **Vite**, **Tailwind CSS**, and **Three.js**. It renders immediately using a bundled fallback snapshot, quietly syncs live project and certification metadata from a separate GitHub README, and features a sticky navigation bar, curated flagship showcase, interactive project and credential modals, an inline resume preview, and an accessible contact form.

**Live Demo:** [https://ashrma0502.vercel.app](https://ashrma0502.vercel.app/)

---

## Features

- **Instant Render + Resilient Remote Sync:** Boots from `src/data/fallback.json` with zero blocking splash screen, then refreshes from `ashrma0502/My-Projects/main/README.md` with a 6s `AbortController` timeout and 30-minute `sessionStorage` TTL cache.
- **Sticky Navigation & Scroll Progress:** Active-section `IntersectionObserver` highlighting, reading progress bar, responsive mobile drawer, and Resume preview button.
- **Curated Projects Showcase:** 2×2 **Flagship Builds** spotlight (`FraudShield`, `Nexus`, `Smart Sign Language Translation System`, `World Bank Data Pipeline`), search by name/stack, category filters with counts, collapsible Learning Archive, and detail modal.
- **Tiered Certifications & Verification:** Highlights proctored Microsoft Azure & HackerRank credentials separately from programs and course completions, with copyable IDs, verification links, and on-demand previews for large original files.
- **Experience & Education:** Paired timeline covering internships/programs and GLA University B.Tech CSE (AI & ML).
- **Inline Resume Preview:** Modal PDF preview plus direct download and open-in-tab actions.
- **Accessible & Performant:** `prefers-reduced-motion` support across Framer Motion, Lenis, cursor, and WebGL; single guarded Hero particle field (1,500 particles, `dpr` capped, ErrorBoundary + context-loss fallback); lightweight CSS backdrop for Skills; `cursor: none` scoped strictly to active fine-pointer sessions; slim styled scrollbar; visible `:focus-visible` rings; skip link; SEO meta, Open Graph, `Person` JSON-LD, `robots.txt`, `sitemap.xml`, and `vercel.json` security headers.
- **Hardened Contact Form:** Web3Forms integration with `2000`-character message limit + counter, explicit error UI with `mailto:` fallback, env-key validation, `botcheck` honeypot, `aria-live` announcements, and one-click copy-email button.

---

## Project Structure

```text
My-Portfolio/
├── public/
│   ├── Ayush_Sharma_Resume.pdf   # Resume PDF (previewed + downloadable)
│   ├── favicon.svg               # SVG monogram favicon
│   ├── robots.txt                # Crawler instructions
│   └── sitemap.xml               # Canonical sitemap
├── src/
│   ├── components/
│   │   ├── CertificateModal.jsx  # Credential preview, ID copy & verify links
│   │   ├── Cursor.jsx            # Zero-rerender spring cursor (fine pointers only)
│   │   ├── ErrorBoundary.jsx     # App & WebGL error boundary
│   │   ├── HeroScene.jsx         # 1,500-particle Three.js hero backdrop
│   │   ├── Icons.jsx             # Inline SVG GitHub & LinkedIn icons
│   │   ├── Navbar.jsx            # Sticky glass navbar + scroll progress + drawer
│   │   ├── ProjectMedia.jsx      # Image slot + category-themed visual fallback
│   │   ├── ProjectModal.jsx      # Project overview & link modal
│   │   ├── ResumeModal.jsx       # Inline PDF resume preview + download
│   │   └── SkillsScene.jsx       # Lightweight CSS grid/glow backdrop
│   ├── data/
│   │   └── fallback.json         # Bundled snapshot matching My-Projects/README.md
│   ├── hooks/
│   │   └── useGithubReadme.js    # Initial snapshot + background remote sync
│   ├── lib/
│   │   ├── constants.js          # Profile, roles, expertise, skills, experience, edu
│   │   └── github.js             # Timeout, TTL cache, parser & normalizer
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx         # Experience & Education side-by-side timeline
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── vercel.json                   # Security headers, cache rules & SPA rewrite
├── package.json
├── tailwind.config.js
├── vite.config.js
├── postcss.config.js
├── eslint.config.js
└── .npmrc                        # legacy-peer-deps=true (for eslint@10 + eslint-plugin-react@7)
```

---

## Getting Started

```bash
git clone https://github.com/ashrma0502/My-Portfolio.git
cd My-Portfolio
npm install
cp .env.example .env
# Add your VITE_WEB3FORMS_ACCESS_KEY to .env
npm run dev
```

> **Note on `.npmrc`:** `legacy-peer-deps=true` currently resolves a peer-dependency mismatch between `eslint@10` and `eslint-plugin-react@7.37` (which declares `eslint <= 9.7`). React 19 itself is supported natively by `@react-three/fiber@9`, `@react-three/drei@10`, and `framer-motion@13`.

### Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start Vite dev server            |
| `npm run build`   | Production build to `dist/`      |
| `npm run preview` | Preview production build locally |
| `npm run lint`    | Run ESLint across `src/`         |

---

## Remote Data Schema (`ashrma0502/My-Projects`)

`src/lib/github.js` extracts `<!-- PROJECTS_JSON ... PROJECTS_JSON_END -->` and `<!-- CERTIFICATES_JSON ... CERTIFICATES_JSON_END -->` from `My-Projects/README.md`, falling back seamlessly to `src/data/fallback.json`.

- **Project fields:** `name`, `shortName`, `tagline`, `description`, `image` (optional), `repo`, `links` (`live`, `frontend`, `backend`), `techStack`, `type` (`personal` | `college` | `hackathon`), `order`, `featured`, `archive`.
- **Certificate fields:** `title`, `issuer`, `category`, `date`, `issuedDate`, `credentialId`, `verifyLabel`, `verifyUrl`, `fileUrl`, `previewUrl`, `folder`, `fileType` (`pdf` | `image`), `largeAsset`, `featured`, `note`, `skills`. Legacy `{ issuer, folder }` objects remain supported.

---

## Deployment

Set `VITE_WEB3FORMS_ACCESS_KEY` in your hosting environment (e.g., Vercel), with build command `npm run build` and output directory `dist`. `vercel.json` supplies SPA rewrites, security headers, and static asset cache headers (`X-Frame-Options: SAMEORIGIN` so the inline PDF resume preview works cleanly).

## Connect

- **GitHub:** [github.com/ashrma0502](https://github.com/ashrma0502)
- **LinkedIn:** [linkedin.com/in/ashrma0502](https://www.linkedin.com/in/ashrma0502/)
- **Email:** ashrma0502@gmail.com
