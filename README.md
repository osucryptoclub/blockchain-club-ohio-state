# Blockchain Club at Ohio State

The official website of Blockchain Club at Ohio State: who we are, what we work on, and how to join.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, and Lucide.

## Update the site

You don't need to touch the layout to keep the site current. Everything officers change lives in `src/content/`, and each file has a copyable example at the top.

| To change | Edit |
| --- | --- |
| Email (where interest forms are sent), GroupMe (and its QR code), and social links | `src/content/site.ts` |
| Events | `src/content/events.ts` |
| Photos and the event photos page | `src/content/photos.ts` (files in `src/assets/photos/`) |
| Projects, research, and hackathon work | `src/content/projects.ts` |
| People: exec board, cohort members, photos, LinkedIn | `src/content/people.ts` |
| Cohorts: what they do, what they have done, next semester | `src/content/cohorts.ts` |
| The four tracks, with a logo, diagram, and lab each | `src/content/tracks.ts` |
| Sponsors and partnership options | `src/content/sponsors.ts` |
| The areas on What We Do | `src/content/areas.ts` (each has a diagram in `src/components/area-glyph.tsx`) |
| Why people join and how they contribute | `src/content/community.ts` |

Small edits can be made on GitHub with the pencil icon. Open a pull request, wait for the check to pass, and merge.

How the content behaves:

- **Links set to `null`** show as "coming soon" text and cannot be clicked. Add the URL and the link appears everywhere.
- **Events** sort themselves and move to "Past" within about an hour of ending. Dates need a UTC offset: `-05:00` in winter, `-04:00` in summer. A bad date fails the build and names the event.
- **Projects** need at least one public link.
- **People** are listed once. A `team` role puts them in the exec row of the Team page, in file order; cohort members fill the grid below it and their cohort pages. Delete the entry to remove them everywhere.
- **Cohorts** need only an entry in `cohorts.ts`. Projects join a cohort with `cohort: "<slug>"`. A typo in a cohort, team, or id fails the build and names the entry.
- **The interest form** on /cohorts emails submissions, resumes included, to `site.email` through FormSubmit. It stays switched off until the email is set. The first submission triggers a one-time confirmation email to that inbox; click its link to start receiving them.
- **The GroupMe QR code** on /general-body is generated from the GroupMe link, so changing the link updates the code.
- **Photos and logos** go in `public/team/` and `public/sponsors/`.

Only publish what is confirmed. No unverified events, sponsors, members, or results.

## Run it locally

You need [Node.js](https://nodejs.org/) 22.18 or newer.

```bash
git clone https://github.com/osucryptoclub/blockchain-club-ohio-state.git
cd blockchain-club-ohio-state
npm install
npm run dev
```

Open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check types |
| `npm test` | Test the hashing, chain, and network code |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run check` | Lint, types, tests, and build. Run this before pushing |

## Deploy

GitHub Actions publishes the static site to GitHub Pages whenever a commit is pushed to `main`.

1. In the repository settings, open **Pages** and set the source to **GitHub Actions**.
2. Push or merge a commit to `main`. The **Deploy to GitHub Pages** workflow builds and publishes the site.
3. Visit <https://osucryptoclub.github.io/blockchain-club-ohio-state/>.

GitHub Pages is static hosting, so event status is refreshed when the site is redeployed. Vercel deployments retain the existing hourly event refresh.

Run `npm run build:pages` to build the same static export locally.

## Project structure

```
src/
  app/          One folder per page, plus metadata, sitemap, and robots
  components/   Shared interface components
  content/      Everything officers edit
  lib/          Hashing, chain, network, event, and URL logic
tests/          Tests for src/lib
```

A few parts are worth knowing before you change them:

- **Shared building blocks** live in `src/components/section.tsx` (`Eyebrow`, `SectionHeading`, `Split`, `Band`, `Cells`, `Rows`, `Tags`, `Stats`, `Closing`), `page-hero.tsx`, `action.tsx` (buttons), and `club-photo.tsx` (every club photo, cropped to its focus point with a true caption). Build new pages from these rather than styling from scratch.
- **Cohort rows** (`src/components/cohort-block.tsx`) present each track with its keywords, activities, status, and diagram. They are shared by the home page and `/cohorts`.
- **The Oval network** (`src/lib/oval.ts`, `src/lib/scene.ts`, `src/lib/world.ts`) still draws the social preview images through `src/lib/social.tsx`.
- **Labs** (`src/lib/labs.ts`, `src/components/labs/`, text in `src/content/labs.ts`) are four interactive experiments. All of their logic is tested.
- **The cohort finder** (`src/content/quiz.ts`, `src/lib/quiz.ts`) is six questions and a share card.
- **Social previews** are drawn by `src/lib/social.tsx` from each page's `opengraph-image.tsx`.
- **Cohort logos** (`src/lib/cohort-marks.ts`) are one family cut from the isometric block. SVG and PNG files for print and social are in `public/brand/cohorts/`, for dark and light grounds.
- **The application countdown** (`src/components/countdown.tsx`, dates in `src/content/applications.ts`) is on the Join page.
- **The chain demo** (`src/lib/chain.ts`, `src/components/chain-demo.tsx`) hashes three blocks with SHA-256 in the browser. It is not currently placed on a page.

## Brand

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#0B0B0D` | Page background |
| `coal` | `#111111` | Alternating sections and cards |
| `scarlet` | `#BB0000` | Primary buttons, active navigation, display accents, block markers |
| `scarlet-dark` | `#8C0000` | Button hover, glows |
| `scarlet-light` | `#FF4A4A` | Small scarlet text (eyebrows, roles) where `#BB0000` is too dark to read |
| `gray` | `#666666` | Quiet metadata |
| `white` | `#FFFFFF` | Text |
| `panel`, `gray-200`, `gray-400`, `paper` | see `globals.css` | Raised surfaces, secondary text, logo plates |

Use scarlet sparingly: one primary action per view, accents in headings, and the square block mark. Small text in scarlet uses `scarlet-light`.

Display type is Archivo stretched wide in capitals (the `display` utility), headings are Archivo wide in sentence case (`wide`), body text is Inter, and labels are IBM Plex Mono (`eyebrow`, `meta`). All are self-hosted at build time. Corners are square, sections are divided by hairlines, and a faint square grid (`grid-ground`) sits behind heroes.

Motion lives in `globals.css` and uses CSS animations and scroll-driven animations, so it costs no JavaScript. It is off for visitors who ask for reduced motion, and nothing is hidden when it is off or unsupported.

Always write the name as **Blockchain Club at Ohio State**.

The header and footer use the club's seal (`src/assets/club-logo.jpg`, taken from the club's GitHub organization). It carries the earlier name, The Cryptocurrency Club, along with "The Ohio State University" and a buckeye leaf, so confirm it is cleared before launch. The Oval mark used elsewhere is original artwork. The site uses no Block O, Brutus, or university seal. University names and marks need approval from [Trademark and Licensing Services](https://trademarklicensing.osu.edu/page/student-request), and registered student organizations must carry the university's disclaimer. The `registration` setting in `src/content/site.ts` controls which disclaimer the footer shows. Leave it as `"unconfirmed"` until the club's registration under this name is active.

## Contribute

1. Create a branch from `main`.
2. Make the change and run `npm run check`.
3. Open a pull request that says what changed and why.

Never commit keys, tokens, or `.env` files.
