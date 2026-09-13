import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import SectionNav from "../components/ui/SectionNav";
import { sustainabilitySections } from "../data/sustainability";

const SECTION_NAV_ITEMS = [
  { id: "our-approach", label: "Our Approach" },
  { id: "environmental-compliance", label: "Environmental Compliance" },
  { id: "health-safety", label: "Health & Safety" },
  { id: "climate-nature", label: "Climate & Nature" },
  { id: "legal-compliance", label: "Legal Compliance" },
  { id: "local-procurement", label: "Local Procurement" },
];

export default function Sustainability() {
  return (
    <>
      <SEO
        title="ESG"
        description="Our approach to environmental compliance, health & safety, community-building, legal compliance and contributing to a better Zimbabwe."
      />

      <PageHero
        eyebrow="ESG"
        title="A business imperative, not a buzzword"
        lede="We manage our business in a manner that protects the environment, preserves natural resources, and takes care of the needs of all our stakeholders. This sits alongside — and links directly to — our community programmes."
        imageReplaceWith="gallery/20150610_072202.webp"
        imageAlt="Heap leach pad under construction, lined with geotextile fabric, with the Zimbabwean highveld in the background"
        imageIsFinal
      />

      <div className="container">
        <SectionNav items={SECTION_NAV_ITEMS} />
      </div>

      <section className="section">
        <div className="container">
          {sustainabilitySections.slice(0, 3).map((section, index) => (
            <Reveal
              key={section.heading}
              delay={index * 80}
              className="content-block"
              id={section.heading.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "")}
            >
              <h2>{section.heading}</h2>
              <p className="lede">{section.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--green" id="climate-nature">
        <div className="container grid grid--2">
          <Reveal>
            <p className="eyebrow">Climate Response</p>
            <h2>Acting on climate change</h2>
            <p className="lede">
              Our transition to a low-carbon environment is a key component of environmental
              stewardship across our operations and projects — covering energy and carbon
              management, water management, tailings management and mine closure planning.
            </p>
            <Link to="/who-we-are#acting-on-climate-change" className="btn btn--outline">
              Read Our Full Climate Commitment
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Rehabilitation &amp; Nature</p>
            <h2>Helping nature return</h2>
            <p className="lede">
              We show our gratitude for the resources around us by rehabilitating the environment
              through tree-planting initiatives and land reclamation at our sites.
            </p>
            <Link to="/who-we-are#helping-nature-return" className="btn btn--outline">
              Read Our Full Nature Commitment
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {sustainabilitySections.slice(3, 5).map((section, index) => (
            <Reveal
              key={section.heading}
              delay={index * 80}
              className="content-block"
              id={section.heading.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "")}
            >
              <h2>{section.heading}</h2>
              <p className="lede">{section.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--dark" id="local-procurement">
        <div className="container">
          {sustainabilitySections.slice(5).map((section, index) => (
            <Reveal key={section.heading} delay={index * 80} className="content-block">
              <h2>{section.heading}</h2>
              <p className="lede">{section.body}</p>
            </Reveal>
          ))}
          <Reveal delay={160}>
            <Link to="/suppliers" className="btn btn--outline">
              Our Supplier &amp; Procurement Standards
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
