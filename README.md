# Richard Michael Oniel — Applied AI Engineering Portfolio

A recruiter-focused, responsive portfolio built with React, TypeScript, Tailwind CSS and Vite. It presents a résumé-based professional narrative with interactive reference case studies, a deterministic evaluation sandbox, a career timeline, a technical toolkit, and a print-friendly résumé.

**This is a private draft of the portfolio.** It has not been published. The source experience is the résumé supplied by Richard. Illustrative architecture and synthetic demonstration data are clearly identified, and no proprietary employer screenshots, code, metrics, or client data are included.

## Quick start

Requirements: Node.js 22.12+ (Node 22 or 24 LTS recommended), npm.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). No API keys, accounts, databases, or server are needed.

```bash
npm run typecheck       # TypeScript checks
npm test                # deterministic scoring tests
npm run build          # typecheck and deployable static build in dist/
npm run preview        # serve the production build locally
npm run build:offline  # single HTML file in offline/index.html
```

For a quick offline check, open the supplied standalone HTML file in a browser. If a browser limits local storage or clipboard access for file URLs, use the development/preview server for full behavior.

## Project anatomy

```text
richard-ai-portfolio/
├── README.md
├── package.json
├── package-lock.json
├── index.html                       Static SEO metadata, favicon
├── vite.config.ts                   React + Tailwind + build modes
├── tsconfig.json                    Strict TypeScript
├── src/
│   ├── main.tsx                     React entrypoint
│   ├── App.tsx                      Page composition
│   ├── styles.css                   Design tokens, component styles, responsive/print rules
│   ├── data/
│   │   ├── profile.ts               Name, contact, career, education, skills
│   │   └── caseStudies.ts           Typed case-study definitions
│   ├── lib/
│   │   └── evaluation.ts            Synthetic dataset and scoring functions
│   └── components/
│       ├── Layout.tsx               Header, responsive nav, theme, footer, tags
│       ├── Hero.tsx                 Hero and reference architecture
│       ├── Work.tsx                 Category filter, case cards, accessible modal
│       ├── EvaluationLab.tsx        Model selector, threshold, scores and table
│       ├── Experience.tsx           Timeline, education and expertise
│       └── Contact.tsx              Contact and printable résumé
├── tests/evaluation.test.ts          Unit tests
├── docs/PORTFOLIO_PLAYBOOK.md         Content, research, architecture, launch roadmap
└── .github/workflows/ci.yml          GitHub Actions quality gate
```

## How to edit the portfolio

| Change | File / location |
|---|---|
| Name, location, email, biography, links | `src/data/profile.ts` |
| Job experience, education, technologies | `src/data/profile.ts` |
| Technical projects/case studies | `src/data/caseStudies.ts` |
| Synthetic model benchmark and weights | `src/lib/evaluation.ts`; update the rubric display in `EvaluationLab.tsx` if weights change |
| Page order and features | `src/App.tsx` |
| Brand colors, typography, radius, responsive settings | `src/styles.css` (CSS variables and Tailwind theme) |
| SEO title, description, social metadata, structured person data | `index.html` |
| Add a public résumé PDF | Copy a verified, redacted PDF to `public/resume.pdf`, set `profile.links.resume` to `./resume.pdf` and rebuild |
| Add GitHub or LinkedIn URL | Verify it belongs to you; set the relevant field in `profile.links` |
| Hero positioning | `profile.headline` and `profile.intro` in `src/data/profile.ts` |

The résumé preview is generated from the same content data as the site. Use the Résumé link to expand it, then select **Print / Save PDF**. Browser print rules hide all non-résumé sections. The exported print summary is an edited digest, not a verbatim replacement for the original résumé.

### Insert a new case study
Add a unique object to `caseStudies` with the required typed fields. Choose a supported category and visual or extend the relevant union and `CaseVisual` component. Include the actual problem, responsibilities, approved architecture, engineering decisions and verifiable outcomes. Do not fill unverified metrics with estimated values. If the work is conceptual, add that label and use suggested measures rather than claimed results.

### Deployment

The portfolio is a static frontend. Use GitHub Pages, Vercel, Netlify, Cloudflare Pages or any HTTPS static host. Push the source to a repository you control, then configure the host:

- Install command: `npm ci`
- Build command: `npm run build`
- Output/publish directory: `dist`
- Node version: 22 (22.12+) or 24 LTS.

No fallback SPA rewrite is required; navigation uses fragment links on a single page. Set the deployment's canonical URL and social-preview image in `index.html` after you have a final domain and an image you are allowed to publish. For GitHub Pages, deploy `dist` with your own Pages workflow. The provided workflow performs checks but intentionally does not publish.

Read [PORTFOLIO_PLAYBOOK.md](docs/PORTFOLIO_PLAYBOOK.md) for curated official resources, messaging, portfolio project plan, privacy and launch checklist.

## Quality and privacy notes

- No live model API, backend, or data collection. Contact opens a mail client; email clipboard copying is provided separately with a graceful fallback.
- The evaluation sandbox uses five invented sample tasks and invented ratings solely to demonstrate the scoring logic. It is not an actual benchmark or evaluation of real models.
- The case studies describe **experience themes**, not independently verified projects or reported business impact. The proposed workflow designs are illustrative.
- The supplied résumé's phone number appears to be a placeholder; its LinkedIn URL has a different name string. Both were intentionally omitted until verified. Only city/state/country and résumé email are shown.
- No stock photograph or fabricated personal headshot. The visuals are original CSS/HTML technical diagrams and iconography.
- Employer names are used as résumé history; no claim of endorsement, partnership, source code access, or confidential knowledge is made.
- Replace or remove any public contact information or role detail you do not wish to share before deployment.
