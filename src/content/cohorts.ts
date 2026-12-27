/**
 * The cohorts, in the order they appear in the Cohorts menu, on the home
 * page, and on /cohorts. Each one gets its own page at /cohorts/<slug>.
 *
 * `description` is what people read first, on the home page and at the top of
 * the cohort's page. `focus` is the row of tags. `activities` and `work` fill
 * the cohort's own page: what members do, and what they have made. Leave either
 * list empty and the page says "Coming soon" there.
 */

export type Cohort = {
  slug: string;
  name: string;
  description: string;
  focus: string[];
  activities: { title: string; text: string }[];
  work: {
    title: string;
    /** Shown until there is something in `items`. */
    comingSoon: string;
    /** Only list things that exist or happened. */
    items: { title: string; text: string; url?: string }[];
  };
};

export const cohorts: Cohort[] = [
  {
    // TODO(content): Research's description, activities, and published reports.
    slug: "research",
    name: "Research",
    description: "Coming soon: what Research does, straight from the people who run it.",
    focus: ["Protocol deep dives", "On-chain data", "Writing"],
    activities: [],
    work: { title: "Reports", comingSoon: "Published research will go here.", items: [] },
  },
  {
    // TODO(content): Investment's description, activities, and past pitches.
    slug: "investment",
    name: "Investment",
    description: "Coming soon: what Investment does, straight from the people who run it.",
    focus: ["Market structure", "Token research", "Risk"],
    activities: [],
    work: { title: "Pitches", comingSoon: "Pitch decks and write-ups will go here.", items: [] },
  },
  {
    slug: "builders",
    name: "Builders",
    description:
      "We meet up and build. Builders enter hackathons, work on independent projects, learn how to put things on-chain, and get very comfortable with AI coding tools and AI workflows.",
    focus: ["Hackathons", "On-chain", "AI coding tools", "AI workflows"],
    activities: [
      {
        title: "Hackathons",
        text: "We form teams, pick an idea, and build it before the clock runs out.",
      },
      {
        title: "Independent projects",
        text: "Got something you want to make? Bring it. Members explore their own ideas and help each other finish them.",
      },
      {
        title: "Putting things on-chain",
        text: "We learn how an idea becomes something live on a blockchain that people can use.",
      },
      {
        title: "Building with AI",
        text: "We use AI coding tools, build AI workflows, and keep up with what AI can do in general.",
      },
    ],
    work: {
      title: "Projects",
      comingSoon: "Projects and hackathon builds will go here.",
      items: [
        {
          title: "Research Pipeline",
          text: "A daily archive of trusted sources for member research, sorted by topic, with a reader for browsing and search.",
          url: "https://github.com/osucryptoclub/research-pipeline",
        },
      ],
    },
  },
  {
    // TODO(content): Growth's description, activities, and events or campaigns.
    slug: "growth",
    name: "Growth",
    description: "Coming soon: what Growth does, straight from the people who run it.",
    focus: ["Social media", "Events", "Partnerships"],
    activities: [],
    work: { title: "Events and campaigns", comingSoon: "Events and campaigns will go here.", items: [] },
  },
];

export const getCohort = (slug: string) => cohorts.find((c) => c.slug === slug);
