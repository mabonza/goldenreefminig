import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import Reveal from "../components/ui/Reveal";
import PlaceholderImage from "../components/ui/PlaceholderImage";
import YouTubeBackground from "../components/ui/YouTubeBackground";
import TbaPanel from "../components/ui/TbaPanel";
import { ourBusinessParagraphs, vision } from "../data/whoWeAre";
import { mines } from "../data/operations";
import { theOpportunityParagraphs, ourWorkforce } from "../data/investors";

export default function Home() {
  return (
    <>
      <SEO
        title="Home"
        description="Golden Reef Mining is a Zimbabwe-domiciled gold and chrome exploration and mining company, established 2007, building a pan-African mining business with Zimbabwean roots."
      />

      {/* 1. HERO */}
      <section className="hero">
        <div className="hero__media">
          <YouTubeBackground videoId="CjS0ecTori4" title="Golden Reef Mining" />
        </div>
        <div className="hero__scrim" />
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow">Golden Reef Mining</p>
          <h1 className="hero__title">Responsible growth, Zimbabwean roots.</h1>
          <p className="hero__lede">{vision}</p>
          <div className="hero__actions">
            <Link to="/operations" className="btn btn--primary">
              Explore Our Operations
            </Link>
            <Link to="/investors" className="btn btn--outline">
              Investor Information
            </Link>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="section">
        <div className="container grid grid--2">
          <Reveal>
            <p className="eyebrow">Who We Are</p>
            <h2>Established in 2007. Built on Zimbabwean roots.</h2>
            {ourBusinessParagraphs.map((paragraph) => (
              <p className="lede" key={paragraph.slice(0, 20)}>
                {paragraph}
              </p>
            ))}
            <Link to="/who-we-are" className="card__link">
              Learn more about Golden Reef Mining →
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <blockquote className="pull-quote">
              <p>&ldquo;{vision}&rdquo;</p>
              <cite>Our Vision</cite>
            </blockquote>
            <div className="pull-quote__image">
              <PlaceholderImage
                replaceWith="home-vision.webp"
                alt="Aerial view of a Golden Reef Mining open-pit operation at sunset, with an acacia tree in the foreground"
                ratio="4 / 3"
                tile
                isFinal
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. KEY FACTS */}
      <section className="section--tight">
        <div className="container">
          <Reveal>
            <div className="key-facts">
              <div className="key-fact">
                <span className="key-fact__number">01</span>
                <span className="key-fact__label">Established 2007</span>
              </div>
              <div className="key-fact">
                <span className="key-fact__number">02</span>
                <span className="key-fact__label">3 Provinces of Operation</span>
              </div>
              <div className="key-fact">
                <span className="key-fact__number">03</span>
                <span className="key-fact__label">Gold &amp; Chrome Focus</span>
              </div>
              <div className="key-fact">
                <span className="key-fact__number">04</span>
                <span className="key-fact__label">250+ Employees Group-Wide</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. OPERATIONS PORTFOLIO */}
      <section className="section section--dark">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Operations Portfolio</p>
            <h2>Four assets across three provinces</h2>
          </Reveal>
          <div className="asset-list" style={{ marginTop: "var(--space-lg)" }}>
            {mines.map((mine, index) => (
              <Reveal key={mine.name} delay={index * 60}>
                <Link to="/operations" className="asset-row">
                  <div className="asset-row__thumb">
                    <PlaceholderImage
                      replaceWith={mine.image}
                      alt={`${mine.name} site photograph`}
                      ratio="1 / 1"
                      isFinal={mine.imageIsFinal}
                      focalPoint={mine.focalPoint}
                    />
                  </div>
                  <div>
                    <h3 className="asset-row__name">{mine.name}</h3>
                    <p className="asset-row__meta">
                      {mine.commodity} &middot; {mine.status} &middot; {mine.location}
                    </p>
                  </div>
                  <span className="asset-row__arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: "var(--space-lg)" }}>
            <Link to="/operations" className="btn btn--outline">
              View All Operations
            </Link>
          </div>
        </div>
      </section>

      {/* 5. RESPONSIBLE MINING */}
      <section className="section section--green">
        <div className="container grid grid--2">
          <Reveal>
            <p className="eyebrow">Responsible Mining</p>
            <h2>Environmental stewardship &amp; health and safety</h2>
            <p className="lede">
              We take seriously environmental issues that impact people in the communities in
              which we operate, and we religiously comply with national occupational health and
              safety standards in mining and all applicable laws.
            </p>
            <Link to="/sustainability" className="btn btn--outline">
              Our ESG Approach
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Community &amp; Local Development</p>
            <h2>Building better communities</h2>
            <p className="lede">
              We hold quarterly stakeholder meetings with the communities in which we operate,
              and prioritise local suppliers to feed into our business wherever they can meet our
              quality standards.
            </p>
            <Link to="/community" className="btn btn--outline">
              Our Community Programmes
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. INVESTMENT CASE */}
      <section className="section section--black">
        <div className="container grid grid--2">
          <Reveal>
            <p className="eyebrow">Investment Case</p>
            <h2>A diversified precious and best metals portfolio, ready to scale</h2>
            <p className="lede">{theOpportunityParagraphs.join(" ").slice(0, 340)}…</p>
            <p className="form-note">
              Figures reflect company-stated ambitions from Golden Reef Mining's own materials, not
              verified current results — see the Investors page for full context.
            </p>
            <Link to="/investors" className="btn btn--primary">
              The Investor Opportunity
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="stat-row">
              <div className="stat">
                <div className="stat__value">$50m</div>
                <div className="stat__label">US$m Investment Opportunity</div>
              </div>
              <div className="stat">
                <div className="stat__value">150</div>
                <div className="stat__label">kg Gold/Month Target Output</div>
              </div>
            </div>
            <p className="lede" style={{ marginTop: "var(--space-lg)" }}>
              {ourWorkforce}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 7. PEOPLE AND PARTNERSHIPS */}
      <section className="section section--pb-tight">
        <div className="container grid grid--2">
          <Reveal>
            <p className="eyebrow">Careers</p>
            <h2>Build your career with us</h2>
            <p className="lede">
              As a rapidly developing mining company, we offer endless opportunities — from our
              traineeship programme to various roles within the mining value chain.
            </p>
            <Link to="/careers" className="btn btn--primary">
              Explore Careers
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Suppliers</p>
            <h2>Partner with Golden Reef Mining</h2>
            <p className="lede">
              We prioritise local, high-quality, transparent suppliers who share our values and
              understand our business.
            </p>
            <Link to="/suppliers" className="btn btn--primary">
              Supplier Information
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 8. MEDIA / LATEST UPDATES */}
      <section className="section--tight">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Media &amp; Insights</p>
            <h2 style={{ marginBottom: "var(--space-md)" }}>Latest updates</h2>
            <TbaPanel title="Coming Soon">
              Company news, events and reports are being prepared and will be published on our
              Media &amp; Insights page.
            </TbaPanel>
            <div style={{ marginTop: "var(--space-md)" }}>
              <Link to="/media" className="card__link">
                Visit Media &amp; Insights →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. FINAL CALL TO ACTION */}
      <section className="section section--dark">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Get In Touch</p>
            <h2>Choose your enquiry</h2>
          </Reveal>
          <div className="enquiry-grid" style={{ marginTop: "var(--space-lg)" }}>
            <Link to="/contact?interest=investment" className="enquiry-card">
              <p className="enquiry-card__title">Investment</p>
              <p className="enquiry-card__desc">Speak to our investor relations team</p>
            </Link>
            <Link to="/contact?interest=careers" className="enquiry-card">
              <p className="enquiry-card__title">Careers</p>
              <p className="enquiry-card__desc">Explore roles, learnership programmes and graduate initiatives</p>
            </Link>
            <Link to="/contact?interest=suppliers" className="enquiry-card">
              <p className="enquiry-card__title">Suppliers</p>
              <p className="enquiry-card__desc">Register your interest as a supplier</p>
            </Link>
            <Link to="/contact?interest=media" className="enquiry-card">
              <p className="enquiry-card__title">Media</p>
              <p className="enquiry-card__desc">Press and media enquiries</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
