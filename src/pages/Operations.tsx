import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import PlaceholderImage from "../components/ui/PlaceholderImage";
import MineMedia from "../components/ui/MineMedia";
import {
  ourPurposeParagraphs,
  whereWeOperate,
  mines,
  leadershipIntro,
  leaders,
  managementTeamIntro,
  managementTeam,
} from "../data/operations";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function Operations() {
  return (
    <>
      <SEO
        title="Operations"
        description="Where Golden Reef Mining operates: Ruia Gold Prospect, Shashi Gold Prospect, Felixburg (Welcome) Mine, Phoebe Gold Prospect and Nyangiti Vanadium, plus our directors and management team."
      />

      <PageHero
        eyebrow="What We Do"
        title="Five assets, one purpose"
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
            <h2>Ruia, Shashi, Felixburg, Phoebe &amp; Nyangiti</h2>
          </Reveal>

          <div className="mine-list">
            {mines.map((mine, index) => (
              <Reveal key={mine.name} delay={(index % 2) * 100}>
                <article className="card mine-card">
                  <div className="card__media">
                    <MineMedia mine={mine} ratio="1 / 1" />
                  </div>
                  <div className="card__body">
                    <p className="card__eyebrow">
                      {mine.commodity}
                      {mine.status ? <> &middot; {mine.status}</> : null}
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
                    <p className="mine-card__location">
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
                    {mine.reportPath && (
                      <Link
                        to={mine.reportPath}
                        className="card__link"
                        aria-label={`View the ${mine.name} project report`}
                      >
                        View project report
                      </Link>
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

          <h3 className="team-heading">Directors</h3>
          <div className="grid grid--2">
            {leaders.map((leader, index) => (
              <Reveal key={leader.name} delay={index * 100}>
                <article className="card leader-card">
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

          <Reveal className="team-intro">
            <h3 className="team-heading">Management team</h3>
            <p>{managementTeamIntro}</p>
          </Reveal>
          <div className="grid grid--3 team-grid">
            {managementTeam.map((member, index) => (
              <Reveal key={member.name} delay={(index % 3) * 80}>
                <article className="card team-card">
                  <div className="team-card__head">
                    <span className="team-card__avatar" aria-hidden="true">
                      {initials(member.name)}
                    </span>
                    <div>
                      <p className="card__eyebrow">{member.base}</p>
                      <h4 className="team-card__name">{member.name}</h4>
                      <p className="team-card__role">{member.role}</p>
                    </div>
                  </div>
                  <p className="team-card__bio">{member.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
