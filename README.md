# Harshada Deshmukh – Portfolio

A responsive developer portfolio built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons. All content comes from your resume and lives in one file: `src/data/portfolio.js`.

## Quick start
```bash
npm install
npm run dev        # development server
npm run build      # production build into dist/
npm run preview    # preview the production build
```

## Structure
```
public/            favicon.svg, Harshada_Deshmukh_Resume.pdf
src/
  assets/images/   profile.svg (replace with your photo)
  components/      Navbar, Footer, Section, SectionHeading, Reveal
  sections/        Hero, About, Skills, Projects, Education, Achievements, Certifications, Contact
  data/portfolio.js  ALL editable content
  hooks/           useTypewriter, useActiveSection
  utils/           validate.js, icons.js
```

## Notes
- Contact form: validates name, email and message, then opens the visitor's email app (mailto). It has no server, so nothing is stored.
- Project cards link to your GitHub profile until you add `github` / `live` URLs in `portfolio.js`.
- The profile image is a placeholder with your initials.
