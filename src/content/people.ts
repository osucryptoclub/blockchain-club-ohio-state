/**
 * Everyone the site recognizes, in one list. A person with a `team` role
 * appears in the top row of the Team page, in the order of this file. Anyone
 * in a cohort appears in the members grid below it, and on each of their
 * cohort pages. Remove a person by deleting their entry; every page updates.
 *
 * Only add people who have agreed to be listed, with the details they chose.
 * Photos go in public/team/ (square, 600px or larger, face in the upper half).
 *
 * Example (copy into the array below and replace every value):
 *
 *   {
 *     id: "jane-doe",                        // unique, lowercase, no spaces
 *     name: "Jane Doe",
 *     photo: "/team/jane-doe.jpg",
 *     team: { role: "Vice President" },      // leave out for cohort members
 *     cohorts: [{ cohort: "builders", team: "Collectors", role: "Contributor" }],
 *     links: [
 *       { label: "LinkedIn", url: "https://www.linkedin.com/in/..." },
 *       { label: "X", url: "https://x.com/..." },
 *     ],
 *   },
 */

export type Person = {
  id: string;
  name: string;
  major?: string;
  photo?: string;
  /** An executive board role. Omit for members who hold none. */
  team?: { role: string };
  /** `cohort` is a slug from src/content/cohorts.ts. */
  cohorts?: { cohort: string; team?: string; role?: string }[];
  achievements?: string[];
  links?: { label: string; url: string }[];
};

// Full names, photos, and LinkedIn links still to collect for the exec board.
export const people: Person[] = [
  { id: "jack", name: "Jack", team: { role: "President" } },
  { id: "coop", name: "Coop", team: { role: "Vice President" } },
  { id: "emilio", name: "Emilio", team: { role: "Vice President" } },
  { id: "aidan-kelly", name: "Aidan Kelly", team: { role: "VP of Strategy" } },
  { id: "joey-hudak", name: "Joey Hudak", team: { role: "VP of Strategy" } },
  { id: "ryan-hall", name: "Ryan Hall", team: { role: "Treasurer" } },
  { id: "keaton", name: "Keaton", team: { role: "Advisor" } },
  { id: "eli-rosen", name: "Eli Rosen", team: { role: "Advisor" } },
  { id: "noah-george", name: "Noah George", team: { role: "Advisor" } },
];
