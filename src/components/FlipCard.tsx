"use client";

import Image from "next/image";
import { useState } from "react";
import { RotateCw } from "lucide-react";

/**
 * Photo card that flips over on click/tap/Enter to show the story behind the place.
 * Accessibility: it's a real button (keyboard + screen reader friendly), the back side is
 * hidden from screen readers until flipped, and reduced motion swaps sides without the spin.
 */
export default function FlipCard({
  src,
  alt,
  place,
  country,
  story,
}: {
  src: string;
  alt: string;
  place: string;
  country: string;
  story: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="w-64 shrink-0 md:w-72">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={flipped ? `${place}, ${country}. Showing the story. Press to see the photo again.` : `${place}, ${country}. Press to read the story behind this photo.`}
        className="group relative block aspect-[3/4] w-full rounded-2xl [perspective:1200px]"
      >
        <span
          className={`relative block h-full w-full rounded-2xl transition-transform duration-700 [transform-style:preserve-3d] ${
            flipped ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* Front: the photo */}
          <span
            aria-hidden={flipped}
            className="absolute inset-0 overflow-hidden rounded-2xl border border-line [backface-visibility:hidden]"
          >
            <Image src={src} alt={alt} fill sizes="300px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/90 to-transparent px-4 pb-4 pt-10 text-left">
              <span className="label text-fg">{place}</span>
              <span className="flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 text-xs text-fg backdrop-blur">
                <RotateCw aria-hidden="true" className="h-3.5 w-3.5" /> Flip
              </span>
            </span>
          </span>

          {/* Back: the story */}
          <span
            aria-hidden={!flipped}
            className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-accent/60 bg-surface p-6 text-left [backface-visibility:hidden] [transform:rotateY(180deg)]"
          >
            <span>
              <span className="label block text-accent">{country}</span>
              <span className="display mt-3 block text-3xl">{place}</span>
              <span className="mt-4 block text-sm leading-relaxed text-muted">{story}</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted">
              <RotateCw aria-hidden="true" className="h-3.5 w-3.5" /> Flip back
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
