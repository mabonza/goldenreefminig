import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { GalleryImage } from "../../data/gallery";
import Lightbox from "./Lightbox";

interface AerialShowcaseProps {
  images: GalleryImage[];
  label: string;
}

const SWIPE_THRESHOLD = 50;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Featured photo viewer: one large image with prev/next controls, a caption
 * bar and a scrollable filmstrip of thumbnails. Clicking the large image opens
 * it fullscreen in the lightbox. Manual only — no autoplay.
 */
export default function AerialShowcase({ images, label }: AerialShowcaseProps) {
  const [active, setActive] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const stripRef = useRef<HTMLUListElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const count = images.length;
  const image = images[active];

  const go = (delta: number) => setActive((i) => (i + delta + count) % count);

  // Keep the active thumbnail visible inside the filmstrip (scrolls the strip only, not the page).
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[active] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - strip.offsetLeft;
    const right = left + thumb.offsetWidth;
    if (left < strip.scrollLeft || right > strip.scrollLeft + strip.clientWidth) {
      strip.scrollTo({ left: Math.max(0, left - strip.clientWidth / 2 + thumb.offsetWidth / 2), behavior: "smooth" });
    }
  }, [active]);

  // Preload the neighbouring full-size images so stepping through feels instant.
  useEffect(() => {
    [active - 1, active + 1].forEach((i) => {
      const img = new Image();
      img.src = images[(i + count) % count].src;
    });
  }, [active, count, images]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (lightboxIndex !== null) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  };

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };
  const onTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (deltaX > SWIPE_THRESHOLD) go(-1);
    if (deltaX < -SWIPE_THRESHOLD) go(1);
  };

  return (
    <div className="aerial" role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      <figure className="aerial__stage">
        <div className="aerial__frame" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <button
            type="button"
            className="aerial__stage-btn"
            onClick={() => setLightboxIndex(active)}
          >
            <span className="sr-only">Open fullscreen: </span>
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={1024}
              height={576}
              className="aerial__stage-img"
            />
            <span className="aerial__expand" aria-hidden="true" />
          </button>

          <button type="button" className="aerial__nav aerial__nav--prev" onClick={() => go(-1)} aria-label="Previous photo">
            <span aria-hidden="true">‹</span>
          </button>
          <button type="button" className="aerial__nav aerial__nav--next" onClick={() => go(1)} aria-label="Next photo">
            <span aria-hidden="true">›</span>
          </button>
        </div>

        <figcaption className="aerial__caption" aria-live="polite">
          <span className="aerial__count">
            <strong>{pad(active + 1)}</strong> / {pad(count)}
          </span>
          <span className="aerial__caption-text">{image.caption}</span>
        </figcaption>
      </figure>

      <ul className="aerial__strip" ref={stripRef} aria-label="Choose a photo">
        {images.map((item, index) => (
          <li key={item.src}>
            <button
              type="button"
              className={`aerial__thumb ${index === active ? "is-active" : ""}`.trim()}
              aria-current={index === active ? "true" : undefined}
              onClick={() => setActive(index)}
            >
              <img src={item.thumb ?? item.src} alt="" loading="lazy" decoding="async" />
              <span className="sr-only">
                Photo {index + 1}: {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        images={images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={(i) => {
          setLightboxIndex(i);
          setActive(i);
        }}
      />
    </div>
  );
}
