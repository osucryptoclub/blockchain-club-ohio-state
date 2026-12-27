/**
 * Club-wide settings. Any link set to `null` is left off the site until the
 * real URL is added here.
 */

export type Social = {
  id: "instagram" | "linkedin" | "x" | "discord" | "github";
  label: string;
  url: string | null;
};

export const site = {
  name: "Blockchain Club at Ohio State",
  /** The short name in the header. */
  shortName: "Blockchain Club",
  tagline: "A welcoming community for anyone curious about crypto.",
  description:
    "A friendly, student-run community at Ohio State where anyone can learn about blockchain and crypto, meet great people, and grow together. No experience needed.",
  // TODO(content): the club's email. Adds a Contact button to the header once set.
  email: null as string | null,
  /**
   * "unconfirmed": the footer says the club is student-run and not endorsed.
   * "registered": the footer shows Ohio State's required disclaimer for
   * registered student organizations. Only switch once registration under the
   * club's current name is confirmed and active.
   */
  registration: "unconfirmed" as "unconfirmed" | "registered",
};

/** Shown as icons in the footer, in this order. */
export const socials: Social[] = [
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/blockchainclub_ohiostate/" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/blockchain-club-at-ohio-state/" },
  // TODO(content): X and Discord links, if the club uses them.
  { id: "x", label: "X", url: null },
  { id: "discord", label: "Discord", url: null },
  { id: "github", label: "GitHub", url: "https://github.com/osucryptoclub" },
];

/** Where the Join and sponsor buttons go. A button with no link yet says so instead of going nowhere. */
export const joinLinks = {
  // TODO(content): the club's GroupMe invite link.
  groupme: null as string | null,
  // TODO(content): the form for companies that want to sponsor the club.
  sponsorForm: null as string | null,
};

/** The main menu. `cohorts: true` adds a dropdown of every cohort. */
export const navigation: { href: string; label: string; cohorts?: boolean }[] = [
  { href: "/cohorts", label: "Cohorts", cohorts: true },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/team", label: "Our Team" },
];

export const disclaimer = {
  registered: `We, ${site.name}, are a registered student organization at The Ohio State University. Registration shall not be construed as Ohio State's approval, endorsement, or sponsorship of our registered student organization's publications, activities, purposes, actions or positions.`,
  unconfirmed: `${site.name} is run by students. This website is not a publication of The Ohio State University, and nothing on it should be read as the university's approval, endorsement, or sponsorship.`,
}[site.registration];

/**
 * "By the numbers" on the home page. The section stays hidden until every
 * entry has a confirmed value, so nothing unverified is ever shown.
 */
// TODO(content): four confirmed numbers, e.g. { value: "100+", label: "Members", note: "Across all four cohorts" }.
export const stats: { value: string; label: string; note: string }[] = [];
