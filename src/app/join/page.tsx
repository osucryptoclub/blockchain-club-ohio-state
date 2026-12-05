import type { Metadata } from "next";
import { Action } from "@/components/action";
import { ChannelList } from "@/components/channel-list";
import { PageHero } from "@/components/page-hero";
import { Split } from "@/components/section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Join the Club",
  description: `How to join ${site.name}. Open to students of any major and experience level.`,
  alternates: { canonical: "/join" },
};

export default function Join() {
  return (
    <>
      <PageHero
        tone="day"
        title="Join the Club."
        action={
          <>
            <Action href="/general-body">Join the general body</Action>
            <Action href="/cohorts#interest" variant="outline">
              Apply to a cohort
            </Action>
            <Action href="/find-your-cohort" variant="outline">
              Find your cohort
            </Action>
          </>
        }
      >
        Everyone is welcome. Start with the general body, and join a cohort whenever you’re ready to go deeper.
      </PageHero>

      <section className="grid lg:grid-cols-2">
        <div className="bg-white py-24 text-black pr-[clamp(1.25rem,4vw,4rem)] pl-[calc(max(0px,(100vw-92rem)/2)+clamp(1.25rem,4vw,4rem))] lg:py-32">
          <p className="font-mono text-sm tracking-wider uppercase opacity-70">Step one</p>
          <h2 className="rise wide mt-4 max-w-[13ch] text-heading">The general body.</h2>
          <p className="muted mt-6 mb-10 max-w-[42ch] text-lead">
            Open to anyone, with no application. Join the GroupMe and come to the next meeting.
          </p>
          <Action href="/general-body">Join the GroupMe</Action>
        </div>
        <div className="bg-scarlet px-[clamp(1.25rem,4vw,4rem)] py-24 text-white lg:py-32">
          <p className="font-mono text-sm tracking-wider uppercase opacity-80">When you’re ready</p>
          <h2 className="rise wide mt-4 max-w-[13ch] text-heading">A cohort.</h2>
          <p className="mt-6 mb-10 max-w-[42ch] text-lead opacity-90">
            Builders, Research, Investment, or Growth. Fill out the interest form and we’ll reach out.
          </p>
          <Action href="/cohorts#interest" variant="inverse">
            Fill out the interest form
          </Action>
        </div>
      </section>

      <Split id="channels" title="Where to find us" tone="mist">
        <ChannelList />
      </Split>
    </>
  );
}
