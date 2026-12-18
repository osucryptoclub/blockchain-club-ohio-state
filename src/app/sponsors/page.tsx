import type { Metadata } from "next";
import { Action } from "@/components/action";
import { PageHero } from "@/components/page-hero";
import { Band, Cells, Closing } from "@/components/section";
import { SponsorGrid } from "@/components/sponsor-grid";
import { site } from "@/content/site";
import { partnerships, sponsors } from "@/content/sponsors";

export const metadata: Metadata = {
  title: "Sponsors & Partners",
  description: `Sponsor, speak, recruit, or collaborate with ${site.name}.`,
  alternates: { canonical: "/sponsors" },
};

export default function Sponsors() {
  return (
    <>
      <PageHero
        eyebrow="Sponsors and partners"
        title="Back the next"
        accent="builders."
        action={<Action href="/contact">Start a conversation</Action>}
      >
        <p>
          Companies, protocols, and funds can support students who are serious about this technology, and get to
          know their work early.
        </p>
      </PageHero>

      <Band
        eyebrow="Supported by"
        title="Sponsors & partners"
        intro="The organizations that support our students, events, and travel."
      >
        {sponsors.length > 0 ? (
          <SponsorGrid sponsors={sponsors} />
        ) : (
          <p className="max-w-[50ch] text-lead text-gray-200">
            We haven’t announced any sponsors yet. Organizations that support the club will be recognized here.
          </p>
        )}
      </Band>

      <Band eyebrow="Partnership" title="Ways to work together" tone="coal">
        <Cells columns={4} items={partnerships.map(({ title, body }) => ({ title, text: body }))} />
      </Band>

      <Closing title="Tell us what you’re working on." href="/contact" label="Contact the club" />
    </>
  );
}
