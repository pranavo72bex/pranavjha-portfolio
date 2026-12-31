<h1 align="center">pranavjha.com.np</h1>

<p align="center"><strong>The personal portfolio of Pranav Jha, a software engineer building products and AI systems.</strong></p>

<p align="center">
  <img alt="Built with Astro" src="https://img.shields.io/badge/Astro-static%20site-BC52EE?style=for-the-badge&amp;logo=astro&amp;logoColor=white">
  <img alt="Status: live" src="https://img.shields.io/badge/status-live-2ea89c?style=for-the-badge">
  <img alt="Deploys to GitHub Pages" src="https://img.shields.io/badge/deploy-GitHub%20Pages-2ea89c?style=for-the-badge">
</p>

<p align="center"><sub>No UI framework · no tracking unless you set an ID · works without JavaScript</sub></p>

| [Why this site](#why-this-site) | [Screenshots](#screenshots) | [What is on it](#what-is-on-it) | [How content works](#how-content-works) | [Run it](#run-it) | [Deploy](#deploy) | [FAQ](#faq) | [Developers](#for-developers) |
| --- | --- | --- | --- | --- | --- | --- | --- |

A fast, quiet portfolio for hiring teams and clients. It leads with a clear
introduction, shows six case studies with outcomes, and puts contact details
and a CV download in the footer of every page. Most of the content comes from one data file and a
few Markdown files, so updating it never means touching the layout.

## Why this site

- **Fast.** Plain HTML and CSS, built ahead of time, with the stylesheet inlined. No client-side framework. Headings and labels are set in IBM Plex Mono and body text in DM Sans (Google Fonts, `display=swap`, system fallbacks); the Devanagari signature loads a font subset of a few glyphs.
- **Easy to update.** Edit one file for the CV, add one Markdown file per project.
- **Stays fresh.** Articles come from Medium and open-source repos from GitHub, refreshed on every build.
- **Looks after itself.** One light theme in a minimal zine style: flat grey-beige paper (`#e9e7de`), navy ink (`#1f1b2e`), section titles as tilted boxed labels, the name as a boxed sticker with a smiley and a hand-drawn arrow, `✱` bullets and line icons. No photos, no background textures, and greyscale article thumbnails. The layout holds down to a phone. Spacing and alignment use logical properties, so it mirrors correctly for right-to-left text.

## Screenshots

Every picture is the real site, built locally with analytics switched off.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/home.jpg?v=19" alt="Home page with the name in a tilted boxed label, headline, summary and notes on role, recognition and education">
      <br><sub><strong>Home</strong>: headline, summary, problems solved, expertise, experience and writing</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/projects-list.jpg?v=19" alt="Projects list with monospace titles and outlined stack tags">
      <br><sub><strong>Projects</strong>: six pieces of work, each with its stack</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/case-study.jpg?v=19" alt="A case study with context, approach, challenge and outcome">
      <br><sub><strong>Case study</strong>: context, approach, challenge, outcome</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/about.jpg?v=19" alt="About page with a boxed title, summary notes and experience">
      <br><sub><strong>About</strong>: notes, experience, expertise, community</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/writing.jpg?v=19" alt="Writing page listing Medium articles with greyscale thumbnails">
      <br><sub><strong>Writing</strong>: thumbnails, titles and topics, each linking to Medium</sub>
    </td>
  </tr>
</table>

## What is on it

| Page | What it shows |
| --- | --- |
| **Home** | Headline and summary, notes on most recent role, recognition and education, four problems solved (challenge, approach, outcome), areas of expertise with line icons, experience, and three pinned Medium articles. |
| **About** | Summary notes, experience, areas of expertise and community contributions. |
| **Projects** | Six case studies with context, approach, challenge and outcome, plus open-source repos from GitHub. |
| **Writing** | Article thumbnails, titles, dates and topics from Medium. Each one links to the original. |

**Footer (every page):** email, Write in Gmail, Download CV, and GitHub, LinkedIn and Medium buttons. There is no separate contact page.

Built in: SEO basics (titles, descriptions, canonical links, Open Graph tags, `Person`, `WebSite`, breadcrumb and project `CreativeWork` structured data, sitemap), a `robots.txt` that blocks AI training crawlers but allows search bots, an `llms.txt` summary for AI tools, a skip-to-content link, and optional Google Analytics 4, switched on by one environment variable.

## How content works

| To change | Edit |
| --- | --- |
| Bio, experience, skills, services, links, pinned home articles (an optional `image` overrides the feed thumbnail) | `src/data/cv.ts` |
| Service icons on Home | the `icons` list in `src/pages/index.astro` |
| Add or edit a project | a `.md` file in `src/content/projects/` |
| Writing page articles and thumbnails | nothing, fetched from the Medium feed at build time (thumbnail = first image in the post) |
| GitHub repos | nothing, fetched from the GitHub API at build time |

```mermaid
flowchart LR
    D["cv.ts + project .md files"] --> B["Astro build"]
    M["Medium feed"] --> B
    G["GitHub API"] --> B
    B --> S["Static HTML in dist/"]
    S --> P["GitHub Pages<br/>pranavjha.com.np"]
```

- **Articles and repos update on the next build.** A daily scheduled build keeps them current, so a newly open-sourced repo appears within a day.
- **A failed fetch never breaks the build.** If Medium or GitHub is unreachable, that section is left out.

## Run it

You need Node.js 22 or newer.

```sh
git clone https://github.com/pranavo72bex/pranavjha-portfolio
cd pranavjha-portfolio
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
```

To turn on analytics, put your Measurement ID in `.env` (git-ignored). Leave it empty to turn tracking off:

```sh
PUBLIC_GA_ID=G-XXXXXXXXXX
```

## Deploy

The site deploys to GitHub Pages through `.github/workflows/deploy.yml`. It rebuilds on every push to `main` and once a day. Setup:

1. Set Settings → Pages → Source to **GitHub Actions**.
2. Add the repository variable `PUBLIC_GA_ID`.
3. Point the domain at GitHub Pages: a `www` CNAME to `pranavo72bex.github.io` and four A records for the root (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`). `public/CNAME` already holds `pranavjha.com.np`.

## FAQ

**Does the site track visitors?**
Only if you set `PUBLIC_GA_ID`. With an empty value, no analytics script is added.

**Why are some articles on another domain?**
Some posts are published through `articles.wesionary.team`. The site only links to them and never copies their text.

**Why does a new article not show up?**
The lists refresh on a build. Push a commit, run the workflow, or wait for the daily build.

**Why is a GitHub repo missing from Projects?**
Only your own repos (not forks) with a description and more than 10 stars are shown.

## For developers

| Path | What it is |
| --- | --- |
| [`src/pages`](src/pages) | Routes: home, about, projects, writing |
| [`src/layouts`](src/layouts) | The shared page shell, head tags and analytics |
| [`src/content/projects`](src/content/projects) | One Markdown case study per project |
| [`src/data`](src/data) | CV data, plus the Medium and GitHub fetchers |
| [`src/components`](src/components) | Header and Footer |
| [`src/styles`](src/styles) | Plain CSS, imported in order: `base`, `components`, `editorial`, `ink`, `zine`. `zine.css` is the current design and loads last; it overrides colours, fonts, borders and headings from the earlier files. Change the look there. |
| [`public`](public) | `CNAME`, `robots.txt`, `llms.txt`, the downloadable CV (`Pranav_Jha_Software_Engineer_CV.pdf`), local article thumbnails (`thumbs/`), icons and the social preview |
| [`docs/screenshots`](docs/screenshots) | The pictures used in this README (1280×900, real site) |
| [`scripts`](scripts) | `og.html` renders the 1280×640 social preview and `icon.html` the app icon, both with headless Chrome |

A project file needs this frontmatter:

```yaml
---
title: A descriptive name for the work
period: 2024 – 2025
summary: One line shown on the list.
stack: [Flutter, Dart]
order: 3
---
```

## Licence

Copyright © 2026 Pranav Jha. All rights reserved. No licence is granted for the text, project write-ups or design.
