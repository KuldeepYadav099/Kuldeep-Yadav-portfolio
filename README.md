# Kuldeep Yadav — Portfolio

A personal portfolio website showcasing my journey as a B.Tech Computer Science student exploring web development, machine learning and cloud engineering.

**Live site:** https://kuldeep-yadav-portfolio.yvirendrasingh3.workers.dev/

## About

I'm Kuldeep Yadav, a B.Tech Computer Science student at Vishveshwarya Group of Institutions. My goal is to become a cloud engineer, and I learn by building projects along the way.

## Sections

- **The Story:** who I am and what I'm working towards
- **Current Signal:** skills and tools I'm learning, shown with icons
- **Project Log:** my projects on an animated train-style track
- **Proof of Progress:** certificates and internships, with verification links where available
- **Beyond Code:** my Duolingo and chess progress, with animated stat cards
- **Keep in Touch:** links to LinkedIn and GitHub

## Built With

- [React](https://react.dev/) and TypeScript
- [Vite](https://vite.dev/) for fast builds
- [Tailwind CSS](https://tailwindcss.com/) and custom CSS animations
- [Lucide](https://lucide.dev/) and [React Icons](https://react-icons.github.io/react-icons/)
- Hosted on [Cloudflare](https://www.cloudflare.com/)

## Run It Locally

You need [Node.js](https://nodejs.org/) (version 20 or newer) installed.

```bash
git clone https://github.com/KuldeepYadav099/Kuldeep-Yadav-portfolio.git
cd Kuldeep-Yadav-portfolio
npm install
npm run dev
```

Then open the local link that appears in the terminal (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

The finished site is generated in the `dist` folder.

## Project Structure

```
├── public/          # Images, certificates and logos
├── src/
│   ├── App.tsx      # All page content and data (skills, certificates, stats)
│   ├── index.css    # Styles and animations
│   └── main.tsx     # App entry point
├── index.html
└── wrangler.jsonc   # Cloudflare deployment settings
```

## Updating Content

Most content lives in `src/App.tsx` as simple lists:

- `certificates` — add or edit certificates (images go in `public/certs/`)
- `hobbies` — update Duolingo and chess numbers
- `skillGroups` — add or change skills
- `projects` — add or change projects

## Connect With Me

- LinkedIn: https://www.linkedin.com/in/kuldeep-yadav-b526b043a/
- GitHub: https://github.com/KuldeepYadav099

---

*Code is not just logic — it's creativity, problem solving, and persistence.*

## Personal details to update before publishing

A few optional fields are intentionally left blank rather than inventing personal information:

- In `src/App.tsx`, set `email` to the public email address you want recruiters to use.
- Add your PDF resume as `public/resume.pdf`, then set `resumeUrl` to `/resume.pdf`.
- Add a public repository/demo URL for the robotics project when you have one. The portfolio currently labels unavailable project links instead of showing broken buttons.
- Review the displayed hobby statistics and certificate details before each deployment so they remain current.

## Deploy

This is a Vite + React + TypeScript project.

```bash
npm install
npm run build
npm run preview
```

Deploy the project using the existing `vercel.json` or `wrangler.jsonc` configuration. For Cloudflare Pages/Workers, use `npm run build` as the build command and `dist` as the output directory.
