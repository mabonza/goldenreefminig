import type { CSSProperties } from "react";
import type { MineProfile } from "../../data/types";
import PlaceholderImage from "./PlaceholderImage";

interface MineMediaProps {
  mine: MineProfile;
  ratio: string;
  /** Small thumbnail version: shows the map pin only, without the label. */
  compact?: boolean;
}

/**
 * A mine's site photo or, while none has been supplied, a branded map-style
 * panel (contour lines and a location pin) so the card never shows a gap or a
 * "placeholder" notice. The panel is decorative: the card text already gives
 * the name and location.
 */
export default function MineMedia({ mine, ratio, compact = false }: MineMediaProps) {
  if (mine.image) {
    return (
      <PlaceholderImage
        replaceWith={mine.image}
        alt={`${mine.name} site photograph`}
        ratio={ratio}
        isFinal={mine.imageIsFinal}
        focalPoint={mine.focalPoint}
      />
    );
  }

  return (
    <div
      className={`mine-media-fallback ${compact ? "mine-media-fallback--compact" : ""}`.trim()}
      style={{ "--ph-ratio": ratio } as CSSProperties}
      aria-hidden="true"
    >
      <svg className="mine-media-fallback__pin" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
      </svg>
      {!compact && (
        <span className="mine-media-fallback__label">
          {mine.commodity} · {mine.location}
        </span>
      )}
    </div>
  );
}
