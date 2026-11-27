import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import Reveal from "../components/ui/Reveal";
import ReportStat from "../components/ui/ReportStat";
import DataTable from "../components/ui/DataTable";
import PlaceholderImage from "../components/ui/PlaceholderImage";
import BarChart from "../components/charts/BarChart";
import {
  reportMeta,
  overview,
  geologyImage,
  historicExploration,
  bestIntersections,
  trenchImage,
  reconnaissance,
  v2o5Comparison,
  conclusion,
} from "../data/nyangitiReport";

export default function NyangitiVanadiumReport() {
  return (
    <>
      <SEO
        title="Nyangiti Vanadium — Polymetallic Project Profile"
        description="Nyangiti Vanadium Titano-magnetite polymetallic project in Mashonaland Central, Zimbabwe: geology, historic Anglo American exploration results and the 2018 reconnaissance survey."
      />

      <section className="page-hero" style={{ minHeight: "42svh" }}>
        <div className="page-hero__media">
          <PlaceholderImage
            replaceWith={geologyImage.replaceWith}
            alt={geologyImage.alt}
            ratio="21 / 9"
            isFinal
          />
        </div>
        <div className="page-hero__scrim" />
        <div className="page-hero__content">
          <div>
            <Link to="/operations/#portfolio" className="report-backlink">
              ← Back to Operations
            </Link>
          </div>
          <p className="eyebrow" style={{ color: "var(--brand-gold)", marginTop: "var(--space-sm)" }}>
            {reportMeta.eyebrow}
          </p>
          <h1 className="page-hero__title">{reportMeta.title}</h1>
          <p className="page-hero__lede">{reportMeta.subtitle}</p>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="section" id="overview">
        <div className="container">
          <Reveal className="content-block">
            <p className="eyebrow">Overview</p>
            <p className="lede">{overview}</p>
          </Reveal>
          <Reveal delay={80}>
            <PlaceholderImage
              replaceWith={geologyImage.replaceWith}
              alt={geologyImage.alt}
              ratio="843 / 547"
              isFinal
            />
            <p className="form-note" style={{ marginTop: "var(--space-2xs)" }}>
              {geologyImage.caption}
            </p>
          </Reveal>
        </div>
      </section>

      {/* HISTORIC EXPLORATION */}
      <section className="section section--dark" id="historic-exploration">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Historic Exploration</p>
            <h2>Anglo American Corporation, late 1960s – early 1970s</h2>
          </Reveal>
          <Reveal delay={80} className="content-block" style={{ marginTop: "var(--space-md)" }}>
            {historicExploration.map((paragraph) => (
              <p className="lede" key={paragraph.slice(0, 24)}>
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* BEST INTERSECTIONS */}
      <section className="section" id="best-intersections">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Best Historic Intersections</p>
            <p className="lede">{bestIntersections.standfirst}</p>
          </Reveal>
          <Reveal delay={80}>
            <DataTable
              columns={["Location", "Interval", "Grade"]}
              rows={bestIntersections.rows.map((r) => [r.label, r.value, r.grade])}
            />
          </Reveal>
          <Reveal delay={140} style={{ marginTop: "var(--space-lg)" }}>
            <PlaceholderImage replaceWith={trenchImage.replaceWith} alt={trenchImage.alt} ratio="881 / 483" isFinal />
            <p className="form-note" style={{ marginTop: "var(--space-2xs)" }}>
              {trenchImage.caption}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2018 RECONNAISSANCE */}
      <section className="section section--dark" id="reconnaissance">
        <div className="container">
          <Reveal>
            <p className="eyebrow">2018 Reconnaissance Survey</p>
            <p className="lede">{reconnaissance.standfirst}</p>
          </Reveal>
          <Reveal delay={80}>
            <div className="grid grid--3" style={{ marginTop: "var(--space-lg)" }}>
              {reconnaissance.tiles.map((tile) => (
                <ReportStat key={tile.label} label={tile.label} value={tile.value} accent={tile.accent} />
              ))}
            </div>
          </Reveal>
          <Reveal delay={140} style={{ marginTop: "var(--space-xl)" }}>
            <p style={{ fontWeight: 700, marginBottom: "var(--space-2xs)" }}>V₂O₅ grade — historic vs 2018 reconnaissance</p>
            <BarChart
              categories={v2o5Comparison.categories}
              series={[{ name: "V₂O₅ (%)", color: "var(--brand-gold)", values: v2o5Comparison.values }]}
              valueSuffix="%"
            />
          </Reveal>
        </div>
      </section>

      {/* CONCLUSION */}
      <section className="section section--green">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Conclusion</p>
            <p className="lede">{conclusion}</p>
            <Link to="/operations/#portfolio" className="btn btn--outline btn--back">
              ← Back to Operations
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
