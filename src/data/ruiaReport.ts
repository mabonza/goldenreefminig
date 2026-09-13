export const reportMeta = {
  eyebrow: "Ruia Gold Prospect · Mine Report",
  title: "H1 2026 Performance Report",
  period: "January – June 2026",
  preparedBy: "Admire Mapurisa, Mine Manager",
  date: "July 2026",
  confidential: "Ruia Mine | H1 2026 Performance Report | Confidential",
};

export interface Kpi {
  label: string;
  value: string;
  note?: string;
  accent?: string;
}

export const execSummary = {
  standfirst: "A quarter of significant operational and financial recovery, though H1 remains behind budget",
  kpis: [
    { label: "YTD Gold Production", value: "19.47 kg", note: "vs 37 kg budget (53%)", accent: "var(--brand-gold)" },
    { label: "YTD Revenue", value: "$2.43M", note: "vs $4.24M budget (57%)", accent: "var(--brand-green-dark)" },
    { label: "Q2 Revenue Growth", value: "+126%", note: "vs Q1 ($747k → $1.69M)", accent: "var(--brand-green-dark)" },
    { label: "Q2 Cost per Ounce", value: "$1,767", note: "down 47% from $3,320 in Q1", accent: "var(--brand-green-dark)" },
  ] satisfies Kpi[],
  narrative: [
    "Quarter 1 was significantly challenged — ZESA power outages, crusher faults, low head grade, and drill rig downtime drove production well below target (29% of the gold target achieved).",
    "Quarter 2 marked a substantial turnaround: bullion production rose 144% (5.65kg → 13.81kg), revenue rose 126%, and cash profit rose 345% ($222,406 → $990,709), driven by the new leach pad and stronger mining rates.",
    "June was the strongest month of H1 — 6.21kg bullion produced, exceeding the monthly gold target (119%). Processing throughput also nearly tripled over the half, with grade improving to a steady ~0.385 g/t plateau.",
    "The drill rig remains the single largest constraint on the operation, and H1 performance remains below approved budget — sustaining Q2's momentum through H2 is critical to closing the gap.",
  ],
};

export const safety = {
  standfirst: "One lost-time injury in H1 — a fractured arm from the April motorcycle collision",
  table: {
    columns: ["Indicator", "April", "May", "June", "Q2 Total"],
    rows: [
      ["Lost Time Injuries (LTI)", "1", "0", "0", "1"],
      ["Medical Treatment Cases (MTC)", "0", "0", "0", "1"],
      ["Property Damage Incidents", "0", "1", "0", "1"],
      ["Environmental / Security / HPI", "0", "0", "0", "0"],
    ],
  },
  weeklyLog: [
    { date: "11 Apr", event: "Loader collided with a motorcyclist at the crushing plant — fractured arm", outcome: "LTI — arm in plaster cast" },
    { date: "18 Apr", event: "Surveyor attachee slipped on the pad — ankle strain", outcome: "First aid, 1 day off" },
    { date: "25 Apr", event: "Lab assayer slipped on steps — ankle sprain", outcome: "Hospital assessment, off duty" },
    { date: "30 May", event: "Loader reversed into a stationary tipper (no injury)", outcome: "Equipment damage only" },
  ],
  note: "The 11 April collision was reclassified as a Lost Time Injury — the fractured arm required a plaster cast and time off duty. The remaining three incidents were first-aid cases that did not result in lost time.",
  tiles: [
    { label: "H1 LTI Count", value: "1", note: "Fractured arm, 11 April motorcycle collision", accent: "var(--brand-earth)" },
    { label: "April Incidents", value: "3 Recordable", note: "1 LTI (fracture) + 2 first-aid cases (slips/strains)", accent: "var(--brand-gold)" },
    { label: "May Incident", value: "1 Property Damage", note: "SANY loader / Truck 03 at crushing plant", accent: "var(--brand-green-dark)" },
  ] satisfies Kpi[],
};

