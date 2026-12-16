# Portfolio Research & Content Playbook
## Richard Michael Oniel — Senior Applied AI Engineer
**Prepared December 2026** · Original résumé + researched public technical sources

## 1. Professional positioning

The résumé has four complementary themes: nearly a decade of software engineering, distributed data and machine learning pipelines, enterprise generative AI systems, and recent LLM training/evaluation experience.

**Recommended professional headline**

> Senior Software Engineer | Applied AI & Machine Learning | LLM Evaluation | Production AI Systems

**Short introduction**

I design production-grade AI applications, evaluation workflows, and scalable machine learning platforms. My engineering background spans distributed data processing, backend services, model integration, retrieval-augmented generation, and automated AI quality evaluation. I focus on connecting model capability to dependable, maintainable software.

**Recruiter-facing summary**

A senior applied AI and software engineer with 9+ years of experience across backend development, machine learning, distributed data systems, and generative AI. Experience in LLM-powered agents, enterprise retrieval pipelines, model inference workflows, feature engineering, model evaluation and production reliability. Strong practical foundation in Python, PyTorch, FastAPI, Spark, SQL, cloud infrastructure, MLOps and automated testing.

**Target roles**

- Senior Software Engineer, Applied AI / Generative AI
- Senior Machine Learning Engineer
- Senior AI Platform Engineer
- LLM Evaluation / AI Quality Engineer
- Senior Backend Engineer, AI Infrastructure
- AI Training and Evaluation Specialist (contract)

These are suggested targets derived from the resume, not new employment claims.

## 2. Experience storytelling framework

| Role in supplied résumé | Narrative emphasis | Evidence to add if authorized |
|---|---|---|
| Independent Contractor — AI Training & Evaluation Specialist (May 2026–present) | Execution-based validation, rubric design, preference ranking, SFT feedback and model failure analysis | Sanitized test cases; original sample rubrics; benchmark methodology; reproducible demo |
| Abacus.AI — Senior Software Engineer, Applied AI (2023–2026) | Enterprise RAG, tool-calling agents, model adapters, inference operations and evaluation | Approved design diagrams; a public/synthetic RAG example; quality method; confirmed results |
| LiveRamp — Machine Learning Engineer (2020–2022) | Entity resolution, scalable features, probabilistic matching and privacy-aware ML | Synthetic record-linkage dataset; precision-recall chart; false-positive analysis |
| Meta — Software Engineer, Data & ML (2018–2020) | Production data pipelines, feature engineering, offline/online model validation and reliability | Public-dataset ranking example; dataset validation contract; clearly attributable scope |
| Metova — Junior Software Developer (2017) | Foundation in APIs, full-stack features, databases, tests and collaboration | Work sample you own or an independently built full-stack demo |

The company resources below provide industry context, **not proof of individual responsibilities or historical project details**. Do not cite a public employer product page as evidence that you personally built its products.

