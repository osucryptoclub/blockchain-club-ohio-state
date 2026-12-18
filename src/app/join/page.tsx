import type { Metadata } from "next";
import { Action } from "@/components/action";
import { ChannelList } from "@/components/channel-list";
import { Countdown } from "@/components/countdown";
import { PageHero } from "@/components/page-hero";
import { Split } from "@/components/section";
import { applications } from "@/content/applications";
import { channel, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Join the Club",
  description: `How to join ${site.name}. Open to students of any major and experience level.`,
  alternates: { canonical: "/join" },
};

export default function Join() {
  const groupme = channel("groupme");
  const steps = [
    {
      step: "Step 01",
      title: "The general body",
      text: "Open to anyone, with no application. Join the GroupMe and come to the next meeting.",
      action: <Action href={groupme.url ?? "/general-body#groupme"}>Join the GroupMe</Action>,
    },
    {
      step: "Step 02",
      title: "A cohort",
      text: "Builders, Investment, Research, or Growth. Fill out the interest form and we’ll reach out.",
      action: (
        <Action href="/cohorts#interest" variant="outline">
          Fill out the interest form
        </Action>
      ),
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="Join the"
        accent="club."
        action={
          <>
            <Action href="/general-body">Join the general body</Action>
            <Action href="/find-your-cohort" variant="outline">
              Find your cohort
            </Action>
          </>
        }
      >
        <p>Everyone is welcome. Start with the general body, and join a cohort whenever you’re ready to go deeper.</p>
      </PageHero>

      <section className="band">
        <div className="shell">
          <ol className="grid gap-4 lg:grid-cols-2">
            {steps.map((s) => (
              <li key={s.step} className="relative flex flex-col border border-white/10 bg-coal p-6 lg:p-10">
                <span aria-hidden="true" className="absolute top-0 left-0 h-0.5 w-16 bg-scarlet" />
                <span className="meta text-scarlet-light">{s.step}</span>
                <h2 className="display mt-6 text-[clamp(2rem,3.4vw,3rem)] leading-none">{s.title}</h2>
                <p className="mt-5 mb-10 max-w-[46ch] text-lead text-gray-400">{s.text}</p>
                <div className="mt-auto">{s.action}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Split id="applications" eyebrow="Applications" title="Next cohort window" tone="coal">
        <Countdown apps={applications} />
      </Split>

      <Split id="channels" eyebrow="Channels" title="Where to find us">
        <ChannelList />
      </Split>
    </>
  );
}
