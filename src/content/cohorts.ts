/**
 * Cohorts. Each entry gets its own page at /cohorts/<slug> and a place in the
 * Cohorts menu, in the order below. Members join a cohort from
 * src/content/people.ts, and projects from src/content/projects.ts (set
 * `cohort` to this slug), so a new cohort needs nothing but an entry here.
 *
 * `done` is what the cohort has already done. Only list things that happened,
 * and add links (GitHub, YouTube, slides) wherever they exist. `ahead` is what
 * members can look forward to next semester.
 *
 * Example (copy into the array below and replace every value):
 *
 *   {
 *     slug: "design",
 *     name: "Design",
 *     term: "Spring 2027",
 *     status: "upcoming",                  // "upcoming" | "active" | "complete"
 *     summary: "One or two sentences, shown on the Cohorts overview.",
 *     intro: ["A paragraph for the top of the cohort's own page."],
 *     focus: ["Brand", "Product design"],
 *     done: [{ title: "Something we did", text: "What happened.", links: [{ label: "GitHub", url: "https://..." }] }],
 *     ahead: [{ title: "Something coming", text: "What to look forward to." }],
 *   },
 */

export const cohortStatuses = {
  upcoming: "Starting soon",
  active: "In session",
  complete: "Complete",
} as const;

type Link = { label: string; url: string };
export type Highlight = { title: string; text: string; links?: Link[] };

export type Cohort = {
  slug: string;
  name: string;
  term: string;
  status: keyof typeof cohortStatuses;
  /** One or two sentences for the Cohorts overview and the menu. */
  summary: string;
  /** Paragraphs at the top of the cohort's own page. */
  intro: string[];
  focus: string[];
  /** Marks a cohort that is just getting started. */
  isNew?: boolean;
  /** The cohort’s old name, if it was renamed. */
  formerly?: string;
  teams?: { name: string; focus: string }[];
  /** What the cohort has done so far. */
  done?: Highlight[];
  /** What members can look forward to next semester. */
  ahead: Highlight[];
};

export const cohorts: Cohort[] = [
  {
    slug: "builders",
    name: "Builders",
    term: "Fall 2026",
    status: "active",
    summary:
      "Builders write real software together: club tools, hackathon projects, and apps on-chain. Beginners pair up with people who have shipped before.",
    intro: [
      "Builders is where members learn by making things. We work in small teams on software the club actually uses, and we take on hackathons together.",
      "You don’t need to be a senior engineer. You need to be curious and willing to ship something a little better each week, with teammates who will review your code and help you get unstuck.",
    ],
    focus: ["Smart contracts", "Web apps", "Data and automation", "Hackathons"],
    teams: [
      {
        name: "Collectors",
        focus: "Pull articles from approved feeds into the shared database, tagged by topic.",
      },
    ],
    done: [
      {
        title: "Research Pipeline",
        text: "A daily archive of trusted sources for member research. Collectors pull from approved feeds into one database, tagged by topic, with a reader for browsing and search.",
        links: [{ label: "GitHub", url: "https://github.com/osucryptoclub/research-pipeline" }],
      },
      // TODO(content): add each hackathon here with its demo video and repository, e.g.
      // { title: "Hackathon name, Month Year", text: "What the team built.", links: [
      //   { label: "Demo on YouTube", url: "https://youtube.com/..." },
      //   { label: "GitHub", url: "https://github.com/..." },
      // ] },
    ],
    ahead: [
      { title: "Hackathons", text: "Club teams entering student and industry hackathons, with practice builds beforehand." },
      { title: "New projects", text: "Fresh team projects open to new members, from on-chain apps to tools the club runs on." },
      { title: "Conferences", text: "Trips to blockchain conferences to meet builders and see what other schools are making." },
      { title: "Workshops and speakers", text: "Hands-on sessions on smart contracts and wallets, plus engineers sharing how they ship." },
    ],
  },
  {
    slug: "investment",
    name: "Investment",
    term: "Fall 2026",
    status: "active",
    summary:
      "Investment members learn how digital-asset markets work and practice building and defending an investment thesis. Education, not financial advice.",
    intro: [
      "Investment is a place to learn markets with other students. We study how digital assets are issued, priced, and traded, and we practice writing an investment thesis and defending it in front of the group.",
      "Nothing here is financial advice. The goal is to learn to think clearly about risk and evidence, which helps whatever you end up doing.",
    ],
    focus: ["Market structure", "Token research", "Risk", "Portfolio theory"],
    // TODO(content): pitches, theses, and competitions so far, e.g.
    // done: [{ title: "Pitch night: <asset>", text: "What was argued.", links: [{ label: "Slides", url: "https://..." }] }],
    ahead: [
      { title: "Pitch nights", text: "Members present an investment thesis and the group asks the hard questions." },
      { title: "Market updates", text: "Short, regular recaps of what moved in crypto markets and why." },
      { title: "Guest investors", text: "Conversations with people who work in funds, trading, and venture." },
      { title: "Competitions", text: "Entering student investment and case competitions as a team." },
    ],
  },
  {
    slug: "research",
    name: "Research",
    term: "Fall 2026",
    status: "active",
    summary:
      "Research members dig into how protocols and crypto markets really work, then write up what they find so everyone in the club can learn from it.",
    intro: [
      "Research is for members who like to ask why. We read whitepapers and papers together, look at what is happening on-chain, and turn it into write-ups and talks the rest of the club can use.",
      "Every write-up is reviewed by other members before it goes out, so you get honest feedback and get better at explaining hard ideas simply.",
    ],
    focus: ["Protocol deep dives", "Paper reading", "On-chain data", "Writing and presenting"],
    // TODO(content): reports and write-ups so far, e.g.
    // done: [{ title: "Report title", text: "What we found.", links: [{ label: "Read the report", url: "https://..." }] }],
    ahead: [
      { title: "Published reports", text: "Member write-ups on protocols and trends, posted for the club and the public." },
      { title: "Paper club", text: "A regular, relaxed session reading one paper together and talking it through." },
      { title: "Talks and speakers", text: "Members presenting findings at general body meetings, and researchers visiting to share theirs." },
      { title: "Conferences", text: "Bringing our work to student blockchain conferences and research events." },
    ],
  },
  {
    slug: "growth",
    name: "Growth",
    term: "Fall 2026",
    status: "active",
    isNew: true,
    formerly: "Marketing",
    summary:
      "The Growth Team, formerly Marketing, is just getting started. Help shape how the club reaches more students through social media, content, events, and partnerships.",
    intro: [
      "We’re just getting started, and we want you to help shape it. The Growth Team used to be Marketing. Now it is a full cohort focused on getting more Ohio State students involved in the club.",
      "Members run our social media, make content, help plan events, and work with partners and sponsors. Because the cohort is just starting, the people who join now get to decide how it runs.",
    ],
    focus: ["Social media", "Content and design", "Events", "Partnerships"],
    // TODO(content): campaigns as they happen, e.g.
    // done: [{ title: "Campaign name", text: "What it did.", links: [{ label: "Instagram", url: "https://..." }] }],
    ahead: [
      { title: "Founding the cohort", text: "Setting up how Growth works, with founding members leading the way." },
      { title: "Social media and content", text: "Running our Instagram and LinkedIn, with photos, videos, and recaps of every event." },
      { title: "Bigger events", text: "Helping plan general body events, giveaways, and speaker nights." },
      { title: "Partnerships", text: "Working with sponsors and other student organizations to grow the community." },
    ],
  },
];
