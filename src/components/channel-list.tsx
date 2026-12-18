import { ArrowUpRight } from "lucide-react";
import { ChannelIcon } from "@/components/channel-icon";
import { site } from "@/content/site";

const row = "grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 py-5";

/** Every club channel. Open ones are links; the rest say they are coming. */
export function ChannelList() {
  return (
    <ul className="border-t border-white/10">
      {site.channels.map((c) => {
        const body = (
          <>
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center border border-white/15 transition-colors group-hover:border-scarlet group-hover:bg-scarlet"
            >
              <ChannelIcon id={c.id} size={16} />
            </span>
            <span>
              <span className="block font-semibold">{c.label}</span>
              <span className="block text-sm text-gray-400">{c.purpose}</span>
            </span>
          </>
        );
        return (
          <li key={c.id} className="border-b border-white/10">
            {c.url ? (
              <a href={c.url} rel="noopener" className={`group transition-colors hover:bg-white/[0.03] ${row}`}>
                {body}
                <span className="meta inline-flex items-center gap-1.5 text-gray-200 group-hover:text-white">
                  Open <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            ) : (
              <div className={`opacity-60 ${row}`}>
                {body}
                <span className="meta">Coming soon</span>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
