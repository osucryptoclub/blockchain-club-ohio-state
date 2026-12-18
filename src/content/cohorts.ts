/**
 * The cohorts, in the order they appear in the Cohorts menu, on the home
 * page, and on /cohorts. Each one gets its own page at /cohorts/<slug>.
 *
 * `description` opens the cohort's page and its card on /cohorts. `focus`
 * and `highlights` are the tags and three lines beside its photo.
 */

import type { PhotoId } from "./photos";

export type Cohort = {
  slug: string;
  name: string;
  description: string;
  focus: string[];
  highlights: string[];
  photo: PhotoId;
};

export const cohorts: Cohort[] = [
  {
    slug: "builders",
    name: "Builders",
    description:
      "Builders write real software together: club tools, hackathon projects, and apps on-chain. Beginners pair up with people who have shipped before.",
    focus: ["Smart contracts", "Web apps", "Hackathons"],
    highlights: [
      "Club teams entering student and industry hackathons",
      "Team projects, from on-chain apps to tools the club runs on",
      "Hands-on workshops on smart contracts and wallets",
    ],
    photo: "classroom",
  },
  {
    slug: "investment",
    name: "Investment",
    description:
      "Investment members learn how digital-asset markets work and practice building and defending an investment thesis. Education, not financial advice.",
    focus: ["Market structure", "Token research", "Risk"],
    highlights: [
      "Pitch nights where members present and defend a thesis",
      "Regular recaps of what moved in crypto markets and why",
      "Student investment and case competitions as a team",
    ],
    photo: "rooftop",
  },
  {
    slug: "research",
    name: "Research",
    description:
      "Research members dig into how protocols and crypto markets really work, then write up what they find so everyone in the club can learn from it.",
    focus: ["Protocol deep dives", "On-chain data", "Writing"],
    highlights: [
      "Member write-ups on protocols and trends",
      "A regular paper club that reads one paper together",
      "Presenting findings at meetings and conferences",
    ],
    photo: "conferenceStage",
  },
  {
    slug: "growth",
    name: "Growth",
    description:
      "The Growth Team, formerly Marketing, is just getting started. Help shape how the club reaches more students through social media, content, events, and partnerships.",
    focus: ["Social media", "Events", "Partnerships"],
    highlights: [
      "Running the club's Instagram and LinkedIn",
      "Helping plan general body events and speaker nights",
      "Working with sponsors and other student organizations",
    ],
    photo: "clubRoom",
  },
];

export const getCohort = (slug: string) => cohorts.find((c) => c.slug === slug);

/** "01", "02", ... in menu order. */
export const cohortNumber = (slug: string) => String(cohorts.findIndex((c) => c.slug === slug) + 1).padStart(2, "0");