export const monthlyProduction = {
  categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  fineGoldKg: [1.11, 1.95, 2.59, 5.0, 2.61, 6.21],
  bullets: [
    "Bullion rose steadily from 1.11kg (Jan) to 5.0kg (Apr), reflecting improved ore availability.",
    "May dipped to 2.61kg due to crusher maintenance and drill rig downtime, compounded by water challenges and carbon activity issues that reduced irrigation area and solution flow rates; June rebounded to 6.21kg, the strongest month of H1.",
    "Realised gold price weakened from $152.56/g (Feb) to $125.64/g (Jun); volume growth offset the price decline.",
    "Not a single week of the 12-week April–June window met the 14,000t weekly crushing target — recurring drill rig failures were the most repeated cause.",
  ],
};

export const turnaround = {
  table: {
    columns: ["Metric", "Q1 2026", "Q2 2026", "Change"],
    rows: [
      ["Bullion production (kg)", "5.65", "13.81", "+144%"],
      ["Revenue (USD)", "$746,902", "$1,687,330", "+126%"],
      ["Operating costs (USD)", "$524,496", "$696,621", "+33%"],
      ["Cash profit (USD)", "$222,406", "$990,709", "+345%"],
      ["Cost of production ($/oz)", "$3,320", "$1,767", "-47%"],
      ["Ore mined (t)", "77,190", "128,904", "+67%"],
      ["Ore stacked on pad (t)", "71,610", "124,314", "+73%"],
    ],
  },
  tiles: [
    { label: "Operational Driver", value: "New Leach Pad", note: "Commissioned in Q2 — primary driver of the production step-change", accent: "var(--brand-gold)" },
    { label: "Cost Discipline", value: "Labour +11% only", note: "Despite production +144% — strong productivity gain", accent: "var(--brand-green-dark)" },
    { label: "Remaining Gap", value: "53% of budget", note: "YTD gold production vs 37kg full-year budget", accent: "var(--brand-earth)" },
  ] satisfies Kpi[],
};

export const financial = {
  standfirst: "Cost growth was well controlled relative to the scale of the Q2 production increase",
  bullets: [
    "Revenue increased 126% (Q1→Q2) while operating costs grew only 33%, lifting cash profit 345% to $990,709.",
    "Fuel, cyanide & explosives rose in line with higher volumes; labour rose only 11% despite production up 144%.",
    "Crusher repairs rose 221% and plant repairs 143% (conveyor belts $16,967, steel modifications $3,643, jaw liners $5,100) — the one area of cost concern.",
    "Power and administration costs declined, reflecting fewer outages and disciplined overhead management.",
  ],
  costTable: [
    { item: "Labour", change: "-51%", positive: true },
    { item: "Fuel", change: "-18%", positive: true },
    { item: "Explosives", change: "-48%", positive: true },
    { item: "Power", change: "-61%", positive: true },
    { item: "Administration", change: "-61%", positive: true },
    { item: "Mining equipment repair", change: "-53%", positive: true },
    { item: "Crusher repairs", change: "+42%", positive: false },
  ],
  note: "Crusher repairs are the sole area of cost concern — preventive maintenance is a stated H2 priority.",
};

export const geology = {
  standfirst: "Grade performance, exploration findings, and resource depletion — Q2 2026",
  gradeReconciliation: {
    columns: ["Month", "Ore Mined (t)", "Grade (g/t)"],
    rows: [
      ["April", "42,060", "0.52"],
      ["May", "44,850", "0.47"],
      ["June", "39,360", "0.39"],
      ["Q2 Total", "126,270", "0.46"],
    ],
  },
  resourceReconciliation: {
    columns: ["Description", "Tonnage (t)", "Grade (g/t)"],
    rows: [
      ["Q1 Estimate", "1,077,500", "0.53"],
      ["Less: Q2 Mined", "128,903", "0.46"],
      ["Remaining (End Q2)", "948,597", "0.54"],
    ],
  },
  scenarios:
    "Two development scenarios remain under evaluation: heap leach (1.08Mt @ 0.53 g/t, ~17–18 months at base case) vs. CIL/CIP fresh rock (4.5Mt @ 0.71 g/t, ~8–9 year mine life).",
  juneFindings: [
    "A drone aeromagnetic survey (Scout Aerial Africa) identified five shear corridors (SH1–SH5); SH1 coincides with, and extends beyond, the current open pit.",
    "Follow-up drilling confirmed structurally-controlled mineralisation, including a high-grade intersection of 1m @ 6.8 g/t Au (hole DH13).",
    "June grade reconciliation was strong — mined grade (0.39 g/t) matched the plan exactly.",
  ],
  aprMayControl: [
    "Pit 1 Central consistently delivered the highest grade (0.64 g/t in April, 0.57 g/t in May) and dominated contained gold production.",
    "April percussion drilling: Pit 2 floor averaged a promising 0.36 g/t; Pit 1 SW floor was low-grade at 0.22 g/t.",
    "QA/QC flagged 2 blank-contamination failures and 1 precision outlier in April, plus a bottle-roll vs Aqua Regia discrepancy suggesting some refractory gold — lab procedures tightened as a result.",
  ],
};

