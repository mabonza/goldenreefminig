import { useState } from "react";
import type { GalleryImage } from "../../data/gallery";
import Lightbox from "./Lightbox";

interface GalleryProps {
  images: GalleryImage[];
}

/** Mixed-size ("bento") photo grid; any tile opens the full image in a lightbox. */
export default function Gallery({ images }: GalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <button
            type="button"
            key={image.src}
            className="gallery-item"
            onClick={() => setOpenIndex(index)}
          >
            <span className="sr-only">Open larger view: </span>
            <img
              src={image.thumb ?? image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="gallery-item__img"
            />
            <span className="gallery-item__caption" aria-hidden="true">
              {image.caption}
            </span>
          </button>
        ))}
      </div>

      <Lightbox images={images} index={openIndex} onClose={() => setOpenIndex(null)} onIndexChange={setOpenIndex} />
    </>
  );
}
