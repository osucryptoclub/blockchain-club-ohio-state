import type { CSSProperties, ReactNode } from "react";
import { OvalStatic } from "@/components/oval-static";

type Props = { title: string; children: ReactNode; action?: ReactNode; tone?: "night" | "day" };

const grounds = {
  night: {
    section: "bg-black text-white",
    glow: "bg-[radial-gradient(58rem_25rem_at_80%_100%,#bb0000,#5c0000_42%,transparent_76%)] max-lg:bg-[radial-gradient(34rem_15rem_at_70%_100%,#bb0000,#5c0000_42%,transparent_76%)]",
    oval: "text-white/55",
    title: "metal",
  },
  day: {
    section: "bg-mist text-black",
    glow: "bg-[radial-gradient(58rem_25rem_at_80%_100%,#f4c9c5,#f9e3e1_45%,transparent_78%)] max-lg:bg-[radial-gradient(34rem_15rem_at_70%_100%,#f4c9c5,#f9e3e1_45%,transparent_78%)]",
    oval: "text-scarlet/35",
    title: "",
  },
};

/** Opener shared by every inner page. `day` is the light version for the welcoming pages. */
export function PageHero({ title, children, action, tone = "night" }: Props) {
  const g = grounds[tone];
  return (
    <section className={`relative isolate overflow-hidden ${g.section}`}>
      <div aria-hidden="true" className={`absolute inset-0 -z-10 ${g.glow}`} />
      <OvalStatic className={`absolute -right-48 -bottom-[19rem] -z-10 size-[40rem] lg:-right-24 lg:-bottom-[26rem] lg:size-[62rem] ${g.oval}`} />
      <div className="shell flex flex-col justify-end pt-24 pb-64 lg:min-h-[min(44rem,calc(100svh-9rem))] lg:pt-36 lg:pb-28">
        <h1 className={`enter wide max-w-[14ch] text-title ${g.title}`}>{title}</h1>
        <p className="enter mt-8 max-w-[44ch] text-lead" style={{ "--delay": "120ms" } as CSSProperties}>
          {children}
        </p>
        {action && (
          <div className="enter mt-10 flex flex-wrap gap-4" style={{ "--delay": "220ms" } as CSSProperties}>
            {action}
          </div>
        )}
      </div>
    </section>
  );
}
