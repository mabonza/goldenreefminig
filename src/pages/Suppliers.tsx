import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import { suppliersPhilosophyParagraphs, supplierExpectations } from "../data/suppliers";

export default function Suppliers() {
  return (
    <>
      <SEO
        title="Our Suppliers"
        description="Our procurement philosophy and expectations of suppliers at Golden Reef Mining, including local procurement, competitive bidding and due diligence."
      />

      <PageHero
        eyebrow="Our Suppliers"
        title={"Partnering with like‑minded suppliers"}
        lede="High quality, transparency and accountability are non-negotiable throughout our procurement processes."
        imageReplaceWith="gallery/construction-site.webp"
        imageAlt="Aerial view of excavators and haul trucks working across an open earthworks site"
        imageIsFinal
      />

      <section className="section">
        <div className="container">
          <Reveal className="content-block">
            <p className="eyebrow">Our Philosophy</p>
            {suppliersPhilosophyParagraphs.map((paragraph) => (
              <p className="lede" key={paragraph.slice(0, 20)}>
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <Reveal className="content-block">
            <p className="eyebrow">Our Expectations</p>
            <h2>Competitive quotations, due diligence and vetting</h2>
            <ul className="numbered-list">
              {supplierExpectations.map((item) => (
                <li key={item}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--green">
        <div className="container">
          <Reveal>
            <h2>Become a supplier</h2>
            <p className="lede">
              To register your interest as a supplier or to make an enquiry about our procurement
              process, get in touch and select "Suppliers" as your area of interest.
            </p>
            <Link to="/contact/?interest=suppliers" className="btn btn--primary">
              Make a Supplier Enquiry
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
