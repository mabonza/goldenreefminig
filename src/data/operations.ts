import type { LeaderProfile, MineProfile } from "./types";

export const ourPurposeParagraphs: string[] = [
  "We exist to explore for mineral resources and to deploy human and financial resources for " +
    "their sustainable extraction.",
  "Over the years, we have secured mineral rights within " +
    "Zimbabwe's strategic regions associated with known mineralisation, where potential remains " +
    "for resource extensions.",
  "To strengthen our capacity, we are weighing various options to " +
    "deepen our capital base and build an asset base that delivers outstanding returns for its " +
    "stakeholders.",
];

export const whereWeOperate =
  "Our mining operations are located in areas such as Mashonaland Central, where we have mines " +
  "in Mt Darwin and Bindura; the Midlands province, where we operate mines in Mberengwa and " +
  "Lalapanzi; and Masvingo, where we have a unit situated in Gutu district.";

export const mines: MineProfile[] = [
  {
    name: "Ruia Gold Prospect",
    location: "Near Mt Darwin, Mashonaland Central Province (about 165km north-east of Harare)",
    commodity: "Gold",
    status: "In production",
    description:
      "Ruia Mine currently produces gold through heap leaching. Crushed ore is stacked on lined " +
      "leach pads and irrigated with a cyanide solution. The resulting gold-bearing solution " +
      "passes through activated carbon, which captures the dissolved gold for recovery. Our " +
      "current focus areas include improving crushing throughput, product size, heap " +
      "permeability, and solution distribution to maximise gold recovery. Looking ahead, to " +
      "further improve recovery and expand our processing capability, Ruia is developing a " +
      "Carbon-in-Pulp (CIP) plant. This process will finely grind ore and leach it in controlled " +
      "tanks, enabling better gold liberation — particularly for ore that doesn't respond as " +
      "efficiently to heap leaching. Going forward, our operating strategy will pair the two " +
      "methods by ore type: heap leaching for lower-grade, heap-leachable oxide ore, and CIP for " +
      "higher-grade ore and material with lower heap-leach recovery.",
    descriptionParagraphs: [
      "Ruia Mine currently produces gold through heap leaching. Crushed ore is stacked on lined " +
        "leach pads and irrigated with a cyanide solution. The resulting gold-bearing solution " +
        "passes through activated carbon, which captures the dissolved gold for recovery. Our " +
        "current focus areas include improving crushing throughput, product size, heap " +
        "permeability, and solution distribution to maximise gold recovery.",
      "Looking Ahead: Carbon-in-Pulp (CIP) Expansion — to further improve recovery and expand " +
        "our processing capability, Ruia is developing a Carbon-in-Pulp (CIP) plant. This " +
        "process will finely grind ore and leach it in controlled tanks, enabling better gold " +
        "liberation — particularly for ore that doesn't respond as efficiently to heap leaching.",
      "Going forward, our operating strategy will pair the two methods by ore type: heap " +
        "leaching for lower-grade, heap-leachable oxide ore, and CIP for higher-grade ore and " +
        "material with lower heap-leach recovery.",
    ],
    image: "gallery/ruia-gold-prospect-excavator.jpg",
    imageIsFinal: true,
    focalPoint: "32% center",
    reportPath: "/operations/ruia-mine-h1-2026",
  },
  {
    name: "Shashi Mine",
    location: "Mountain View Farm, approximately 12km north-west of Bindura, Mashonaland Central",
    commodity: "Chrome (gold potential)",
    status: "Development stage",
    description:
      "Shashi Mine is a chrome mining operation still at development stage. It sits over a " +
      "granitoid intrusion and on the contact with greenstones — a favourable setting for " +
      "massive gold mineralisation — giving it potential to become one of the largest gold " +
      "producers in Zimbabwe. The presence of several large gold producers in this area is an " +
      "indication of the great potential locked at Shashi Mine.",
    image: "gallery/operations-shashi-mine.png",
    imageIsFinal: true,
  },
  {
    name: "Felixburg Mine (Welcome Mine)",
    location: "75.2km north of Masvingo, 179.2km south of Harare, 51.2km south of Chivhu",
    commodity: "Gold",
    status: "In production",
    description:
      "The mine was successfully dewatered in 2021, paving the way for production in the same " +
      "year — a culmination of our efforts to develop the mine. Dewatering of the underground " +
      "workings extended to six levels below surface. The mine boasts fantastic grades and is on " +
      "the agenda to ascertain the full extent of the resource beneath its soils, as we target " +
      "raising additional capital to ramp up production. Felixburg's claims consist of 11 " +
      "blocks. During development, a 10,400 tonnes-per-month CIP plant was installed.",
    image: "gallery/DSCN0273.webp",
    imageIsFinal: true,
  },
  {
    name: "Nyangiti Vanadium",
    location: "Lalapanzi, Midlands Province, on the middle dyke of the Great Dyke",
    commodity: "Chrome",
    status: "Care and maintenance",
    reportPath: "/operations/nyangiti-vanadium-polymetallic-project",
    description:
      "Nyangiti Vanadium is a chrome mine that has not been operational due to unfavourable " +
      "chrome prices. Current efforts are focused on offloading the chrome held on site. The " +
      "claims sit on the middle dyke of the Great Dyke, an area of Zimbabwe well known for " +
      "chrome mining, with well-developed infrastructure nearby — the Lalapanzi grid, a bordering " +
      "railway line, good access roads, electricity, and good sites for drilling water " +
      "boreholes. Our focus is principally on alluvial chrome/chrome sands, abundant along the " +
      "Great Dyke, and a complete chrome washing plant has been installed. The primary mining " +
      "method is free-digging of the first 50–100cm of earth, loaded into dump trucks and " +
      "transported to the main hopper — a cost-effective method that requires no explosives.",
    image: "gallery/operations-blacksands-resources.png",
    imageIsFinal: true,
  },
];

export const leadershipIntro =
  "We have a leadership bench made up of six managers. At the apex of the leadership bench is " +
  "the Chief Executive Officer (CEO). Completing the team are the corporate services director, " +
  "mine managers, the human resources manager and the finance manager.";

export const leaders: LeaderProfile[] = [
  {
    name: "Thomas Gono",
    role: "Chief Executive Officer",
    bio:
      "Thomas is the CEO of Golden Reef Mining. He holds an MSc in Engineering and Geology from " +
      "the Institute of Mining and Geology in Bulgaria, a Masters in Business Administration " +
      "(MBA) from the University of Zimbabwe, and an MSc in Global Management from Salford " +
      "University, Manchester, United Kingdom. He has over twenty years of experience, including " +
      "eight years with Anglo American and four with Lafarge Cement. He is a member of several " +
      "professional organisations, the current Chairperson of the energy sector of Zimbabwe, and " +
      "immediate past chairman of the Gold Producers Association of Zimbabwe.",
    image: "leadership-thomas-gono.jpg",
    imageIsFinal: true,
  },
  {
    name: "Aubrey Kaseke",
    role: "Corporate Services Director",
    bio:
      "Aubrey is the corporate services director of Golden Reef Mining. He holds an MSc in Civil " +
      "Engineering, specialising in structures, from the Higher Institute of Architecture, Civil " +
      "Engineering and Geodesy, Sofia, Bulgaria. He has twenty-three years' experience in civil, " +
      "structural and industrial engineering projects, with particular emphasis on engineering " +
      "design, planning and construction. He is responsible for surface mine infrastructure " +
      "developments as well as the corporate affairs of the company.",
    image: "gallery/confident-african.webp",
    imageIsFinal: true,
  },
];
