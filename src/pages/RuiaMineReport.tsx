import { Link } from "react-router-dom";
import SEO from "../components/ui/SEO";
import Reveal from "../components/ui/Reveal";
import ReportStat from "../components/ui/ReportStat";
import DataTable from "../components/ui/DataTable";
import PlaceholderImage from "../components/ui/PlaceholderImage";
import BarChart from "../components/charts/BarChart";
import LineChart from "../components/charts/LineChart";
import {
  reportMeta,
  execSummary,
  safety,
  monthlyProduction,
  turnaround,
  financial,
  geology,
  operationalPerformance,
  siteOperations,
  equipmentReliability,
  processing,
  workforce,
  challenges,
  outlook,
  pathTo10kg,
  tertiaryCrusher,
} from "../data/ruiaReport";

const OEE_COLORS = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100"];

export default function RuiaMineReport() {
  return (
    <>
      <SEO
        title="Ruia Mine — H1 2026 Performance Report"
        description="Ruia Gold Prospect half-year performance report, January–June 2026: production, safety, financials, geology, equipment reliability and H2 outlook."
      />

      <section className="page-hero">
        <div className="page-hero__media">
          <PlaceholderImage
            replaceWith="gallery/ruia-gold-prospect-excavator.jpg"
            alt="Excavator loading a haul truck at Ruia Gold Prospect"
            ratio="16 / 9"
            isFinal
            focalPoint="32% center"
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
          <p className="page-hero__lede">
            {reportMeta.period} · Prepared by {reportMeta.preparedBy} · {reportMeta.date}
          </p>
        </div>
      </section>

      {/* EXECUTIVE SUMMARY */}
      <section className="section" id="executive-summary">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Executive Summary</p>
            <p className="lede">{execSummary.standfirst}</p>
          </Reveal>
          <Reveal delay={80}>
            <div className="grid grid--4" style={{ marginTop: "var(--space-lg)" }}>
              {execSummary.kpis.map((kpi) => (
                <ReportStat key={kpi.label} {...kpi} />
              ))}
            </div>
          </Reveal>
          <Reveal delay={140} className="content-block" style={{ marginTop: "var(--space-xl)" }}>
            <h3>H1 Narrative</h3>
            <ul>
              {execSummary.narrative.map((point) => (
                <li key={point.slice(0, 24)}>{point}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* SAFETY */}
      <section className="section section--dark" id="safety">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Safety Performance</p>
            <p className="lede">{safety.standfirst}</p>
          </Reveal>
          <div className="grid grid--2" style={{ marginTop: "var(--space-lg)", alignItems: "start" }}>
            <Reveal delay={80}>
              <DataTable columns={safety.table.columns} rows={safety.table.rows} />
              <p className="form-note" style={{ marginTop: "var(--space-md)" }}>
                <strong>Weekly incident log — April to June 2026</strong>
              </p>
              <DataTable
                columns={["Date", "Event", "Outcome"]}
                rows={safety.weeklyLog.map((w) => [w.date, w.event, w.outcome])}
              />
              <p className="form-note">{safety.note}</p>
            </Reveal>
            <Reveal delay={140}>
              <div style={{ display: "grid", gap: "var(--space-md)" }}>
                {safety.tiles.map((tile) => (
                  <ReportStat key={tile.label} {...tile} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MONTHLY PRODUCTION */}
      <section className="section" id="production">
        <div className="container grid grid--2" style={{ alignItems: "start" }}>
          <Reveal>
            <p className="eyebrow">Monthly Production</p>
            <h2>Fine gold output, January – June 2026</h2>
            <BarChart
              categories={monthlyProduction.categories}
              series={[{ name: "Fine Gold (kg)", color: "var(--brand-gold)", values: monthlyProduction.fineGoldKg }]}
              valueSuffix="kg"
            />
          </Reveal>
          <Reveal delay={100} className="content-block">
            <ul>
              {monthlyProduction.bullets.map((point) => (
                <li key={point.slice(0, 24)}>{point}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* QUARTER ON QUARTER TURNAROUND */}
      <section className="section section--dark" id="turnaround">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Quarter-on-Quarter Turnaround</p>
            <h2>Q2 2026 vs Q1 2026 — key performance indicators</h2>
          </Reveal>
          <div className="grid grid--2" style={{ marginTop: "var(--space-lg)", alignItems: "start" }}>
            <Reveal delay={80}>
              <DataTable columns={turnaround.table.columns} rows={turnaround.table.rows} />
            </Reveal>
            <Reveal delay={140}>
              <div style={{ display: "grid", gap: "var(--space-md)" }}>
                {turnaround.tiles.map((tile) => (
                  <ReportStat key={tile.label} {...tile} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FINANCIAL PERFORMANCE */}
      <section className="section" id="financial">
        <div className="container grid grid--2" style={{ alignItems: "start" }}>
          <Reveal>
            <p className="eyebrow">Financial Performance &amp; Cost Discipline</p>
            <h2>{financial.standfirst}</h2>
            <ul>
              {financial.bullets.map((point) => (
                <li key={point.slice(0, 24)}>{point}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <p style={{ fontWeight: 700, marginBottom: "var(--space-2xs)" }}>Cost-to-revenue change, Q1→Q2</p>
            <DataTable
              columns={["Cost line", "Change"]}
              rows={financial.costTable.map((c) => [c.item, c.change])}
            />
            <p className="form-note">{financial.note}</p>
          </Reveal>
        </div>
      </section>

      {/* GEOLOGY */}
      <section className="section section--dark" id="geology">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Geology, Exploration &amp; Resource Update</p>
            <p className="lede">{geology.standfirst}</p>
          </Reveal>
          <div className="grid grid--2" style={{ marginTop: "var(--space-lg)", alignItems: "start" }}>
            <Reveal delay={80}>
              <p style={{ fontWeight: 700, marginBottom: "var(--space-2xs)" }}>Q2 Grade Reconciliation</p>
              <DataTable columns={geology.gradeReconciliation.columns} rows={geology.gradeReconciliation.rows} />
              <p style={{ fontWeight: 700, margin: "var(--space-md) 0 var(--space-2xs)" }}>Resource Reconciliation</p>
              <DataTable columns={geology.resourceReconciliation.columns} rows={geology.resourceReconciliation.rows} />
              <p className="form-note">{geology.scenarios}</p>
            </Reveal>
            <Reveal delay={140} className="content-block">
              <h3>June Exploration Findings</h3>
              <ul>
                {geology.juneFindings.map((point) => (
                  <li key={point.slice(0, 24)}>{point}</li>
                ))}
              </ul>
              <h3 style={{ marginTop: "var(--space-md)" }}>April–May Grade Control</h3>
              <ul>
                {geology.aprMayControl.map((point) => (
                  <li key={point.slice(0, 24)}>{point}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OPERATIONAL PERFORMANCE */}
      <section className="section" id="operational-performance">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Operational Performance</p>
            <p className="lede">{operationalPerformance.standfirst}</p>
          </Reveal>
          <div className="grid grid--2" style={{ marginTop: "var(--space-lg)", alignItems: "start" }}>
            <Reveal delay={80}>
              <DataTable columns={operationalPerformance.table.columns} rows={operationalPerformance.table.rows} />
              <p className="form-note">{operationalPerformance.q1Context}</p>
            </Reveal>
            <Reveal delay={140} className="content-block">
              <ul>
                {operationalPerformance.bullets.map((point) => (
                  <li key={point.slice(0, 24)}>{point}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SITE OPERATIONS */}
      <section className="section section--dark" id="site-operations">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Site Operations</p>
            <h2>Mining, hauling, and crushing on site — H1 2026</h2>
          </Reveal>
          <div className="grid grid--2" style={{ marginTop: "var(--space-lg)" }}>
            {siteOperations.map((photo, i) => (
              <Reveal key={photo.caption} delay={i * 60}>
                <PlaceholderImage
                  replaceWith={photo.replaceWith}
                  alt={photo.caption}
                  ratio="16 / 10"
                  isFinal={photo.isFinal}
                  focalPoint={photo.focalPoint}
                />
                <p className="form-note" style={{ marginTop: "var(--space-2xs)" }}>
                  {photo.caption}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPMENT RELIABILITY */}
      <section className="section" id="equipment-reliability">
        <div className="container grid grid--2" style={{ alignItems: "start" }}>
          <Reveal>
            <p className="eyebrow">Equipment Reliability</p>
            <h2>{equipmentReliability.standfirst}</h2>
            <BarChart
              categories={equipmentReliability.categories}
              series={equipmentReliability.series.map((s, i) => ({ ...s, color: OEE_COLORS[i] }))}
              valueSuffix="%"
              referenceLine={{ value: equipmentReliability.target, label: "72% target" }}
            />
          </Reveal>
          <Reveal delay={100} className="content-block">
            <ul>
              {equipmentReliability.bullets.map((point) => (
                <li key={point.slice(0, 24)}>{point}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* PROCESSING & ADSORPTION */}
      <section className="section section--dark" id="processing">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Processing &amp; Adsorption Performance</p>
            <p className="lede">{processing.standfirst}</p>
          </Reveal>
          <div className="grid grid--2" style={{ marginTop: "var(--space-lg)", alignItems: "start" }}>
            <Reveal delay={80}>
              <p style={{ fontWeight: 700, marginBottom: "var(--space-2xs)" }}>Plant adsorption (t)</p>
              <BarChart
                categories={processing.categories}
                series={[{ name: "Adsorption (t)", color: "var(--brand-gold)", values: processing.adsorptionT }]}
              />
            </Reveal>
            <Reveal delay={120}>
              <p style={{ fontWeight: 700, marginBottom: "var(--space-2xs)" }}>Average head grade (g/t)</p>
              <LineChart
                categories={processing.categories}
                series={[{ name: "Average Head Grade (g/t)", color: "var(--brand-green-dark)", values: processing.headGrade }]}
              />
            </Reveal>
          </div>
          <Reveal delay={160} className="content-block" style={{ marginTop: "var(--space-lg)" }}>
            <ul>
              {processing.bullets.map((point) => (
                <li key={point.slice(0, 24)}>{point}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* WORKFORCE */}
      <section className="section" id="workforce">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Workforce, HR &amp; Cost Discipline</p>
            <p className="lede">{workforce.standfirst}</p>
          </Reveal>
          <Reveal delay={80}>
            <div className="grid grid--4" style={{ marginTop: "var(--space-lg)" }}>
              {workforce.tiles.map((tile) => (
                <ReportStat key={tile.label} {...tile} />
              ))}
            </div>
          </Reveal>
          <div className="grid grid--2" style={{ marginTop: "var(--space-xl)", alignItems: "start" }}>
            <Reveal delay={120}>
              <p style={{ fontWeight: 700, marginBottom: "var(--space-2xs)" }}>Staff cost as % of revenue (10% benchmark)</p>
              <BarChart
                categories={workforce.staffCostChart.categories}
                series={[{ name: "Staff cost / revenue", color: "var(--brand-earth)", values: workforce.staffCostChart.values }]}
                valueSuffix="%"
                referenceLine={{ value: workforce.staffCostChart.benchmark, label: "10% benchmark" }}
              />
            </Reveal>
            <Reveal delay={160} className="content-block">
              <h3>Recruitment — April to June 2026</h3>
              <ul>
                {workforce.recruitment.map((point) => (
                  <li key={point.slice(0, 24)}>{point}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* KEY CHALLENGES */}
      <section className="section section--dark" id="key-challenges">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Key Challenges</p>
            <h2>Consolidated across mining, HR, and financial reporting</h2>
          </Reveal>
          <div className="grid grid--3" style={{ marginTop: "var(--space-lg)" }}>
            {challenges.map((c, i) => (
              <Reveal key={c.title} delay={i * 60}>
                <div className="report-card">
                  <h4>{c.title}</h4>
                  <p>{c.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OUTLOOK & PRIORITIES */}
      <section className="section" id="outlook">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Outlook &amp; Priorities — H2 2026</p>
            <p className="lede">{outlook.standfirst}</p>
          </Reveal>
          <Reveal delay={80}>
            <ul className="numbered-list">
              {outlook.priorities.map((point) => (
                <li key={point.slice(0, 24)}>{point}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={140} style={{ marginTop: "var(--space-xl)" }}>
            <p style={{ fontWeight: 700, marginBottom: "var(--space-2xs)" }}>Q3 2026 Mine Plan Snapshot</p>
            <DataTable
              columns={outlook.q3Table.columns}
              rows={outlook.q3Table.rows}
              totalRow={outlook.q3Table.total}
            />
            {outlook.notes.map((note) => (
              <p className="form-note" key={note.slice(0, 24)}>
                {note}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* PATH TO 10KG */}
      <section className="section section--dark" id="path-to-10kg">
        <div className="container grid grid--2" style={{ alignItems: "start" }}>
          <Reveal>
            <p className="eyebrow">Path to 10 kg/Month by December 2026</p>
            <h2>{pathTo10kg.standfirst}</h2>
            <LineChart
              categories={pathTo10kg.categories}
              series={[{ name: "Bullion (kg)", color: "var(--brand-gold)", values: pathTo10kg.values }]}
              valueSuffix="kg"
            />
            <p className="form-note">{pathTo10kg.note}</p>
            <div className="grid grid--2" style={{ marginTop: "var(--space-md)" }}>
              {pathTo10kg.tiles.map((tile) => (
                <ReportStat key={tile.label} {...tile} />
              ))}
            </div>
          </Reveal>
          <Reveal delay={100} className="content-block">
            <h3>Five Levers, in Priority Order</h3>
            <ul className="numbered-list">
              {pathTo10kg.levers.map((lever) => (
                <li key={lever.title}>
                  <div>
                    <strong>{lever.title}</strong>
                    <p style={{ margin: "var(--space-3xs) 0 0" }}>{lever.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* TERTIARY CRUSHING */}
      <section className="section" id="tertiary-crushing">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Proposed Tertiary Crushing — 4.25 ft Cone Crusher</p>
            <h2>{tertiaryCrusher.standfirst}</h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="grid grid--3" style={{ marginTop: "var(--space-lg)" }}>
              {tertiaryCrusher.tiles.map((tile) => (
                <ReportStat key={tile.label} {...tile} />
              ))}
            </div>
          </Reveal>
          <div className="grid grid--2" style={{ marginTop: "var(--space-xl)", alignItems: "start" }}>
            <Reveal delay={120}>
              <p style={{ fontWeight: 700, marginBottom: "var(--space-2xs)" }}>The Capacity Gap</p>
              <BarChart
                categories={tertiaryCrusher.capacityChart.categories}
                series={[{ name: "Throughput (tph)", color: "var(--brand-earth)", values: tertiaryCrusher.capacityChart.values }]}
                valueSuffix=" tph"
              />
              <p className="form-note">{tertiaryCrusher.capacityNote}</p>
            </Reveal>
            <Reveal delay={160}>
              <p style={{ fontWeight: 700, marginBottom: "var(--space-2xs)" }}>Jaw vs Cone — Key Advantages</p>
              <DataTable columns={tertiaryCrusher.comparisonTable.columns} rows={tertiaryCrusher.comparisonTable.rows} />
              <p className="form-note">{tertiaryCrusher.note}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="section section--green">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Questions &amp; Discussion</p>
            <h2>{reportMeta.preparedBy}</h2>
            <p className="lede">Golden Reef Mining (Pvt) Ltd · {reportMeta.confidential}</p>
            <Link to="/operations/#portfolio" className="btn btn--outline btn--back">
              ← Back to Operations
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
