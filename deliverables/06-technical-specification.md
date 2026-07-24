# Technical Specification

## Stack
- HTML5 static multi-page architecture
- Tailwind CSS v3 build pipeline
- Vanilla JavaScript for UI interactions and form validation
- Netlify for hosting and form processing

## Directory Layout
- `src/`: pages and assets
- `src/assets/css/input.css`: Tailwind source
- `src/assets/css/styles.css`: compiled CSS output
- `src/assets/js/main.js`: shared interaction script

## Build Commands
- `npm run build`: compile production CSS
- `npm run watch:css`: watch mode for development

## SEO Implementation
- Unique page titles and meta descriptions
- Canonical tags for key pages
- Open Graph metadata on homepage
- robots.txt and sitemap.xml

## Security and Privacy
- Honeypot field on contact form
- No sensitive data stored in frontend code
- Legal policy pages included

## Deployment
- Netlify publish directory: `src`
- Build command: `npm run build`
- Optional custom domain and HTTPS enabled by Netlify
