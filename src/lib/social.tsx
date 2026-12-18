import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { cohortMarks, type Tone } from "@/lib/cohort-marks";
import type { TrackSlug } from "@/lib/world";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ink = "#0b0b0d";
const scarlet = "#bb0000";
const scarletLight = "#ff4a4a";
const gray = "#a3a3aa";
const colors: Record<Tone, string> = { line: "#ffffff", soft: "#808080", accent: scarlet, deep: "#8c0000" };

const asset = (file: string) => readFile(join(process.cwd(), "src/assets", file));

/**
 * The site's typefaces, as the TrueType files the image renderer reads (it can't read the
 * WOFF2 that next/font serves). Kept in the repo so builds don't depend on the network.
 */
let fonts: ReturnType<typeof loadFonts> | undefined;
async function loadFonts() {
  const [archivo, inter, plex] = await Promise.all(
    ["archivo-expanded-800.ttf", "inter-400.ttf", "plex-mono-500.ttf"].map((f) => asset(`fonts/${f}`)),
  );
  return [
    { name: "Archivo", data: archivo, weight: 800, style: "normal" },
    { name: "Inter", data: inter, weight: 400, style: "normal" },
    { name: "Plex Mono", data: plex, weight: 500, style: "normal" },
  ] as const;
}

let seal: Promise<string> | undefined;
const loadSeal = () => (seal ??= asset("club-logo.png").then((b) => `data:image/png;base64,${b.toString("base64")}`));

function markSource(slug: TrackSlug) {
  const art = cohortMarks[slug]
    .map((s) =>
      "points" in s
        ? `<polygon points="${s.points}" fill="${colors[s.tone]}"/>`
        : `<path d="${s.path}" stroke="${colors[s.tone]}" stroke-width="${s.width}" fill="none"/>`,
    )
    .join("");
  return `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${art}</svg>`)}`;
}

/** Breaks a title into up to three lines of similar length, so it can be set large. */
function balance(title: string): string[] {
  const words = title.split(" ");
  const count = Math.min(words.length, title.length <= 16 ? 1 : title.length <= 34 ? 2 : 3);
  const widest = (lines: string[]) => Math.max(...lines.map((l) => l.length));
  // Try every way to cut the words into `count` lines; keep the one whose longest line is shortest.
  const split = (from: number, left: number): string[] => {
    if (left === 1) return [words.slice(from).join(" ")];
    let best: string[] = [];
    for (let cut = from + 1; cut <= words.length - left + 1; cut++) {
      const option = [words.slice(from, cut).join(" "), ...split(cut, left - 1)];
      if (!best.length || widest(option) < widest(best)) best = option;
    }
    return best;
  };
  return split(0, count);
}

/**
 * A social preview in the site's style: the club's seal and name, a mono label,
 * the title in wide capitals, and a track's logo where the page has one.
 * Put "\n" in the title to choose the line breaks and set the last line in
 * scarlet, like the page heroes; longer titles without one are wrapped evenly.
 */
export async function socialImage(
  title: string,
  note: string,
  slug?: TrackSlug,
  { eyebrow = "The Ohio State University" }: { eyebrow?: string } = {},
) {
  const [loaded, sealSrc] = await Promise.all([(fonts ??= loadFonts()), loadSeal()]);

  const accent = title.includes("\n");
  const lines = accent ? title.split("\n") : balance(title);
  const longest = Math.max(...lines.map((l) => l.length));
  const width = slug ? 720 : 1056;
  // Wide capitals run about 0.82em per character, spaces and punctuation included.
  const fontSize = Math.round(Math.min(lines.length > 2 ? 76 : 92, (width / longest) * 1.2));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          color: "#fff",
          backgroundColor: ink,
          backgroundImage:
            "radial-gradient(circle at 0% 100%, rgba(187,0,0,0.38), rgba(11,11,13,0) 55%), linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 64px 64px, 64px 64px",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sealSrc} width={64} height={64} alt="" style={{ marginRight: 20 }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: "Archivo", fontSize: 26, textTransform: "uppercase", letterSpacing: "0.01em" }}>
              Blockchain Club
            </div>
            <div
              style={{
                fontFamily: "Plex Mono",
                fontSize: 16,
                color: gray,
                letterSpacing: "0.16em",
                marginTop: 6,
                textTransform: "uppercase",
              }}
            >
              at Ohio State
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", width }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontFamily: "Plex Mono",
                fontSize: 20,
                color: scarletLight,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                marginBottom: 26,
              }}
            >
              <div style={{ width: 10, height: 10, background: scarletLight, marginRight: 14 }} />
              {eyebrow}
            </div>
            {lines.map((line, i) => (
              <div
                key={line}
                style={{
                  fontFamily: "Archivo",
                  fontSize,
                  lineHeight: 0.94,
                  whiteSpace: "nowrap",
                  letterSpacing: "-0.01em",
                  textTransform: "uppercase",
                  color: accent && i === lines.length - 1 ? scarlet : "#fff",
                }}
              >
                {line}
              </div>
            ))}
            {note && <div style={{ fontSize: 28, marginTop: 28, color: gray, lineHeight: 1.35 }}>{note}</div>}
          </div>
          {slug && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 300,
                height: 300,
                border: "1px solid rgba(255,255,255,0.14)",
                backgroundColor: "#111111",
                backgroundImage: "radial-gradient(circle at 70% 30%, rgba(187,0,0,0.35), rgba(17,17,17,0) 65%)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={markSource(slug)} width={220} height={220} alt="" />
            </div>
          )}
        </div>
      </div>
    ),
    { ...size, fonts: [...loaded] },
  );
}
