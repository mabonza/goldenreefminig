import PlaceholderImage from "../ui/PlaceholderImage";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lede: string;
  imageReplaceWith: string;
  imageAlt: string;
  imageIsFinal?: boolean;
  imageFocalPoint?: string;
}

export default function PageHero({
  eyebrow,
  title,
  lede,
  imageReplaceWith,
  imageAlt,
  imageIsFinal = false,
  imageFocalPoint,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero__media">
        <PlaceholderImage
          replaceWith={imageReplaceWith}
          alt={imageAlt}
          ratio="16 / 9"
          isFinal={imageIsFinal}
          focalPoint={imageFocalPoint}
        />
      </div>
      <div className="page-hero__scrim" />
      <div className="page-hero__content">
        <p className="eyebrow" style={{ color: "var(--brand-gold)" }}>
          {eyebrow}
        </p>
        <h1 className="page-hero__title">{title}</h1>
        <p className="page-hero__lede">{lede}</p>
      </div>
    </section>
  );
}
