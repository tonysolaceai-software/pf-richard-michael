# Verification of delivered build

The delivery was built and checked on December 16, 2026.

- TypeScript strict checks: passed.
- Vitest evaluation calculation tests: 3 passed.
- Vite production build: passed.
- Vite offline single-file build: passed.
- Chromium smoke test: case study filtering, dialog open/close via Escape and focus return, theme switching and persisted preference, candidate selection, threshold updates, reset, mobile navigation, résumé link expansion, print CSS, no JavaScript page errors in the tested interactions.
- Offline HTML opened from a file URL and rendered at 320, 390, 768, 1024, and 1440 px without horizontal page overflow. A filter and candidate change also worked from the offline file.
- Visually inspected dark desktop, light desktop and narrow mobile layouts.

Not a formal WCAG audit: review focus, contrast and assistive-technology behavior across additional browsers before claiming compliance. A live email client, external links and real-model inference depend on external systems; no message was sent and no live inference call was made. Synthetic scoring is demonstration data only.

Reproduce the unit checks with `npm ci && npm test && npm run build`. For browser checks, use the testing instructions in PORTFOLIO_PLAYBOOK.md.
