# Blockchain Club at Ohio State

The official website of Blockchain Club at Ohio State. Four pages: Home, Cohorts, Curriculum, and Our Team.

Built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

## Update the site

Everything officers change lives in `src/content/`. Search the repo for `TODO(content)` to find what is still missing.

| To change | Edit |
| --- | --- |
| Club name, tagline, email, social links, the "By the numbers" stats | `src/content/site.ts` |
| GroupMe link and sponsor form link | `src/content/site.ts` → `joinLinks` |
| Cohort descriptions, activities, and projects | `src/content/cohorts.ts` |
| Sponsors | `src/content/sponsors.ts` (logos in `public/sponsors/`) |
| Our Team: names, roles, photos, LinkedIn | `src/content/people.ts` (photos in `public/team/`) |
| Photos | `src/content/photos.ts` (files in `src/assets/photos/`) |

- **Links set to `null`** are left off the site until the URL is added.
- **GroupMe and sponsor form buttons** say "link coming soon" until their links are added.
- **Cohort sections** left empty say "Coming soon".
- **The email** adds a Contact button to the header once set.
- **"By the numbers"** stays hidden until `stats` has confirmed values.
- **Anyone without a photo** shows their initials as a placeholder.

Only publish what is confirmed.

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
| `npm run check` | Lint, types, tests, and build. Run this before pushing |
| `npm run build:pages` | Build the static GitHub Pages export locally |

## Deploy

GitHub Actions publishes the static site to GitHub Pages whenever a commit is pushed to `main`: <https://osucryptoclub.github.io/blockchain-club-ohio-state/>.

## Design

Black background, white type, one scarlet accent, hairline dividers, square corners. Headings and labels are set in Tomorrow, body text in Inter. Tokens are at the top of `src/app/globals.css`.

| Token | Value | Use |
| --- | --- | --- |
| `scarlet` | `#BB0000` | Buttons and markers |
| `accent` | `#FF3D3D` | Scarlet text on black (readable at small sizes) |
| `surface`, `raised` | see `globals.css` | Cards and boxes |

Always write the name as **Blockchain Club at Ohio State**. The `registration` setting in `src/content/site.ts` controls which Ohio State disclaimer the footer shows; leave it `"unconfirmed"` until the club's registration under this name is active.

## Contribute

1. Create a branch from `main`.
2. Make the change and run `npm run check`.
3. Open a pull request that says what changed and why.

Never commit keys, tokens, or `.env` files.
