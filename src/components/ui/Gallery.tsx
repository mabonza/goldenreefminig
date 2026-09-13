import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { GalleryImage } from "../../data/gallery";

interface GalleryProps {
  images: GalleryImage[];
}

export default function Gallery({ images }: GalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpenIndex(null);
    triggerRef.current?.focus();
  }, []);

  const showPrev = useCallback(() => {
    setOpenIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  }, [images.length]);

  const showNext = useCallback(() => {
    setOpenIndex((i) => (i === null ? null : (i + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (openIndex === null) return;
    closeButtonRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, showPrev, showNext]);

  return (
    <>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <button
            type="button"
            key={image.src}
            className="gallery-item"
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setOpenIndex(index);
            }}
          >
            <img src={image.src} alt={image.alt} loading="lazy" className="gallery-item__img" />
            <span className="gallery-item__caption">{image.caption}</span>
          </button>
        ))}
      </div>

      {openIndex !== null &&
        createPortal(
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={images[openIndex].caption}
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <button type="button" className="lightbox__close" onClick={close} ref={closeButtonRef} aria-label="Close">
              ×
            </button>
            <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={showPrev} aria-label="Previous image">
              ‹
            </button>
            <figure className="lightbox__figure">
              <img src={images[openIndex].src} alt={images[openIndex].alt} className="lightbox__img" />
              <figcaption className="lightbox__caption">{images[openIndex].caption}</figcaption>
            </figure>
            <button type="button" className="lightbox__nav lightbox__nav--next" onClick={showNext} aria-label="Next image">
              ›
            </button>
            <p className="lightbox__count">
              {openIndex + 1} / {images.length}
            </p>
          </div>,
          document.body,
        )}
    </>
  );
}
