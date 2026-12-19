<div align="center">

<a href="https://ahmedkhaledhussein.vercel.app/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/logo-dark.svg" />
    <img src="docs/readme/logo-light.svg" width="190" alt="AK logo" />
  </picture>
</a>

<h1>Ahmed Khaled Hussein</h1>

<p><strong>Software Engineer · Full Stack Developer</strong><br />Computer Science student at Arab Open University — Cairo, Egypt</p>

<p>
  <a href="https://ahmedkhaledhussein.vercel.app/"><img alt="Visit the live site" src="https://img.shields.io/badge/Live_site-ff5a1a?style=for-the-badge" /></a>
  <a href="https://ahmedkhaledhussein.vercel.app/Ahmed_Khaled_Hussain_CV.pdf"><img alt="Download my CV" src="https://img.shields.io/badge/Download_CV-242428?style=for-the-badge" /></a>
  <a href="https://www.linkedin.com/in/ahmedkhaledhussein/"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-242428?style=for-the-badge" /></a>
</p>

<a href="https://ahmedkhaledhussein.vercel.app/">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/hero-light.webp" />
    <img src="docs/readme/hero-dark.webp" width="100%" alt="The portfolio home page" />
  </picture>
</a>

<p>
  <a href="#projects">Projects</a> ·
  <a href="#highlights">Highlights</a> ·
  <a href="#built-with">Built with</a> ·
  <a href="#run-it-locally">Run it locally</a> ·
  <a href="#project-structure">Structure</a> ·
  <a href="#contact">Contact</a>
</p>

</div>

## About

This is the full source of my personal website. I build complete digital products and work across AI, web development and design. The site presents my projects, services, journey and certificates in Arabic and English.

## Projects

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://foxcinema-3d.vercel.app/#/home"><img src="public/images/projects/project-fox-cinema-800.webp" width="100%" alt="FOX Cinema 3D" /></a>
      <h3>FOX Cinema 3D</h3>
      <p>Movie discovery, a 3D auditorium that previews the view from each seat, and a demo booking flow.</p>
      <p><sub>JavaScript · Three.js · TMDb API · Node.js</sub></p>
      <p><a href="https://foxcinema-3d.vercel.app/#/home"><strong>Live site</strong></a> · <a href="https://github.com/AhmedKhaledHussein/Fox-cinema-3D">Source</a></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://brghr.vercel.app"><img src="public/images/projects/project-brghr-800.webp" width="100%" alt="BRGHR Restaurant Website" /></a>
      <h3>BRGHR Restaurant Website</h3>
      <p>Restaurant ordering platform with real-time order tracking and an admin dashboard.</p>
      <p><sub>React · TypeScript · MongoDB · Tailwind CSS</sub></p>
      <p><a href="https://brghr.vercel.app"><strong>Live site</strong></a></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://aou-planner.vercel.app"><img src="public/images/projects/project-aou-planner-800.webp" width="100%" alt="AOU Computer Science Study Planner" /></a>
      <h3>AOU Study Planner</h3>
      <p>Academic progress dashboard and study roadmap for Arab Open University students.</p>
      <p><sub>Next.js · React · TypeScript · Tailwind CSS</sub></p>
      <p><a href="https://aou-planner.vercel.app"><strong>Live site</strong></a> · <a href="https://github.com/AhmedKhaledHussein/aou-planner">Source</a></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://scented-realms.vercel.app"><img src="public/images/projects/project-scented-realms-800.webp" width="100%" alt="Scented Realms" /></a>
      <h3>Scented Realms</h3>
      <p>Luxury perfume store concept with interactive 3D details and motion.</p>
      <p><sub>React · TypeScript · TanStack Start · Three.js · Motion</sub></p>
      <p><a href="https://scented-realms.vercel.app"><strong>Live site</strong></a></p>
    </td>
  </tr>
</table>

## Highlights

- **Opening sequence.** The logo is drawn in outline, fills with colour, then flies into the navigation bar.
- **Two languages.** Arabic reads right to left and English left to right, each with its own typefaces.
- **Two themes.** Dark and light, remembered between visits.
- **Scroll-driven motion.** Project cards stack, headline type travels with the page, and certificate previews follow the pointer.
- **Light to load.** Only the chosen theme and typeface are downloaded, and motion rests while it is off screen.
- **Accessible.** Works with a keyboard and respects the reduced-motion setting.

## Built with

| Area | Tools |
| --- | --- |
| Framework | React 19, TanStack Start, TanStack Router |
| Language | TypeScript |
| Styling | CSS, Tailwind CSS 4 |
| Motion | Custom scroll engine, Lenis, CSS animations |
| Icons | Lucide, Simple Icons |
| Build and hosting | Vite, Vercel |

## Run it locally

You need Node.js 22.12 or newer.

```bash
git clone https://github.com/AhmedKhaledHussein/Ahmed-Khaled-Portfolio.git
cd Ahmed-Khaled-Portfolio
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run lint` | Checks the code |
| `npm run cv` | Rebuilds the CV from `docs/cv/cv.html` (needs Google Chrome) |

## Project structure

```text
src/
├── components/cinema/   Page sections and the motion engine
├── data/site.ts         Projects, services, experience and certificates
├── i18n/                Arabic and English text
├── themes/              Dark and light colours
├── fonts/               Arabic typeface
├── lib/boot.ts          Loads the chosen theme and language first
└── routes/              Pages
public/                  Images, certificates and the CV
docs/                    CV source and design notes
```

**Adding a project:** add one entry to `src/data/site.ts`, then two images with the same name in `public/images/projects`, ending in `-800.webp` and `-1500.webp`.

## Contact

I am open to opportunities in web development, AI and design.

[Portfolio](https://ahmedkhaledhussein.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/ahmedkhaledhussein/) · [GitHub](https://github.com/AhmedKhaledHussein) · [Email](mailto:Ahmed.khaaledh@gmail.com)

<div align="center">
  <sub>© 2026 Ahmed Khaled Hussein</sub>
</div>
