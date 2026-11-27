import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import SectionNav from "../components/ui/SectionNav";
import { ourBusinessParagraphs, vision, mission, values, ethics, ethicsIntro, whoWeAreSections } from "../data/whoWeAre";
import { leaders } from "../data/operations";

const SECTION_NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "vision-mission", label: "Vision & Mission" },
  { id: "values-ethics", label: "Values & Ethics" },
  { id: "innovation-statement", label: "Innovation" },
  { id: "putting-safety-first", label: "Safety" },
  { id: "fighting-child-labour", label: "Child Labour" },
  { id: "acting-on-climate-change", label: "Climate & Nature" },
  { id: "leadership", label: "Leadership" },
];

export default function WhoWeAre() {
  return (
    <>
      <SEO
        title="Who We Are"
        description="Our business, vision, mission, values, ethics and commitment to safety, people and the environment at Golden Reef Mining."
      />

      <PageHero
        eyebrow="Who We Are"
        title="Zimbabwean roots. Pan-African ambition."
        lede="A minerals exploration and mining company domiciled in Zimbabwe, established in 2007."
        imageReplaceWith="gallery/IMG_0614.webp"
        imageAlt="Two Golden Reef Mining site team members in full protective equipment working safely on an elevated platform"
        imageIsFinal
      />

      <SectionNav items={SECTION_NAV_ITEMS} />

      <section className="section section--tight" id="overview">
        <div className="container">
          <Reveal className="content-block">
            <p className="eyebrow">Company Overview</p>
            <h2>Our Business</h2>
            {ourBusinessParagraphs.map((paragraph) => (
              <p className="lede" key={paragraph.slice(0, 20)}>
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--tight" id="vision-mission">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Vision &amp; Mission</p>
          </Reveal>
          <div className="grid grid--2" style={{ marginTop: "var(--space-md)" }}>
            <Reveal>
              <div className="card">
                <div className="card__body">
                  <p className="card__eyebrow">Our Vision</p>
                  <p style={{ margin: 0 }}>{vision}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="card">
                <div className="card__body">
                  <p className="card__eyebrow">Our Mission</p>
                  <p style={{ margin: 0 }}>{mission}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--dark" id="values-ethics">
        <div className="container grid grid--2">
          <Reveal>
            <h2>Our Values</h2>
            <ul>
              {values.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <h2>Our Ethics</h2>
            <p style={{ marginBottom: 0 }}>{ethicsIntro}</p>
            <ul>
              {ethics.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--pb-tight">
        <div className="container">
          {whoWeAreSections.map((section, index) => (
            <Reveal
              key={section.heading}
              delay={(index % 3) * 80}
              className="content-block"
            >
              <h2 id={section.heading.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "")}>
                {section.heading}
              </h2>
              {section.bodyParagraphs ? (
                section.bodyParagraphs.map((paragraph) => (
                  <p className="lede" key={paragraph.slice(0, 20)}>
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className="lede">{section.body}</p>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--tight section--pt-tight" id="leadership">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Leadership</p>
            <h2>A leadership bench with deep sector experience</h2>
            <p className="lede">
              Our leadership bench spans engineering, geology, metallurgy, human resources,
              corporate affairs and finance, headed by our Chief Executive Officer. Read the
              profiles of our directors, {leaders[0].name} and {leaders[1].name}, and of our
              management team on the Operations page.
            </p>
            <Link to="/operations/#leadership" className="btn btn--primary">
              Meet Our Leadership
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