export const operationalPerformance = {
  standfirst: "Mining volumes vs plan — April, May, June 2026 (60,000t monthly target per stream)",
  table: {
    columns: ["Parameter", "April", "May", "June", "Target"],
    rows: [
      ["Ore mined (t)", "44,089", "42,828", "41,987", "60,000"],
      ["Waste mined (t)", "9,120", "8,394", "660", "20,000"],
      ["Ore blasted (t)", "46,000", "61,115", "16,872", "60,000"],
      ["Crushed ore (t)", "42,705", "41,955", "35,660", "60,000"],
      ["Pad ore moved (t)", "35,784", "44,138", "44,392", "60,000"],
    ],
  },
  q1Context:
    "Ore hauled 77,190t (43%) · Ore crushed 96,350t (54%) · Pad loaded 71,610t (40%) · Drilling 5,506m (34%) — all against 180,000t / 16,200m quarterly targets",
  bullets: [
    "None of the three months met the 60,000t monthly target on any stream.",
    "April & May shortfalls driven by drill rig breakdowns, crusher downtime, and truck/excavator standby.",
    "June's blasted volume (16,872t, -71%) reflects a critically low drill rig availability of just 12% — the single largest constraint on the mine plan.",
    "Pad ore movement improved steadily across the quarter (36k → 44k → 44k tonnes).",
  ],
};

export const siteOperations = [
  { caption: "Crushing & screening plant", replaceWith: "gallery/ruia-crushing-screening-plant.webp", isFinal: true, focalPoint: undefined },
  { caption: "Excavator loading haul truck", replaceWith: "gallery/ruia-gold-prospect-excavator.jpg", isFinal: true, focalPoint: "32% center" },
  { caption: "Haul truck fleet", replaceWith: "gallery/ruia-haul-truck-fleet.webp", isFinal: true, focalPoint: "38% center" },
  { caption: "Wheel loader feeding truck", replaceWith: "gallery/ruia-wheel-loader-feeding-truck.webp", isFinal: true, focalPoint: undefined },
];

export const equipmentReliability = {
  standfirst: "Overall Equipment Effectiveness (OEE) vs 72% target — drill rig is the critical constraint",
  categories: ["Apr", "May", "Jun"],
  series: [
    { name: "Excavator OEE", values: [63, 45, 52] },
    { name: "Truck OEE", values: [63, 63, 48] },
    { name: "Crusher OEE", values: [66, 46, 49] },
    { name: "Rig OEE", values: [47, 52, 30] },
  ],
  target: 72,
  bullets: [
    "Drill rig availability collapsed to 12% in June (vs 85% plan) — 182.5 of 208 scheduled hours lost to fuel pump failure, engine stalling, and low throttle power.",
    "A hired rig (“Dave's Rock”) partially offset the shortfall in June, but total drilled metres remained far below plan.",
    "Crusher losses were driven by housekeeping, welding repairs, and mechanical breakdowns — running on half capacity for the first half of June.",
    "No safety incidents were attributed to equipment failures.",
  ],
};

