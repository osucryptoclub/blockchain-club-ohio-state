import type { Metadata } from "next";
import { Action } from "@/components/action";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Thanks for your interest",
  robots: { index: false },
};

export default function Thanks() {
  return (
    <PageHero
      eyebrow="Interest form received"
      title="Thanks!"
      accent="We got it."
      action={
        <>
          <Action href="/general-body">Join the general body</Action>
          <Action href="/" variant="outline">
            Back to home
          </Action>
        </>
      }
    >
      Someone from the club will reach out soon. In the meantime, come hang out at a general body meeting.
    </PageHero>
  );
}
