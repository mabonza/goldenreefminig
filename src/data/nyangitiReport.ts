export const reportMeta = {
  eyebrow: "Nyangiti Vanadium · Project Profile",
  title: "Vanadium Titano-magnetite Polymetallic Project",
  subtitle: "Mashonaland Central Province, Zimbabwe",
};

export const overview =
  "Nyangiti Resources P/L, a subsidiary of Golden Reef Mining, wholly owns the polymetallic deposit in Zimbabwe situated in Mashonaland Central Province. The deposit occurs within the central portion of a large basin within a deeply infolded pear-shaped outlier of meta-sediments and meta-gabbros set in a surrounding mass of para-gneisses and schists. Within this basin quartzite, biotite schists, amphibolites and calc-amphibolites are developed.";

export const geologyImage = {
  replaceWith: "gallery/nyangiti-geology-outline.png",
  caption: "Figure 1: Geology Outline",
  alt: "Regional geological map of the Nyangiti polymetallic project area, Mashonaland Central",
};

export const historicExploration = [
  "Geological exploration and metallurgical test work were undertaken during the late '60s into the early '70s by Anglo American Corporation (AAC). Four trenches were dug and sampled and the anomalies were followed up by 4 diamond drill holes (Figure 2).",
  "Samples from the cores were tested in the company's metallurgical laboratory and various extractions by magnetic flotation methods were determined.",
  "The deposit was considered uneconomical by AAC Ltd because there was no nearby infrastructure at the time. Now with better infrastructure and a different perspective on the use of these minerals, it has become an area of focus.",
];

export const bestIntersections = {
  standfirst: "Below are the best intersections obtained in the early years.",
  rows: [
    { label: "Surface — South Trench", value: "54.5m", grade: "0.43% V₂O₅ · 0.24% Cu · 4.22% TiO₂" },
    { label: "Drill Hole NY2", value: "69.3m", grade: "0.34% V₂O₅ · 0.21% Cu · 3.29% TiO₂" },
    { label: "High-Grade Interval", value: "9.5m", grade: "0.71% V₂O₅ · 0.38% Cu · 6.34% TiO₂" },
  ],
};

export const trenchImage = {
  replaceWith: "gallery/nyangiti-trench-map.png",
  caption: "Figure 2: Work done by Anglo American in the '60s and '70s and best trench intersections",
  alt: "Map showing historic Anglo American trench and drill hole locations with sampling results at Nyangiti",
};

export const reconnaissance = {
  standfirst:
    "In the modern era, during 2018, a resource company performed a reconnaissance survey on the project by collecting surface rock chip samples. Results obtained are very much encouraging.",
  tiles: [
    { label: "V₂O₅", value: "0.96%", accent: "var(--brand-earth)" },
    { label: "TiO₂", value: "6.34%", accent: "var(--brand-gold)" },
    { label: "Fe₂O₃", value: "65.87%", accent: "var(--brand-green-dark)" },
  ],
};

export const v2o5Comparison = {
  categories: ["Surface Trench", "Drill Hole NY2", "High-Grade Interval", "2018 Reconnaissance"],
  values: [0.43, 0.34, 0.71, 0.96],
};

export const conclusion =
  "The above results justify additional exploration work and the company is planning to undertake geological, geophysical and metallurgical test-work.";
