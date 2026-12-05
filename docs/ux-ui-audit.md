# UX/UI iteration 1 — conversion and accessibility

Baseline: main commit d9b2d0018d22482405a2267aba73bc8475e8d978.

## Audit findings and reversible changes

| Change | Reason | Reversal |
|---|---|---|
| Two bilingual audience paths and prefilled email subjects | Help recruiters and SME clients reach a relevant contact action without a form or new backend | Revert portfolio-page.tsx changes |
| Resume request fallback | Replace dead resume action with an email request until a public CV is supplied; retain download behavior when configured | Revert fallback in portfolio-page.tsx |
| Compact responsive hero and no perpetual card animation | Reduce visual overload and improve scanning | Revert hero class changes |
| Project jump links and outcomes moved above detail | Preserve all case-study text while making projects easier to find and assess | Revert portfolio-page.tsx and project-card.tsx changes |
| Mobile menu inert when closed, focus restoration on Escape, constrained scrolling | Avoid invisible tab stops and improve small-screen navigation | Revert site-header.tsx changes |
| Language links and localized navigation labels | Improve assistive technology context and touch targets | Revert language-switcher.tsx and header changes |
| Add infrastructure SEO keywords | Match current professional positioning while retaining existing keywords | Revert locale layout metadata |
| Touch-only hover fix | Avoid sticky hover movement | Revert appended CSS |

No new dependencies, data collection, backend, route removal, project removal or dependency version changes. Existing EN/FR routes, phone/email/social links and certification references remain.

## Validation

- CI: npm ci, ESLint, Next.js build, full and production npm audits.
- Manual checks before deployment: /, /en, /fr; viewport widths 320, 375, 768, 1024, 1440; keyboard navigation and Escape; scrollable mobile menu; project anchors; recruiter/client email subjects; resume request; existing links; compare all content.
- Measure live Lighthouse accessibility and performance after deployment; no scores claimed without actual browser results.
- Production rollback: revert the merge commit in main, letting Hostinger redeploy the preceding version. Do not force-push main.
