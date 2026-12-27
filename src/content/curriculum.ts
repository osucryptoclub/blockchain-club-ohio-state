/** The Curriculum page: what members learn, in order. Everyone starts at the top, then goes deeper in a cohort. */

export const curriculum = {
  // TODO(content): link to the full curriculum. The button says "Coming soon" until it's set.
  url: null as string | null,
  intro:
    "Start with the basics and work up from there. You don’t need any background in crypto, coding, or finance.",
  units: [
    {
      title: "Crypto basics",
      text: "What crypto is, why people use it, and how to handle it safely.",
      topics: ["What a blockchain is", "Bitcoin and Ethereum", "Wallets and keys", "Stablecoins", "Avoiding scams"],
    },
    {
      title: "How blockchains work",
      text: "What happens after you hit send, and how thousands of computers agree on the result.",
      topics: ["Blocks and hashes", "Digital signatures", "Consensus", "Layer 1 and Layer 2"],
    },
    {
      title: "Smart contracts and DeFi",
      text: "The apps that run on-chain, how trading and lending work without a bank, and what can go wrong.",
      topics: ["Smart contracts", "Decentralized exchanges", "Lending", "Risks and hacks"],
    },
    {
      title: "Judging a project",
      text: "How to look past the hype and decide for yourself whether something holds up.",
      topics: ["Reading a whitepaper", "Token supply and value", "Using on-chain data", "Does it need a blockchain?"],
    },
  ],
};
