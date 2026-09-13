import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import PlaceholderImage from "../components/ui/PlaceholderImage";
import { ourPurposeParagraphs, whereWeOperate, mines, leadershipIntro, leaders } from "../data/operations";

export default function Operations() {
  return (
    <>
      <SEO
        title="Operations"
        description="Where Golden Reef Mining operates: Ruia Gold Prospect, Shashi Mine, Felixburg (Welcome) Mine and Nyangiti Vanadium, plus our leadership team."
      />

      <PageHero
        eyebrow="What We Do"
        title="Four operations, one purpose"
        lede="Exploring for mineral resources and deploying human and financial resources for their sustainable extraction."
        imageReplaceWith="gallery/dump-truck-pit-mine.webp"
        imageAlt="Haul truck carrying ore along a dirt road through an open-pit mine, with excavators working in the distance"
        imageIsFinal
      />

      <section className="section">
        <div className="container grid grid--2">
          <Reveal className="content-block">
            <p className="eyebrow">Our Purpose</p>
            {ourPurposeParagraphs.map((paragraph) => (
              <p className="lede" key={paragraph.slice(0, 20)}>
                {paragraph}
              </p>
            ))}
          </Reveal>
          <Reveal delay={100} className="content-block">
            <p className="eyebrow">Where We Operate</p>
            <p className="lede">{whereWeOperate}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark" id="portfolio">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Portfolio Overview</p>
            <h2>Ruia Gold Prospect, Shashi, Felixburg &amp; Nyangiti</h2>
          </Reveal>

          <div style={{ display: "grid", gap: "var(--space-xl)", marginTop: "var(--space-lg)" }}>
            {mines.map((mine, index) => (
              <Reveal key={mine.name} delay={(index % 2) * 100}>
                <article className="card mine-card">
                  <div className="card__media" style={{ height: "100%" }}>
                    <PlaceholderImage
                      replaceWith={mine.image}
                      alt={`${mine.name} site photograph`}
                      ratio="1 / 1"
                      isFinal={mine.imageIsFinal}
                      focalPoint={mine.focalPoint}
                    />
                  </div>
                  <div className="card__body">
                    <p className="card__eyebrow">
                      {mine.commodity} &middot; {mine.status}
                    </p>
                    {mine.reportPath ? (
                      <h3>
                        <Link to={mine.reportPath} className="mine-card__report-link">
                          {mine.name}
                        </Link>
                      </h3>
                    ) : (
                      <h3>{mine.name}</h3>
                    )}
                    <p style={{ fontSize: "0.9rem", opacity: 0.75, marginBottom: "var(--space-sm)" }}>
                      {mine.location}
                    </p>
                    {mine.descriptionParagraphs ? (
                      mine.descriptionParagraphs.map((paragraph, i, arr) => (
                        <p
                          style={i === arr.length - 1 ? { marginBottom: 0 } : undefined}
                          key={paragraph.slice(0, 20)}
                        >
                          {paragraph}
                        </p>
                      ))
                    ) : (
                      <p style={{ margin: 0 }}>{mine.description}</p>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="leadership">
        <div className="container">
          <Reveal className="content-block">
            <p className="eyebrow">Our Leadership</p>
            <p className="lede">{leadershipIntro}</p>
          </Reveal>

          <div className="grid grid--2" style={{ marginTop: "var(--space-lg)" }}>
            {leaders.map((leader, index) => (
              <Reveal key={leader.name} delay={index * 100}>
                <article className="card">
                  <div className="card__media">
                    <PlaceholderImage
                      replaceWith={leader.image}
                      alt={`Portrait of ${leader.name}`}
                      ratio="4 / 5"
                      tile
                      isFinal={leader.imageIsFinal}
                    />
                  </div>
                  <div className="card__body">
                    <p className="card__eyebrow">{leader.role}</p>
                    <h3>{leader.name}</h3>
                    <p style={{ margin: 0 }}>{leader.bio}</p>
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
