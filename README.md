# Kevin Owona – IT Infrastructure, Systems & Cloud Portfolio

Live site: https://kevinowona.com/

Bilingual (English/French) personal portfolio built with Next.js, React, TypeScript and Tailwind CSS. The portfolio emphasizes systems administration, networking, virtualization and cloud, while preserving software development and automation experience.

## Profile

- Computer Systems Technician – Networking (Co-op), Algonquin College — in progress since September 2026.
- Master's degree in Telecommunications and Networking (2021).
- Microsoft Certified: Azure Fundamentals (AZ-900).
- RHCSA (EX200) and AZ-104: in preparation.

## Featured infrastructure labs (in progress)

- [Hybrid Enterprise Infrastructure](https://github.com/KevFranck/hybrid-enterprise-infrastructure)
- [Secure Enterprise Linux Infrastructure](https://github.com/KevFranck/secure-enterprise-linux-infrastructure)
- [Hybrid Azure Enterprise Infrastructure](https://github.com/KevFranck/azure-hybrid-enterprise-infrastructure)

Lab documentation distinguishes completed setup from planned work. The site also preserves client and volunteer projects in application development and automation.

## Local development

```bash
git clone https://github.com/KevFranck/final-portfolio.git
cd final-portfolio/portfolio
npm ci
npm run dev
```

Visit http://localhost:3000. Use `npm run lint` and `npm run build` before deployment.

## Deployment

Hostinger hosts the Next.js application from the `main` branch, with `portfolio/` as the application directory. Review changes in a separate branch before merging to production.

Content and translations: `portfolio/data/portfolio.ts`.
