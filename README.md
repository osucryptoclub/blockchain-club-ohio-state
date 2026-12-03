# Blockchain Club at Ohio State

The official website of Blockchain Club at Ohio State: who we are, what we work on, and how to join.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, and Lucide.

## Update the site

You don't need to touch the layout to keep the site current. Everything officers change lives in `src/content/`, and each file has a copyable example at the top.

| To change | Edit |
| --- | --- |
| Email (where interest forms are sent), GroupMe (and its QR code), and social links | `src/content/site.ts` |
| Events | `src/content/events.ts` |
| Photos, the introduction, and the event photos page | `src/content/photos.ts` (files in `src/assets/photos/`) |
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

Two parts are worth knowing before you change them:

- **The Oval network** (`src/lib/oval.ts`, `src/lib/scene.ts`, `src/components/oval-scene.tsx`) is the club's signature graphic: the crossing paths of the Oval as a lit 3D scene with a block at every crossing. Its shape is inspired by the Oval and is not a map of it. Clicking a block runs a shortest-path broadcast to every other block. It measures the hero copy and places itself clear of it.
- **The journey** (`src/lib/world.ts`, `src/components/world/`) opens the home page: one WebGL scene whose camera follows the scroll past a monument for each track. `KEYS` in `world.ts` is the camera path. Without WebGL 2, or under reduced motion, it is one still screen and the tracks are listed as cards.
- **Labs** (`src/lib/labs.ts`, `src/components/labs/`, text in `src/content/labs.ts`) are four interactive experiments. All of their logic is tested.
- **The cohort finder** (`src/content/quiz.ts`, `src/lib/quiz.ts`) is six questions and a share card.
- **Social previews** are drawn by `src/lib/social.tsx` from each page's `opengraph-image.tsx`.
- **Cohort logos** (`src/lib/cohort-marks.ts`) are one family cut from the isometric block. SVG and PNG files for print and social are in `public/brand/cohorts/`, for dark and light grounds.
- **Photo flight** (`src/components/photo-flight.tsx`) moves a camera through club photos as the page scrolls, using CSS only. It is set in columns under reduced motion and in browsers without scroll-driven animation.
- **Liquid metal** (`src/components/liquid-metal.tsx`) is one small shader used behind closing sections and inside the footer wordmark.
- **The introduction** (`src/components/intro/`) plays on the first home page visit of a session and every time the logo is clicked. `intro-script.tsx` decides before first paint, `timeline.ts` holds the GSAP timing, and `stage.ts` draws everything in one WebGL canvas. It is skipped for reduced motion, data saving, and browsers without WebGL 2. Open `/?intro` to replay it.
- **The chain demo** (`src/lib/chain.ts`, `src/components/chain-demo.tsx`) hashes three blocks with SHA-256 in the browser.

## Brand

| Token | Value | Use |
| --- | --- | --- |
| `black` | `#000000` | Page background |
| `scarlet` | `#BB0000` | Primary buttons, block markers, light, feature sections |
| `scarlet-dark` | `#8B0000` | Glows |
| `white` | `#FFFFFF` | Text, the Projects section |
| `coal`, `panel`, `gray-400` | see `globals.css` | Raised surfaces and secondary text |

Scarlet on black is only strong enough for large shapes. Keep small text white or gray.

Motion lives in `globals.css` and uses CSS scroll-driven animations, so it costs no JavaScript. It is off for visitors who ask for reduced motion, and nothing is hidden when it is off or unsupported.

Type is Archivo, with a wide cut for headings, and IBM Plex Mono for code and hashes. Both are self-hosted at build time.

Always write the name as **Blockchain Club at Ohio State**.

The header and footer use the club's seal (`src/assets/club-logo.jpg`, taken from the club's GitHub organization). It carries the earlier name, The Cryptocurrency Club, along with "The Ohio State University" and a buckeye leaf, so confirm it is cleared before launch. The Oval mark used elsewhere is original artwork. The site uses no Block O, Brutus, or university seal. University names and marks need approval from [Trademark and Licensing Services](https://trademarklicensing.osu.edu/page/student-request), and registered student organizations must carry the university's disclaimer. The `registration` setting in `src/content/site.ts` controls which disclaimer the footer shows. Leave it as `"unconfirmed"` until the club's registration under this name is active.

## Contribute

1. Create a branch from `main`.
2. Make the change and run `npm run check`.
3. Open a pull request that says what changed and why.

Never commit keys, tokens, or `.env` files.
