import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import TbaPanel from "../components/ui/TbaPanel";
import SectionNav from "../components/ui/SectionNav";
import {
  careerSections,
  graduateIntro,
  graduateDisciplines,
  jobScamsIntro,
  jobScamSigns,
  diversityStatement,
  whyChooseUs,
  recruitmentProcess,
} from "../data/careers";

const SECTION_NAV_ITEMS = [
  { id: "our-culture", label: "Our Culture" },
  { id: "career-opportunities", label: "Opportunities" },
  { id: "training-and-development", label: "Training" },
  { id: "meet-our-people", label: "Meet Our People" },
  { id: "graduate-programme", label: "Graduate Programme" },
  { id: "job-scams", label: "Avoid Job Scams" },
  { id: "diversity-inclusivity", label: "Diversity" },
  { id: "recruitment-process", label: "Recruitment Process" },
];

export default function Careers() {
  return (
    <>
      <SEO
        title="Careers"
        description="Careers at Golden Reef Mining: our culture, graduate programme, training and development, diversity and inclusivity, and how to avoid job scams."
      />

      <PageHero
        eyebrow="Careers"
        title="Build your career with Golden Reef Mining"
        lede="Our people are our greatest source of value — join a talented, diverse and rapidly developing mining team."
        imageReplaceWith="gallery/IMG_0621.webp"
        imageAlt="Golden Reef Mining site team members working on scaffolding around leach tanks during construction"
        imageIsFinal
        imageFocalPoint="center 15%"
      />

      <div className="container">
        <SectionNav items={SECTION_NAV_ITEMS} />
      </div>

      <section className="section--tight section--pb-tight">
        <div className="container">
          <Reveal>
            <blockquote className="pull-quote">
              <p>&ldquo;We value our people because they are our greatest source of value.&rdquo;</p>
              <cite>Our Culture</cite>
            </blockquote>
          </Reveal>
        </div>
      </section>

      <section className="section section--pt-tight">
        <div className="container">
          {careerSections.map((section, index) => (
            <Reveal
              key={section.heading}
              delay={(index % 3) * 80}
              className="content-block"
              id={section.heading.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "")}
            >
              <h2>{section.heading}</h2>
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

      <section className="section section--dark" id="meet-our-people">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Meet Our People</p>
            <TbaPanel title="Coming Soon">
              Profiles of our team members will be published in this section.
            </TbaPanel>
          </Reveal>
        </div>
      </section>

      <section className="section" id="graduate-programme">
        <div className="container grid grid--2">
          <Reveal className="content-block">
            <p className="eyebrow">Graduate Programme</p>
            <p className="lede">{graduateIntro}</p>
            <ul>
              {graduateDisciplines.map((discipline) => (
                <li key={discipline}>{discipline}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="content-block" id="diversity-inclusivity">
            <p className="eyebrow">Diversity &amp; Inclusivity</p>
            <p className="lede">{diversityStatement}</p>
            <p className="eyebrow" style={{ marginTop: "var(--space-md)" }}>
              Why Choose Us
            </p>
            <p className="lede">{whyChooseUs}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark" id="job-scams">
        <div className="container">
          <Reveal className="content-block">
            <p className="eyebrow">How to Avoid Job Scams</p>
            <p className="lede">{jobScamsIntro}</p>
            <p style={{ fontWeight: 700, marginTop: "var(--space-sm)" }}>
              How do you spot a job scam, whether by email, text, telephone or in person?
            </p>
            <ul>
              {jobScamSigns.map((sign) => (
                <li key={sign}>{sign}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section" id="recruitment-process">
        <div className="container grid grid--2">
          <Reveal className="content-block">
            <p className="eyebrow">Recruitment Process</p>
            <p className="lede">{recruitmentProcess}</p>
          </Reveal>
          <Reveal delay={100}>
            <h2>Ready to apply?</h2>
            <p className="lede">
              We advertise open roles on this website and via media registered with statutory
              bodies. For general career enquiries, use our contact form.
            </p>
            <Link to="/contact?interest=careers" className="btn btn--primary">
              Make a Careers Enquiry
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
