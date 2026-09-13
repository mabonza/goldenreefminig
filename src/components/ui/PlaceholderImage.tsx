import { useState, type CSSProperties } from "react";

interface PlaceholderImageProps {
  /** The final filename the client should drop in to replace this placeholder. */
  replaceWith: string;
  /** Describes the intended photo subject; doubles as the alt text once replaced. */
  alt: string;
  ratio?: string;
  className?: string;
  tile?: boolean;
  /** Set once the real, client-approved photo is in place — hides the "dummy" tag. */
  isFinal?: boolean;
  /** CSS object-position value, so the important subject isn't cropped out when the
   * source photo's aspect ratio doesn't match the display ratio. Defaults to "center". */
  focalPoint?: string;
}

export default function PlaceholderImage({
  replaceWith,
  alt,
  ratio,
  className = "",
  tile = false,
  isFinal = false,
  focalPoint,
}: PlaceholderImageProps) {
  const [dummyFailed, setDummyFailed] = useState(false);
  const style = ratio ? ({ "--ph-ratio": ratio } as CSSProperties) : undefined;

  if (!dummyFailed) {
    return (
      <div
        className={`placeholder-image placeholder-image--dummy ${tile ? "placeholder-image--tile" : ""} ${className}`.trim()}
        style={style}
      >
        <img
          src={`/images/${replaceWith}`}
          alt={alt}
          onError={() => setDummyFailed(true)}
          className="placeholder-image__dummy-img"
          style={focalPoint ? { objectPosition: focalPoint } : undefined}
        />
        {!isFinal && (
          <span className="placeholder-image__dummy-tag">Dummy image — replace with: {replaceWith}</span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`placeholder-image ${tile ? "placeholder-image--tile" : ""} ${className}`.trim()}
      style={style}
      role="img"
      aria-label={alt}
    >
      <span className="placeholder-image__label">Placeholder — replace with: {replaceWith}</span>
    </div>
  );
}
