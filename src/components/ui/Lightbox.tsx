import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { GalleryImage } from "../../data/gallery";

interface LightboxProps {
  images: GalleryImage[];
  /** Index of the image to show, or null when closed. */
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

const SWIPE_THRESHOLD = 50;

export default function Lightbox({ images, index, onClose, onIndexChange }: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const isOpen = index !== null;
  const count = images.length;

  const showPrev = () => index !== null && onIndexChange((index - 1 + count) % count);
  const showNext = () => index !== null && onIndexChange((index + 1) % count);

  // Open/close side effects: focus management and scroll lock.
  useEffect(() => {
    if (!isOpen) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      returnFocusRef.current?.focus();
    };
  }, [isOpen]);

  // Keyboard navigation.
  useEffect(() => {
    if (index === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onIndexChange((index - 1 + count) % count);
      if (event.key === "ArrowRight") onIndexChange((index + 1) % count);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, count, onClose, onIndexChange]);

  // Warm the cache for the neighbouring images so prev/next feels instant.
  useEffect(() => {
    if (index === null || count < 2) return;
    [index - 1, index + 1].forEach((i) => {
      const img = new Image();
      img.src = images[(i + count) % count].src;
    });
  }, [index, count, images]);

  if (index === null) return null;
  const image = images[index];

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const deltaX = event.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (deltaX > SWIPE_THRESHOLD) showPrev();
        if (deltaX < -SWIPE_THRESHOLD) showNext();
      }}
    >
      <button type="button" className="lightbox__close" onClick={onClose} ref={closeButtonRef} aria-label="Close">
        ×
      </button>
      {count > 1 && (
        <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={showPrev} aria-label="Previous image">
          ‹
        </button>
      )}
      <figure className="lightbox__figure">
        <img key={image.src} src={image.src} alt={image.alt} className="lightbox__img" />
        <figcaption className="lightbox__caption">{image.caption}</figcaption>
      </figure>
      {count > 1 && (
        <button type="button" className="lightbox__nav lightbox__nav--next" onClick={showNext} aria-label="Next image">
          ›
        </button>
      )}
      <p className="lightbox__count">
        {index + 1} / {count}
      </p>
    </div>,
    document.body,
  );
}
