/**
 * The Our Team page, in this order. Only add people who have agreed to be
 * listed. Photos go in public/team/ (square, 600px or larger, face in the
 * upper half). Anyone without a photo shows their initials as a placeholder.
 *
 * Example:
 *
 *   {
 *     id: "jane-doe",                    // unique, lowercase, no spaces
 *     name: "Jane Doe",
 *     role: "Vice President",
 *     photo: "/team/jane-doe.webp",
 *     links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/..." }],
 *   },
 */

export type Person = {
  id: string;
  name: string;
  role: string;
  photo?: string;
  links?: { label: "LinkedIn" | "X"; url: string }[];
};

export const people: Person[] = [
  {
    id: "jack-korinek",
    name: "Jack Korinek",
    role: "President",
    photo: "/team/jack-korinek.webp",
    links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/jack-korinek/" }],
  },
  {
    id: "cooper-shalin",
    name: "Cooper Shalin",
    role: "Vice President",
    photo: "/team/cooper-shalin.webp",
    links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/cooper-shalin-294a26325/" }],
  },
  {
    id: "emilio-laracuente",
    name: "Emilio Laracuente",
    role: "Vice President",
    photo: "/team/emilio-laracuente.webp",
    links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/emiliolaracuente/" }],
  },
  // TODO(content): photos and LinkedIn links for the rest of the board, and Keaton's last name.
  { id: "aidan-kelly", name: "Aidan Kelly", role: "VP of Strategy" },
  { id: "joey-hudak", name: "Joey Hudak", role: "VP of Strategy" },
  { id: "ryan-hall", name: "Ryan Hall", role: "Treasurer" },
  { id: "keaton", name: "Keaton", role: "Advisor" },
  { id: "eli-rosen", name: "Eli Rosen", role: "Advisor" },
  { id: "noah-george", name: "Noah George", role: "Advisor" },
];