export const processing = {
  standfirst: "Plant adsorption volume and average head grade, January – June 2026",
  categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  adsorptionT: [10700, 10389, 18000, 21600, 16445, 27469],
  headGrade: [0.078, 0.15, 0.14, 0.24, 0.386, 0.385],
  bullets: [
    "Throughput expansion: plant adsorption nearly tripled over H1, from a low of 10,389t (Feb) to 27,469t (Jun) — consistent with successful plant debottlenecking.",
    "Grade optimisation: average head grade improved from a poor 0.078 g/t in January to a steady plateau of ~0.385 g/t by May–June.",
    "May's temporary throughput dip (16,445t) was driven by water challenges and carbon activity issues that led to tailings losses and reduced irrigation area, lowering solution flow rates — offset by a grade jump to 0.386 g/t, so contained gold held up despite lower tonnage.",
    "Early July data shows the trend continuing: 31,707t adsorbed at 0.391 g/t — both H1 highs, a positive signal into H2.",
  ],
};

export const workforce = {
  standfirst: "Headcount, recruitment, and staff cost trend — April to June 2026",
  tiles: [
    { label: "Closing Headcount", value: "61", note: "56(Mar)→59(Apr)→59(May)→61(Jun)", accent: "var(--brand-gold)" },
    { label: "H1 Hires / Exits", value: "10 / 5", note: "5+3+2 hires; 2+3+0 exits by month", accent: "var(--brand-green-dark)" },
    { label: "Staff Cost / Revenue", value: "5.87%", note: "June — down from 26% Jan; peaked 15.8% May", accent: "var(--brand-earth)" },
    { label: "Gold per Person", value: "108g", note: "57% of 188g target (June)", accent: "var(--brand-gold)" },
  ] satisfies Kpi[],
  staffCostChart: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    values: [26.4, 12.8, 16.8, 6.7, 15.8, 5.9],
    benchmark: 10,
  },
  recruitment: [
    "April: 5 filled (security, labourer, driver, attachee); May: 3 filled, 3 separations; June: 2 filled + Metallurgist engaged.",
    "In progress: SHEQ Officer (interviews at HQ), Lab Assayer (interviews 7 July).",
    "May training: Supervisory Development Programme (13 participants); safety talks for all staff.",
    "Staff accommodation pressure eased in May via cabin installation; management/staff separation remains outstanding.",
    "Statutory payments (NSSA, ZIMDEF, NEC, PAYE) up to date; MIPF pension bill remains high and flagged for a cost-reduction solution.",
  ],
};

export const challenges = [
  {
    title: "Drill Rig Reliability",
    description:
      "Single aging rig with recurring engine, fuel-pump, and hydraulic failures — the most repeated cause of shortfall across all 12 weeks of Q2, worsening to 12% availability in June.",
  },
  {
    title: "Crusher Downtime",
    description: "Housekeeping, welding repairs, and mechanical breakdowns kept crusher OEE well below the 72% target throughout Q2.",
  },
  {
    title: "Accountability & Supervisory Gaps",
    description: "Flagged consistently in HR reporting since April — skills and supervisory gaps limit sustained target attainment.",
  },
  {
    title: "Staff Accommodation",
    description: "Partially eased in May via cabin installation, but management/staff housing separation remains outstanding.",
  },
  {
    title: "Budget Gap",
    description: "Despite the Q2 turnaround, YTD production (53%) and revenue (57%) remain behind the approved full-year budget.",
  },
];

export const outlook = {
  standfirst: "Sustaining the Q2 recovery, executing the Q3 plan, and closing the budget gap",
  priorities: [
    "Repair or replace the primary drill rig to reduce dependence on hired equipment",
    "Strengthen preventive maintenance on the crusher to reduce unplanned downtime",
    "Optimise heap leach irrigation and gold recovery on the new pad",
    "Maintain cost discipline while supporting continued production growth",
    "Close out the SHEQ Officer and Lab Assayer recruitment processes",
    "Execute the Q3 exploration programme: IP survey (22 July) and an 18-hole, 2,700m drilling campaign targeting shear zones SH2, SH3, and SH5",
  ],
  q3Table: {
    columns: ["Month", "Planned (t)", "Grade (g/t)", "Au (g)"],
    rows: [
      ["July", "60,000", "0.42", "25,400"],
      ["August", "60,000", "0.36", "21,350"],
      ["September", "60,000", "0.37", "22,280"],
    ],
    total: ["Q3 Total", "180,000", "0.38", "69,030"],
  },
  notes: [
    "Pit 1 NW enters the plan in August at the highest grade (0.60 g/t).",
    "Resource reconciliation shows 948,597t @ 0.54 g/t remaining after Q2 depletion.",
  ],
};

