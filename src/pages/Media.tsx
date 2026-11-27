import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import TbaPanel from "../components/ui/TbaPanel";
import Gallery from "../components/ui/Gallery";
import AerialShowcase from "../components/ui/AerialShowcase";
import { covidIntro, covidActions, upcomingEvents } from "../data/media";
import { aerialHighlights, galleryImages } from "../data/gallery";

export default function Media() {
  return (
    <>
      <SEO
        title="Media & Insights"
        description="Golden Reef Mining news and media: aerial drone photography and a gallery of our operations, upcoming industry events, our Covid-19 response, and reports."
      />

      <PageHero
        eyebrow="Media & Insights"
        title={"News, events and updates from Golden Reef Mining"}
        lede="Keeping our stakeholders, press and communities informed."
        imageReplaceWith="gallery/backdrop.webp"
        imageAlt="Close view of an excavator bucket and chains at golden hour, with a bulldozer in the background"
        imageIsFinal
      />

      <section className="section section--black aerial-section" id="aerial-highlights">
        <div className="container">
          <Reveal className="aerial-section__intro">
            <div>
              <p className="eyebrow">Aerial Highlights</p>
              <h2>Our operations from above</h2>
            </div>
            <p className="lede">
              Drone photography from September 2026: heap leach pads, lined ponds, the crushing
              plant, workshops and the site camp. Use the arrows or thumbnails to browse, and select
              the main image to view it fullscreen.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <AerialShowcase images={aerialHighlights} label="Aerial highlights photo viewer" />
          </Reveal>
        </div>
      </section>

      <section className="section" id="gallery">
        <div className="container">
          <Reveal className="content-block">
            <p className="eyebrow">Gallery</p>
            <h2>On the ground</h2>
            <p className="lede">
              A closer look at our sites, from heap leach pad and plant construction to our team at
              work in the field. Select any photo to view it larger.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <Gallery images={galleryImages} />
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <Reveal className="content-block">
            <p className="eyebrow">Upcoming Events</p>
            <h2>Where to find us</h2>
            <ul>
              {upcomingEvents.map((event) => (
                <li key={event}>{event}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="content-block">
            <p className="eyebrow">Covid-19 Response</p>
            <h2>Our Actions</h2>
            <p className="lede" style={{ marginBottom: "var(--space-sm)" }}>
              {covidIntro}
            </p>
            <ul>
              {covidActions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container grid grid--2">
          <Reveal>
            <p className="eyebrow">Reports & Presentations</p>
            <TbaPanel title="Coming Soon">
              Company reports and investor presentations will be made available for download in
              this section.
            </TbaPanel>
          </Reveal>
          <Reveal delay={80}>
            <p className="eyebrow">Metals & Mineral Price Index</p>
            <TbaPanel title="Coming Soon">
              A live metals and minerals price index is planned for this section.
            </TbaPanel>
          </Reveal>
        </div>
      </section>

      <section className="section section--green">
        <div className="container">
          <Reveal>
            <h2>Media enquiries</h2>
            <p className="lede">For press and media enquiries, please reach out via our contact form.</p>
            <Link to="/contact/?interest=media" className="btn btn--primary">
              Make a Media Enquiry
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
