import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import PlaceholderImage from "../components/ui/PlaceholderImage";
import { communityIntroParagraphs, csrSections } from "../data/community";

export default function Community() {
  return (
    <>
      <SEO
        title="Corporate Social Responsibility"
        description="How Golden Reef Mining builds better communities: Tsakare Clinic support, road maintenance and rural electrification around our operations."
      />

      <PageHero
        eyebrow="Corporate Social Responsibility"
        title="Building our communities"
        lede="We depend on the communities in which we operate — and they on us. Real, ongoing partnership is how we give back."
        imageReplaceWith="gallery/site-africa.webp"
        imageAlt="Loaded haul truck raising dust at golden hour"
        imageIsFinal
      />

      <section className="section">
        <div className="container">
          <Reveal className="content-block">
            {communityIntroParagraphs.map((paragraph) => (
              <p className="lede" key={paragraph.slice(0, 20)}>
                {paragraph}
              </p>
            ))}
            <p className="form-note">
              Community investment is separate from, but closely linked to, our formal{" "}
              <Link to="/sustainability/">ESG commitments</Link> on environmental and
              health &amp; safety compliance.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div style={{ display: "grid", gap: "var(--space-xl)" }}>
            {csrSections.map((section, index) => (
              <Reveal key={section.heading} delay={(index % 3) * 80}>
                <article className="card mine-card">
                  <div className="card__media">
                    <PlaceholderImage
                      replaceWith={
                        section.image ??
                        `community-${section.heading.toLowerCase().replace(/[^a-z]+/g, "-")}.jpg`
                      }
                      alt={section.heading}
                      ratio="1 / 1"
                      isFinal={section.imageIsFinal}
                    />
                  </div>
                  <div className="card__body">
                    <h3>{section.heading}</h3>
                    <p style={{ margin: 0 }}>{section.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
