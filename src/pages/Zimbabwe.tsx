import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import MineralAccordion from "../components/ui/MineralAccordion";
import { zimbabweIntro, minerals, zimbabweSource } from "../data/zimbabwe";

export default function Zimbabwe() {
  return (
    <>
      <SEO
        title="Zimbabwe Mining Sector"
        description="An overview of Zimbabwe's diversified mining sector: gold, silver, platinum group elements, diamonds, chrome, coal, nickel, asbestos, coal bed methane, copper, iron, pegmatite minerals and dimension stones."
      />

      <PageHero
        eyebrow="Zimbabwe"
        title="Mining sector at a glance"
        lede="Nearly 40 different minerals occur across the length and breadth of Zimbabwe."
        imageReplaceWith="gallery/pit-with-lake.webp"
        imageAlt="Haul trucks on a road beside a turquoise pit lake, with light-coloured quarry walls"
        imageIsFinal
      />

      <section className="section">
        <div className="container">
          <Reveal className="content-block">
            <p className="lede">{zimbabweIntro}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Minerals of Zimbabwe</p>
            <h2 style={{ marginBottom: "var(--space-md)" }}>Explore each commodity</h2>
            <MineralAccordion minerals={minerals} />
            <p style={{ marginTop: "var(--space-lg)", opacity: 0.6, fontSize: "var(--step-small)" }}>
              {zimbabweSource}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
