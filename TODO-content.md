# Content to fill in

Everything the site still needs from the club. Each item lives in a data file, so nobody has to touch page code. Search the repo for `TODO(content)` to find the exact spots.

## Links and contact

- [ ] **Club email** (the crypto club inbox). `src/content/site.ts` → `email`. This turns on the cohort interest form. The first submission sends a one-time confirmation email from FormSubmit to that inbox. Click the link in it, and submissions arrive from then on. To use Formspree instead, set `interestFormEndpoint` in the same file to the form's endpoint.
- [ ] **GroupMe invite link**. `src/content/site.ts` → the `groupme` channel's `url`. The QR code on `/general-body` is generated from it, so there's no image to make.
- [ ] **Discord** and **X** links, if the club uses them. `src/content/site.ts`. Until they're set, they show as "coming soon".

## Team (`src/content/people.ts`)

Photos go in `public/team/` (square, 600px or larger, face in the upper half). Ask two people to collect photos and LinkedIn URLs from everyone.

- [ ] Keaton (Advisor): full name, photo, LinkedIn
- [ ] Aidan Kelly (VP of Strategy): photo, LinkedIn
- [ ] Joey Hudak (VP of Strategy): photo, LinkedIn
- [ ] Ryan Hall (Treasurer): photo, LinkedIn
- [ ] Eli Rosen (Advisor): photo, LinkedIn
- [ ] Noah George (Advisor): photo, LinkedIn
- [ ] **Cohort members**: name, cohort, photo, and LinkedIn for each member who agrees to be listed. Add them with `cohorts: [{ cohort: "builders" }]` and no `team` role. Anyone without a photo shows their initials.

## Cohorts (`src/content/cohorts.ts`)

- [ ] **Builders**: each hackathon, with its YouTube demo and GitHub repo, plus any other projects
- [ ] **Investment**: pitches, theses, and competitions so far
- [ ] **Research**: reports and write-ups so far
- [ ] **Growth**: campaigns as they happen
- [ ] Leadership review of every cohort's "What we do" and "Next semester" text, especially Growth

## Photos (`src/content/photos.ts`, files in `src/assets/photos/`)

Strip location data and blur name badges first. Only use photos people agreed to.

- [ ] **Side-event photos from Jack** for `/general-body/events` (the `eventGallery` list). It reuses the existing club photos until new ones arrive.
- [ ] Optional: a stronger home page hero photo (landscape, 1920px wide). The hero uses `meeting`; each cohort row could also use a photo of that cohort at work once one exists.

## Optional

- [ ] A friendlier logo variant. The current block O logo stays for now.
