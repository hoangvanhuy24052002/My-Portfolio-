# Hoang Van Huy – Portfolio

My personal portfolio website. I'm an entry-level **Java developer** (Spring Boot, Spring Security, Spring Data JPA) and a Computer Science and Information Systems graduate from Douglas College, BC, Canada.

**Live site:** https://huyhoang-port.vercel.app

![Portfolio preview: 3D starfield that warps as you scroll](docs/preview.gif)

## What's on the site

- **About:** my background, education and what I'm looking for
- **Projects:** my work with links to the code, including my main project, the [Spring Boot Banking App](https://github.com/hoangvanhuy24052002/spring-boot-banking-app)
- **Skills:** backend, frontend and mobile, databases and tools, grouped by area
- **Contact:** email, phone, GitHub, LinkedIn and a message form that opens your email app
- **Resume:** a downloadable PDF of my CV

## Highlights

- **3D starfield background**, written from scratch with the Canvas 2D API and no libraries. Stars are projected with a perspective divide, speed up into "warp" streaks as you scroll, and tilt with the mouse.
- **Smooth and battery-friendly:** runs at 60 FPS, pauses when the browser tab is hidden, uses fewer stars on phones, and shows still stars for visitors who turn off animations (`prefers-reduced-motion`).
- **Dark "space" theme** with readable glass panels, a responsive layout and a mobile menu.

## Tech stack

- React 19 with function components and hooks (`useEffect`, `useRef`, `useState`)
- Vite 6 for development and builds
- Plain CSS, one stylesheet per section, with the Nunito font

## Project structure

```
src/
├── data.js          # all personal content (profile, projects, skills) in one place
├── App.jsx          # page layout and footer
├── components/
│   ├── Header.jsx   # fixed navigation bar with a mobile menu
│   └── StarField.jsx # 3D canvas starfield behind the whole page
├── sections/        # Hero, About, Projects, Skills, Contact
└── styles/          # one CSS file per section
public/
└── Hoang_Van_Huy_CV.pdf
```

To update the site's content, such as adding a project or a skill, edit `src/data.js`. The components don't need to change.

## Run it locally

```bash
npm install
npm run dev      # starts the dev server at http://localhost:5173
npm run build    # production build into dist/
```

## Contact

- Email: hoangvanhuy2405@gmail.com
- GitHub: [hoangvanhuy24052002](https://github.com/hoangvanhuy24052002)
