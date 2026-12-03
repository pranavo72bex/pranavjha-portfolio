<h1 align="center">pranavjha.com.np</h1>

<p align="center"><strong>The personal portfolio of Pranav Jha, a mobile engineer building Flutter apps and AI systems.</strong></p>

<p align="center">
  <img alt="Built with Astro" src="https://img.shields.io/badge/Astro-static%20site-BC52EE?style=for-the-badge&amp;logo=astro&amp;logoColor=white">
  <img alt="Status: private until launch" src="https://img.shields.io/badge/status-private%20until%20launch-orange?style=for-the-badge">
  <img alt="Deploys to GitHub Pages" src="https://img.shields.io/badge/deploy-GitHub%20Pages-2ea89c?style=for-the-badge">
</p>

<p align="center"><sub>No UI framework · no tracking unless you set an ID · works without JavaScript</sub></p>

| [Why this site](#why-this-site) | [Screenshots](#screenshots) | [What is on it](#what-is-on-it) | [How content works](#how-content-works) | [Run it](#run-it) | [Deploy](#deploy) | [FAQ](#faq) | [Developers](#for-developers) |
| --- | --- | --- | --- | --- | --- | --- | --- |

A fast, quiet portfolio for hiring teams and clients. It leads with a clear
introduction, shows six case studies with outcomes, and makes it easy to get
in touch or download a CV. Most of the content comes from one data file and a
few Markdown files, so updating it never means touching the layout.

## Why this site

- **Fast.** Plain HTML and CSS, built ahead of time. No client-side framework.
- **Easy to update.** Edit one file for the CV, add one Markdown file per project.
- **Stays fresh.** Articles come from Medium and open-source repos from GitHub, refreshed on every build.
- **Looks after itself.** Light and dark theme follow the system, and the layout holds down to a phone.

## Screenshots

Every picture is the real site, built locally with analytics switched off.

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/home.png" alt="Home page with a large red wordmark on a sage background">
      <br><sub><strong>Home</strong>: a bold wordmark, the pitch and two actions</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/home-dark.png" alt="The same home page in dark mode">
      <br><sub><strong>Dark mode</strong>: follows the system setting</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/projects.png" alt="Projects list with descriptive titles and stack tags">
      <br><sub><strong>Projects</strong>: six pieces of work, each with its stack</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/case-study.png" alt="A case study with context, approach, challenge and outcome">
      <br><sub><strong>Case study</strong>: context, approach, challenge, outcome</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/about.png" alt="About page with highlights and experience">
      <br><sub><strong>About</strong>: highlights, experience, skills</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/writing.png" alt="Writing page listing Medium articles with links">
      <br><sub><strong>Writing</strong>: titles and topics, each linking to Medium</sub>
    </td>
  </tr>
</table>

## What is on it

| Page | What it shows |
| --- | --- |
| **Home** | Introduction, key numbers, services, selected work, latest articles, and calls to action. |
| **About** | Highlights, experience, open source, skills and education. |
| **Projects** | Six case studies with context, approach, challenge and outcome, plus open-source repos from GitHub. |
| **Writing** | Article titles, dates and topics from Medium. Each one links to the original. |
| **Contact** | Email, social links and the CV. |
| **CV** (`/cv`) | A print-friendly page. The **Save as PDF** button opens the browser's print dialog. |

Built in: SEO basics (titles, descriptions, canonical links, Open Graph tags, sitemap, `robots.txt`) and optional Google Analytics 4, switched on by one environment variable.

## How content works

| To change | Edit |
| --- | --- |
| Bio, experience, skills, services, links | `src/data/cv.ts` |
| Add or edit a project | a `.md` file in `src/content/projects/` |
| Medium articles | nothing, fetched from the Medium feed at build time |
| GitHub repos | nothing, fetched from the GitHub API at build time |

```mermaid
flowchart LR
    D["cv.ts + project .md files"] --> B["Astro build"]
    M["Medium feed"] --> B
    G["GitHub API"] --> B
    B --> S["Static HTML in dist/"]
    S --> P["GitHub Pages<br/>pranavjha.com.np"]
```

- **Articles and repos update on the next build.** A weekly scheduled build keeps them current once the site is live.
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

The site deploys to GitHub Pages through `.github/workflows/deploy.yml`. Pages needs a public repository on the free plan, so the workflow only runs by hand until launch.

At launch:

1. Make the repository public.
2. In the workflow, enable the `push` and weekly `schedule` triggers.
3. Set Settings → Pages → Source to **GitHub Actions**.
4. Add the repository variable `PUBLIC_GA_ID`.
5. Point the domain at GitHub Pages: a `www` CNAME to `pranavo72bex.github.io` and four A records for the root (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`). `public/CNAME` already holds `pranavjha.com.np`.

## FAQ

**Does the site track visitors?**
Only if you set `PUBLIC_GA_ID`. With an empty value, no analytics script is added.

**Why are some articles on another domain?**
Some posts are published through `articles.wesionary.team`. The site only links to them and never copies their text.

**Why does a new article not show up?**
The lists refresh on a build. Push a commit, run the workflow, or wait for the weekly build.

**Why is a GitHub repo missing from Projects?**
Forks, repos without a description and your profile README repo are left out on purpose.

## For developers

| Path | What it is |
| --- | --- |
| [`src/pages`](src/pages) | Routes: home, about, projects, writing, contact, cv |
| [`src/layouts`](src/layouts) | The shared page shell, head tags and analytics |
| [`src/content/projects`](src/content/projects) | One Markdown case study per project |
| [`src/data`](src/data) | CV data, plus the Medium and GitHub fetchers |
| [`src/styles/global.css`](src/styles/global.css) | All styling, as plain CSS |
| [`public`](public) | `CNAME` and `robots.txt` |
| [`docs/screenshots`](docs/screenshots) | The pictures used in this README |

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
