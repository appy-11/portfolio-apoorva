# Apoorva Sharma — Portfolio

A personal portfolio showcasing my work as a **Senior Full Stack Engineer**. It highlights selected product engineering work, independent backend projects, professional experience, and the technologies I use to build responsive user experiences and scalable services.

**Live portfolio:** _Add the deployed URL here after deployment._

- **GitHub:** [appy-11](https://github.com/appy-11)
- **LinkedIn:** [Apoorva Sharma](https://www.linkedin.com/in/apoorva-sharma-02023a183/)
- **Email:** [apoorvasharma404@gmail.com](mailto:apoorvasharma404@gmail.com)

## Overview

The site is a responsive, single-page portfolio with a dark visual theme and custom styling. It includes:

- Intro section with contact and resume actions.
- About section and professional experience timeline.
- Selected projects with technology details and repository links where publicly available.
- Technical skills grouped by area.
- Contact links for email, GitHub, and LinkedIn.
- Responsive navigation and layouts for desktop and mobile.

## Featured work

| Project                            | Summary                                                                                                              | Repository                                                        |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| E-reader, Highlights & Annotations | Professional case study covering an EPUB/HTML reflowable reader and reading/annotation workflows.                    | Not publicly linked                                               |
| Learning Management System         | Professional case study covering instructor, learner, and administrator workflows.                                   | Not publicly linked                                               |
| Dashboard Performance              | Professional case study covering dashboard optimization, lazy loading, and Webpack improvements.                     | Not publicly linked                                               |
| Scalable Notification System       | Backend project exploring queued notification processing, retries, idempotency, templates, and status tracking.      | [GitHub](https://github.com/appy-11/scalable-notification-system) |
| Shortly — URL Shortener            | Backend-focused URL shortener with custom aliases, caching, rate limiting, expiry, and asynchronous click analytics. | [GitHub](https://github.com/appy-11/url-shortener)                |

> **Note:** The e-reader, LMS, and dashboard visuals are illustrative portfolio mockups, not screenshots of an employer's product. These case studies describe professional experience; no employer source code, confidential UI, customer data, or internal assets are included.

## Tech stack

- **Framework:** Next.js 15, React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, custom CSS
- **Icons:** Lucide React
- **Code quality:** ESLint

## Getting started

### Prerequisites

- Node.js 20.9 or later
- npm

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page updates as you edit files in the `app/` directory.

### Available scripts

| Command         | Description                                       |
| --------------- | ------------------------------------------------- |
| `npm run dev`   | Start the local development server.               |
| `npm run build` | Create a production build.                        |
| `npm run start` | Start the production server (run after building). |
| `npm run lint`  | Run ESLint.                                       |

Before deploying, run:

```bash
npm run lint
npm run build
```

## Add your resume

The hero section's **Download Resume** action expects the PDF at:

```text
public/Apoorva-Sharma-Resume.pdf
```

Place your latest resume at that exact path and filename. The file is intentionally not bundled in this repository; add it locally before publishing if you want the download to work on the live site.

## Project structure

```text
portfolio-work/
├── app/
│   ├── globals.css     # Global styles and responsive design
│   ├── layout.tsx      # Root layout and SEO metadata
│   └── page.tsx        # Portfolio sections and project content
├── public/             # Static assets (including your resume PDF)
├── .gitignore
├── eslint.config.mjs
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Deployment

This project can be deployed to [Vercel](https://vercel.com/) or another platform that supports Next.js.

### Deploy with Vercel

1. Push this repository to GitHub.
2. Sign in to Vercel and import `appy-11/portfolio`.
3. Keep the detected framework preset as **Next.js**.
4. Use the default build settings (`npm run build`). No environment variables are currently required by this portfolio.
5. Deploy and open the generated URL to verify the page, navigation, project links, and contact actions.
6. Add the deployed URL to the **Live portfolio** line at the top of this README.

### Update the site later

Push changes to the connected GitHub branch. Vercel can automatically create a new deployment for each push.

## Before going live

- [ ] Add `public/Apoorva-Sharma-Resume.pdf` if the resume download should be available.
- [ ] Replace `https://example.com` in `app/layout.tsx` (`metadataBase`) with the final production URL.
- [ ] Add the live URL to this README.
- [ ] Run `npm run lint` and `npm run build` locally.
- [ ] Verify the deployed site on both desktop and mobile.
- [ ] Test the resume download, email link, LinkedIn/GitHub links, and project repository links.
- [ ] Confirm that all publicly displayed project details and assets are approved for sharing.

## License

This repository contains a personal portfolio. Unless otherwise stated, the content and design are not offered for redistribution or reuse. Contact me if you would like to discuss using any part of it.
