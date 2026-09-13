import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import StatCounter from "../components/ui/StatCounter";
import { theOpportunityParagraphs, theFuture, ourWorkforce, staffDevelopment, investorStats } from "../data/investors";

export default function Investors() {
  return (
    <>
      <SEO
        title="Investors"
        description="The investment opportunity at Golden Reef Mining: gold and chrome assets in Zimbabwe, our workforce, staff development and how to get in touch with our team."
      />

      <PageHero
        eyebrow="Investors"
        title="An opportunity to participate in Zimbabwe's mining growth"
        lede="Long-haul, institutional investors can participate in a diversified gold and chrome mining business with proven engineering and geological expertise."
        imageReplaceWith="gallery/mining-quarry.webp"
        imageAlt="Large excavator silhouetted against a dramatic sunset at a mine site"
        imageIsFinal
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="stat-row">
              {investorStats.map((stat) => (
                <StatCounter key={stat.label} {...stat} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container grid grid--2">
          <Reveal className="content-block">
            <p className="eyebrow">The Opportunity</p>
            {theOpportunityParagraphs.map((paragraph) => (
              <p className="lede" key={paragraph.slice(0, 20)}>
                {paragraph}
              </p>
            ))}
            <p className="form-note" style={{ color: "color-mix(in srgb, var(--brand-paper) 55%, transparent)" }}>
              Content review note: the US$50 million capital figure, 150kg/month output target and
              Victoria Falls Stock Exchange listing plans above are Golden Reef Mining's own
              stated ambitions from company-supplied material, not independently verified or
              confirmed as current. Reconfirm with the company before quoting externally.
            </p>
          </Reveal>
          <Reveal delay={100} className="content-block">
            <p className="eyebrow">The Future</p>
            <p className="lede">{theFuture}</p>
            <div className="investor-highlight">
              <div className="investor-highlight__logo">
                <img src="/images/victoria-falls-stock.png" alt="Victoria Falls Stock Exchange logo" />
              </div>
              <p className="investor-highlight__text">Soon to be listed on the Victoria Falls Stock Exchange</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            <Reveal>
              <div className="card">
                <div className="card__body">
                  <p className="card__eyebrow">Our Workforce</p>
                  <p style={{ margin: 0 }}>{ourWorkforce}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="card">
                <div className="card__body">
                  <p className="card__eyebrow">Staff Development</p>
                  <p style={{ margin: 0 }}>{staffDevelopment}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="card">
                <div className="card__body">
                  <p className="card__eyebrow">Risks &amp; Responsible-Development Commitments</p>
                  <p style={{ margin: 0 }}>
                    As with any capital-intensive mining development, returns depend on successful
                    capital raising, commodity prices and continued regulatory reform in Zimbabwe's
                    mining sector. Golden Reef Mining's approach to managing these risks responsibly is
                    set out in full on our{" "}
                    <Link to="/sustainability">ESG</Link> page — covering legal compliance
                    with the Mines and Minerals Act, environmental compliance, and health &amp; safety
                    standards across all our operations.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--green">
        <div className="container">
          <Reveal>
            <h2>Speak to our investor relations team</h2>
            <p className="lede">
              For enquiries about the investment opportunity, capital participation or the
              Victoria Falls Stock Exchange listing plans, get in touch and select "Investment" as
              your area of interest.
            </p>
            <Link to="/contact?interest=investment" className="btn btn--primary">
              Make an Investor Enquiry
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
