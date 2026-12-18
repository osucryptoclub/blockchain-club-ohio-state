import Image from "next/image";
import { photos, type PhotoId } from "@/content/photos";

/**
 * One club photograph, cropped to its container around its focus point. The
 * caption tag only shows text that is true of the photo (see photos.ts).
 */
export function ClubPhoto({
  id,
  sizes,
  className = "",
  priority = false,
  caption,
  drift = false,
  fill = false,
}: {
  id: PhotoId;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Overrides the caption from photos.ts. Pass false to hide it. */
  caption?: string | false;
  drift?: boolean;
  /** Fill the nearest positioned parent. */
  fill?: boolean;
}) {
  const photo = photos[id];
  const text = caption === false ? null : (caption ?? ("caption" in photo ? photo.caption : null));
  return (
    <figure className={`photo isolate overflow-hidden bg-panel ${fill ? "absolute inset-0" : "relative"} ${className}`}>
      <Image
        src={photo.full}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        className={`object-cover ${drift ? "drift" : ""}`}
        style={{ objectPosition: `${photo.focus[0] * 100}% ${photo.focus[1] * 100}%` }}
      />
      {text && (
        <figcaption className="meta absolute bottom-0 left-0 bg-ink/90 px-3 py-2 text-gray-200 backdrop-blur-sm">
          {text}
        </figcaption>
      )}
      <span aria-hidden="true" className="absolute top-0 right-0 size-3 bg-scarlet" />
    </figure>
  );
}
