# Client Website Project: Harbor & Hearth Studio

This repository contains a complete client website project built from discovery to deployment as a portfolio case study.

## Live Project
- Production URL: https://harbor-hearth-studio.netlify.app (replace with your deployed URL)

## Website Features
- 5 core pages: Home, About, Services, Portfolio, Contact
- Additional pages: Privacy, Terms, 404
- Mobile-first responsive design
- Tailwind CSS setup with build pipeline
- Netlify-ready contact form with client-side validation
- SEO essentials: meta tags, canonical URLs, robots.txt, sitemap.xml
- Social links and analytics placeholder
- PWA basics: favicon and web manifest

## Project Structure
- `src/`: static site source files
- `deliverables/`: planning, strategy, handoff, and case-study docs

## Tech Stack
- HTML5
- Tailwind CSS
- Vanilla JavaScript
- Netlify deployment configuration

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Build CSS:
   ```bash
   npm run build
   ```
3. During development, watch styles:
   ```bash
   npm run watch:css
   ```

## Deployment (Netlify)
1. Push repository to GitHub.
2. Create a new Netlify site from the repository.
3. Build command: `npm run build`
4. Publish directory: `src`
5. Enable form detection after first deploy.
6. Replace analytics ID (`G-XXXXXXXXXX`) with your real GA4 property ID.
7. Update canonical URLs and sitemap domain if using a custom domain.

## Handoff Artifacts
All required project deliverables are inside `deliverables/`, including:
- proposal and timeline
- discovery and strategy docs
- technical spec
- design/prototype notes
- client training and maintenance plans
- case study and performance report

## Notes
- Placeholder brand and client details are included so you can tailor to your real chosen business/non-profit.
- Lighthouse report template is included; run final audits after deployment.

# assignment
