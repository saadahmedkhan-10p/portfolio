# Saad Ahmed Khan — Portfolio

A dark editorial portfolio for **Saad Ahmed Khan**, Staff Test Consultant | QA Automation Engineer.

## Stack

- Next.js App Router + React + TypeScript
- Custom CSS design system
- Motion for restrained scroll and interface transitions
- React Three Fiber / Three.js for the interactive hero sculpture
- Lucide icons
- Vercel deployment

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before publishing

1. Review every CV-derived statement and achievement for accuracy.
2. Add the supplied current CV at `public/resume/SaadAhmedKhan_Resume_v3.pdf`.
3. Replace `example.com` in `src/app/layout.tsx` with the production domain.
4. Confirm LinkedIn URL and contact details.
5. Add only approved screenshots and public demo links to the case studies.
6. Run `npm run build` and manually test the site at desktop, tablet and mobile sizes.
7. Connect the GitHub repository to Vercel and deploy.

## Content

Professional history and skills are maintained in `src/content/`. Project case studies are in `src/content/projects.ts`. Keep claims aligned with the source CV and clearly distinguish independent concepts from client or employer work.

## Notes

- CINÉVIEW is labelled as an independent concept with a simulated booking flow.
- PaisaPilot and IQAF/ICIA are presented as independent/quality engineering work, not client endorsements.
- The 3D hero is decorative and should not block access to any content.
- The site has no database or contact form backend. Contact is via email and LinkedIn.
- Recruiter view currently provides a compact positioning cue; it does not remove or conceal content.
