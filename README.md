<<<<<<< HEAD
# Simran — Editorial Developer Portfolio

A dark, editorial portfolio inspired by the reference screenshot: monochrome portrait, oversized serif name, fine grid, restrained amber accents and clean project listings.

## Stack
- React + TypeScript + Vite
- Tailwind CSS
- GSAP ScrollTrigger
- Framer Motion
- Lucide React icons

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Personalise before publishing
Edit `src/data.ts`:
- Replace the email, GitHub and LinkedIn placeholders.
- Add verified project repository/demo links and confirmed feature descriptions.
- The CVInsight repository link is populated from the previously supplied project URL.
- Other project feature descriptions remain deliberately cautious pending repository review.

Add your actual resume PDF at `public/Simran-Resume.pdf`. The download link is already wired to this filename.

## Portrait assets
- `public/images/simran-portrait.png`: transparent monochrome portrait cutout made from the supplied studio photograph, layered directly over the black hero background with a halftone dot overlay.
- `public/images/casual-photo.jpeg` and `lifestyle-photo.jpeg`: optional supplied photographs retained for future use.

## GitHub
```bash
git init
git add .
git commit -m "Create editorial developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/simran-portfolio.git
git push -u origin main
```

## Vercel
Import the GitHub repository into https://vercel.com/ and use:
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Notes
- The contact link opens the visitor's email application; no fake backend contact form is included.
- GitHub contribution statistics are not fabricated or embedded.
- Resume file and social links must be replaced with verified values before launch.
- The source ZIP was generated, but dependency installation and a production build still need to be run locally.


## Current project selection
Only CVInsight and Docker Full Stack Application are displayed. The Docker project repository link should be added after you share/confirm its GitHub URL.
=======
# Portfolio
>>>>>>> 38e7c74b8e078b77844489e84e4f5acca24c6340
