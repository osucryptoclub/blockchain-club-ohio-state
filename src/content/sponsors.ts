/**
 * Confirmed sponsors only, in the order they appear on the home page. Logos go
 * in public/sponsors/ and need to read on black. Set `markOnly` when the logo
 * is just a symbol, so the name is set beside it.
 */

export type Sponsor = { name: string; url: string; logo: string; markOnly?: boolean };

export const sponsors: Sponsor[] = [
  { name: "Tangem", url: "https://tangem.com", logo: "/sponsors/tangem.svg" },
  {
    name: "Stand With Crypto",
    url: "https://www.standwithcrypto.org",
    logo: "/sponsors/stand-with-crypto.svg",
    markOnly: true,
  },
];