- Abacus.AI [Developer Platform Overview](https://abacus.ai/help/developer-platform/introduction): AI agent, chatbot and machine learning application context.
- Abacus.AI [Document Retrievers](https://abacus.ai/help/developer-platform/vector-store/document-retriever): semantic document retrieval and grounded response design.
- LiveRamp [Identity Resolution](https://docs.liveramp.com/identity/en/identity-resolution.html): public explanation of how identity resolution reconciles fragmented identifiers. Build your demo solely from synthetic data.
- Meta Engineering [Scaling the Instagram Explore recommendations system](https://engineering.fb.com/2023/08/09/ml-applications/scaling-instagram-explore-recommendations-system/): public engineering discussion of stages in retrieval and ranking. Published after the résumé's Meta employment dates; it is background reading only.

## 3. Technical case studies: what to show

All four case studies in the website are **reference designs based on résumé themes**, not representations of a specific proprietary implementation. Replace or extend them with actual evidence you are permitted to release.

For each case study, publish these elements:

1. **Problem:** user or business need and constraints.
2. **Contribution:** the scope you personally owned, versus what you supported or observed.
3. **Design:** a diagram with components, data flow and security boundaries.
4. **Engineering decisions:** alternatives, why you selected an approach, and failure-mode handling.
5. **Validation:** test method, dataset, baseline, evaluation metrics and limitations.
6. **Evidence:** your own code, permitted artifacts, screenshots of independently built demos and measured outcomes.
7. **Reflection:** what worked, what did not and what you'd improve.

Use concrete verified metrics when available, such as recall@k, groundedness, test pass rate, p95 latency, F1, throughput or cost per request. If not, write “measured using ...” only when true; otherwise call a metric a suggested measure. Avoid invented percentages, dollar savings, team sizes, confidential data, or unsupported claims.

### Flagship project roadmap (independent demo ideas, not completed projects)

| Project | Scope | Suggested stack | Public deliverables | Acceptance criteria |
|---|---|---|---|---|
| Grounded knowledge assistant | Upload a public/sample document set, index, retrieve with metadata filtering, answer with citations | React TS, FastAPI, PostgreSQL/pgvector, sentence-transformers or model provider | Architecture, runnable repo, evaluation set, screen recording | Cite the correct source on labeled examples; refuse/abstain when evidence is absent; isolate data |
| LLM evaluation regression harness | Versioned tasks and datasets; compare candidates; deterministic test runner plus human rubric | Python, pytest, MLflow, optional GitHub Actions | CLI/API, evaluation report, rubric, CI workflow | Scores reproducible with fixed inputs; failures separated by category; no untrusted execution outside sandbox |
| Synthetic entity matching | Generate fictitious records with controlled corruption, block candidates, train classifier and calibrate thresholds | Python, Spark, scikit-learn/XGBoost | Data generator, experiment notebook, PR curve, threshold analysis | Group-based splits; quantify candidate recall and final precision/recall; no real PII |
| Recommendation pipeline | Public licensed interactions, temporal train/test split, baseline and reranking | Python, Spark, PyTorch | Data documentation, scripts, offline metrics, model card | Time-aware evaluation without leakage; report precision@k/NDCG; reproducible run and error analysis |

Prioritize one flagship project and one deeper evaluation project before attempting all four. The website's embedded evaluation sandbox is intentionally small but provides working, transparent JavaScript calculation and a testable user interaction; it does not implement these larger systems.

## 4. Architecture and implementation recommendations

### Phase 1: current static portfolio (implemented)

- React + TypeScript: typed components and centralized content objects.
- Vite + Tailwind CSS: lightweight dev/build workflow, utility classes and semantic styles with reusable CSS tokens.
- Browser-only case filters, accessible native dialogs, stored theme selection and synthetic evaluation calculations.
- No backend database required. Email is a mailto link, with a clipboard action. No external analytics or runtime requests.
- Static HTTPS deployment serves `dist/`; local offline HTML is built separately.
- Profile JSON-LD metadata in `index.html` helps describe the person; verify canonical URL and preview metadata after buying/configuring your domain.

### Phase 2: optional backend (not implemented)

Add a service **only** when you have a requirement requiring trusted server execution. For an applied-AI demo, FastAPI is a natural choice aligned with your résumé.

```text
Browser (React + TS)
  -> HTTPS API (FastAPI)
      -> request validation / auth / rate limits
      -> retrieval and model adapters
      -> vector index / approved document store
      -> telemetry and redacted logs
      -> return structured results with citations
```

For email forms specifically, use a vetted form provider or a small backend endpoint with validation, spam protection, rate limits and explicit privacy notice. Never expose provider keys in React/Vite environment variables; VITE_* variables are bundled client-side. Do not implement a database, OAuth, Kubernetes or live chat just for the portfolio unless there is a real need.

A public live AI demo should use strict rate limits and budget caps, input length limits, data retention rules, server-only secrets, request timeouts, allowlisted tools and scoped access to indexed files. Do not let user-supplied code execute directly on the service host.

### Suggested repo structure for larger demos

```text
portfolio/           # This static website
rag-demo/            # Separate reproducible project
  api/
  web/
  evals/
  sample-docs/
  tests/
  docs/
ai-evaluation/       # Separate benchmark runner
  datasets/
  scorers/
  examples/
  tests/
  reports/
```

Separate demo repositories simplify deployment, dependency management, security and recruiter review. Link them from the case study after they're real and public.

## 5. Design system and usability

The implemented aesthetic is a dark-first engineering portfolio: charcoal-green canvas, high-contrast text, muted support colors, lime emphasis and original technical diagrams. The palette also includes a light theme.

- Visual hierarchy: first screen establishes identity and specialization; later sections show selected work, evaluation demo, career and skills.
- Buttons: make the primary action obvious (“Explore my work” or “Send an email”), with résumé as a clear secondary action.
- Cards: feature a meaningful architectural motif, a concise scope and a small set of relevant stack tags.
- Responsive: one-column layouts at narrow widths, collapsible navigation, adaptable cards, readable type and touch-friendly controls.
- Accessibility: keyboard-operable buttons and links, visible focus, skip link, accessible native dialogs, semantic tables, reduced-motion handling and no color-only result states. Verify WCAG 2.2 AA manually before claiming conformance.

### Content maintenance standards

Use plain English, active verbs, accurate technology names and concrete examples. Keep repeated buzzwords to a minimum. Change `profile.ts` for profile content, `caseStudies.ts` for work, and CSS tokens for visual style. Keep original images or screenshots only when you own them or are authorized to share them. Use an actual photograph if desired, not a fabricated face.

## 6. Curated research and implementation resources

Resource links were consulted from public official documentation for the portfolio build. Use them as an implementation reading list and for independent project research.

| Area | Official resource | How to apply it |
|---|---|---|
| TypeScript React | [React: Using TypeScript](https://react.dev/learn/typescript) | Type data records, component props and hooks; keep state scoped to interactive sections. |
| Styles | [Tailwind: installing with Vite](https://tailwindcss.com/docs/installation/using-vite) | Integrate the Vite plugin and use reusable components, CSS tokens and utility classes. |
| Production builds | [Vite: static site deployment](https://vite.dev/guide/static-deploy.html) | Generate static assets and connect hosting to the repository. |
| Accessibility | [W3C: WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Test keyboard access, contrast, resize, labels, focus order and target sizes. |
| Accessibility detail | [W3C: Focus appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance) | Make focused controls easy to identify. |
| Search visibility | [Google: ProfilePage structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page) | Describe the website's person; use canonical URL only after deployment. Rich result eligibility is not guaranteed. |
| GitHub presence | [GitHub: enhance your résumé with your profile](https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume) | Add a concise profile README and pin genuine repositories with clear setup instructions. |
| Repository quality | [GitHub: About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) | Document problem, installation, operation, examples and limitations. |
| AI quality | [OpenAI: Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) | Set objectives, datasets, metrics, comparative tests and repeated evaluation. |
| MLOps | [MLflow: Evaluation quickstart](https://mlflow.org/docs/latest/genai/eval-monitor/quickstart/) | Add domain-specific scorers and track evaluations across model/prompt changes. |
| Trace analysis | [MLflow: Evaluating production traces](https://mlflow.org/docs/latest/genai/eval-monitor/running-evaluation/traces/) | Evaluate retrieval and agent steps as well as final outputs, with appropriate privacy controls. |
| ML pipelines | [PyTorch tutorials](https://docs.pytorch.org/tutorials/) | Create an independently runnable model training, evaluation and save/load example. |
| Distributed ML | [Spark MLlib guide](https://spark.apache.org/docs/latest/ml-guide.html) | Build feature transformations, repeatable pipelines, evaluation and tuning. |
| API deployment | [FastAPI: Deployment concepts](https://fastapi.tiangolo.com/deployment/concepts/) | Add HTTPS, startup, restarts, resource planning and replication if a backend is needed. |

## 7. Launch checklist

### Content verification
- Verify exact name, roles, date ranges, company names, institution and location against your own records.
- Confirm the email is the desired public contact. The original résumé has a placeholder-format phone and a LinkedIn URL whose slug differs from the name; neither appears on the site. Confirm ownership and correct URL before adding links.
- Verify every claim, demo label, certification, image and repository link; disclose synthetic data clearly.
- Do not claim years, metrics, or projects beyond what you can support.
- Use an authorized, redacted résumé PDF if adding an actual download. The print view currently uses a condensed résumé based on supplied content.
- Add a real headshot only if you want to, and remove private identifiers from downloadable materials.

### Engineering
- Run npm ci, npm run typecheck, npm test, npm run build, npm run preview.
- Test filters, dialog open/close/Escape and focus return, theme persistence, timeline, evaluation model selector/threshold/reset, mobile navigation, résumé and email action.
- Test at 320, 390, 768, 1024 and 1440 px in relevant browsers; confirm no horizontal overflow.
- Check keyboard-only access, text sizing at 200%, contrast and reduced motion.
- Run Lighthouse and an accessibility scanner in your browser; manually resolve findings.
- Verify desktop and mobile pages, metadata, canonical URL, favicon, HTTPS, hosting settings and public contacts.
- Add a real, domain-specific Open Graph image and page URL after deployment.
- Consider a privacy notice if adding analytics, tracking or a live form.

## 8. Recommended first month

Week 1: verify résumé and public contact information, edit copy, choose optional domain, launch static site privately for review.

Week 2: build the synthetic evaluation harness project with unit tests and sampled test cases; record a short demo and document the limitations.

Week 3: build a small grounded RAG project with source citations and an evaluation dataset; add architecture, test evidence and specific measured results.

Week 4: polish repository READMEs, pin real repositories, compare referral feedback and refine case studies for the target role. Only publish what you are comfortable disclosing.