export const pathTo10kg = {
  standfirst: "Closing the gap from June's 6.21kg through five sequenced levers",
  note: "Illustrative pacing only — Jun and Jul are anchored figures; the trajectory to Dec is not yet a monthly-committed plan.",
  categories: ["Jun (actual)", "Jul (target)", "Dec (target)"],
  values: [6.2, 8.0, 10.0],
  tiles: [
    { label: "June Actual", value: "6.21 kg", note: "Bullion produced, strongest month of H1", accent: "var(--brand-gold)" },
    { label: "Scenario 3 Model", value: "10.0 kg", note: "May's own 3-truck/3-shift scenario — already modeled in-house", accent: "var(--brand-green-dark)" },
  ] satisfies Kpi[],
  levers: [
    { title: "Fix the drill rig", description: "12% availability in June caps everything downstream — overhaul the primary rig or lock in the hired rig on standing contract, not ad hoc." },
    { title: "Move to 3-truck, 3-shift", description: "May's own Scenario 3 modeled 146,095t and 9.0kg gold from this configuration — largely a rostering fix, not capex." },
    { title: "Close the crusher OEE gap", description: "Housekeeping and welding losses, not breakdowns, were June's biggest drag — a scheduling and discipline fix toward the 72% target." },
    { title: "Protect the high-grade blend", description: "Lean into Pit 1 Central and Pit 1 NW (0.51–0.60 g/t) over Pit 2 and Pit 1 SE (0.20–0.30 g/t) — grade has more leverage per tonne than volume alone." },
    { title: "Scale recovery: irrigation & particle size", description: "Finer crushed product increases leach surface area and lifts recovery directly — the core motivation for the tertiary cone crusher. Irrigation must also scale with rising throughput." },
  ],
};

export const tertiaryCrusher = {
  standfirst: "Why we need it: the jaw circuit's capacity at our fine target falls short of what the mine requires",
  tiles: [
    { label: "Target Specification", value: "100% passing 15mm", note: "Fine enough for leach liberation, coarse enough for pad permeability", accent: "var(--brand-gold)" },
    { label: "Capacity Gain", value: "50 → 150 tph", note: "3x the jaw circuit's ~50 tph ceiling when held to the 15mm target", accent: "var(--brand-earth)" },
    { label: "Lead Time", value: "6 weeks", note: "Procurement and installation, per initial estimate", accent: "var(--brand-green-dark)" },
  ] satisfies Kpi[],
  capacityChart: {
    categories: ["Jaw Circuit (current)", "Required Rate (60,000t/mo)", "Cone Circuit (proposed)"],
    values: [50, 96, 150],
  },
  capacityNote: "Illustrative from stated circuit figures — vendor capacity-vs-CSS curve pending to confirm before sign-off.",
  comparisonTable: {
    columns: ["Factor", "Jaw (today)", "Cone (proposed)"],
    rows: [
      ["Crushing action", "Cyclic (jaw)", "Continuous"],
      ["Throughput @ 15mm", "Capped, ~50 tph", "Up to 150 tph"],
      ["Product shape", "Elongated, flaky", "Cubical, uniform"],
      ["Wear behaviour", "Product drifts wider", "Setting holds"],
      ["Standard duty", "Primary/secondary", "Tertiary finishing"],
    ],
  },
  note: "Crusher repairs already grew +221% Q1→Q2 — a sign the circuit is straining outside its efficient range. A cone stage should relieve this pressure.",
};
