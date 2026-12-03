<h1 align="center">pranavjha.com.np</h1>

<p align="center"><strong>Personal portfolio of Pranav Jha, a mobile engineer working on Flutter apps and AI systems. A fast static site with no client-side framework.</strong></p>

> **Status:** private until launch. Planned domain: [pranavjha.com.np](https://pranavjha.com.np).

<p align="center"><img src="docs/screenshot.png" alt="Home page of pranavjha.com.np" width="100%"></p>

## What is on the site

**Pages**
- Home: introduction, key numbers, services, selected work, latest articles.
- About: highlights, experience, open source, skills, education.
- Projects: six case studies (context, approach, challenge, outcome) and open-source repos from GitHub.
- Writing: articles from Medium, each linking to the original.
- Contact and a print-friendly CV (`/cv`, save as PDF).

**Built in**
- Light and dark theme that follows the system setting, responsive down to phones.
- SEO basics: titles, descriptions, canonical links, Open Graph tags, sitemap, `robots.txt`.
- Optional Google Analytics 4, switched on by one environment variable.

## How content works

| To change | Edit |
|---|---|
| Bio, experience, skills, services, links | `src/data/cv.ts` |
| Add or edit a project | a `.md` file in `src/content/projects/` |
| Medium articles | nothing, fetched from the Medium feed at build time |
| GitHub repos | nothing, fetched from the GitHub API at build time |

Articles and repos update on the next build. If either service is unreachable the site still builds, without that section.

## For developers

[Astro](https://astro.build) static site, plain CSS, no UI framework.

```
src/pages/       routes (home, about, projects, writing, contact, cv)
src/layouts/     shared page shell, head tags, analytics
src/content/     project case studies in Markdown
src/data/        CV data, Medium and GitHub fetchers
src/styles/      global.css
public/          CNAME, robots.txt
```

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
```

Copy the analytics ID into `.env` (git-ignored):

```sh
PUBLIC_GA_ID=G-XXXXXXXXXX   # leave empty to disable tracking
```

## Deploy

GitHub Pages through `.github/workflows/deploy.yml`. Pages needs a public repo on the free plan, so the workflow runs manually until launch. At launch: enable the `push` and weekly `schedule` triggers, set Pages source to GitHub Actions, add the repository variable `PUBLIC_GA_ID`, and point the domain's DNS at GitHub Pages.

## Licence

Copyright © 2026 Pranav Jha. All rights reserved. No licence is granted for the text, project write-ups or design.
