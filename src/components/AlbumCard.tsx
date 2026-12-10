"use client";

import Image from "next/image";
import { useState } from "react";
import { RotateCw } from "lucide-react";

/**
 * Album cover that flips on click/tap/Enter to show a short description.
 * The album name sits underneath in small white text. Same accessible flip pattern as FlipCard.
 */
export default function AlbumCard({
  src,
  title,
  artist,
  year,
  about,
}: {
  src: string;
  title: string;
  artist: string;
  year: string;
  about: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <figure>
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        className="group relative block aspect-square w-full rounded-2xl [perspective:1000px]"
      >
        <span className="sr-only">
          {title} by {artist}, flip to read about it
        </span>
        <span
          className={`relative block h-full w-full rounded-2xl transition-transform duration-700 [transform-style:preserve-3d] ${
            flipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* Front: the cover */}
          <span
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden rounded-2xl border border-line [backface-visibility:hidden]"
          >
            <Image src={src} alt="" fill sizes="(min-width: 768px) 256px, (min-width: 640px) 30vw, 45vw" className="object-cover" />
            <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-ink/75 px-2 py-1 text-[0.65rem] text-fg opacity-90 backdrop-blur">
              <RotateCw className="h-3 w-3" /> Flip
            </span>
          </span>

          {/* Back: the description */}
          <span
            aria-hidden={!flipped}
            className="absolute inset-0 flex flex-col overflow-y-auto rounded-2xl border border-accent/60 bg-surface p-4 text-left [backface-visibility:hidden] [transform:rotateY(180deg)]"
          >
            <span className="label block !text-[0.65rem] text-accent">
              {artist} · {year}
            </span>
            <span className="mt-2 block text-sm leading-relaxed text-muted">{about}</span>
          </span>
        </span>
      </button>
      <figcaption className="mt-3 text-sm font-medium text-fg">{title}</figcaption>
    </figure>
  );
}
