import type { LeaderProfile, MineProfile, TeamMemberProfile } from "./types";

export const ourPurposeParagraphs: string[] = [
  "We exist to explore for mineral resources and to deploy human and financial resources for " +
    "their sustainable extraction.",
  "Over the years, we have secured mineral rights within " +
    "Zimbabwe's strategic regions associated with known mineralisation, where potential remains " +
    "for resource extensions.",
  "Our main objective is to seek a listing when the geopolitical environment improves, and to " +
    "build an asset base that delivers outstanding returns for our shareholders and benefits for " +
    "all our stakeholders. We aim to generate shareholder value through aggressive exploration and " +
    "acquisition programmes, the discovery of new deposits, and the delineation of extensions to " +
    "known mineralisation within our large, highly prospective areas.",
];

export const whereWeOperate =
  "Our mining operations are located in areas such as Mashonaland Central, where we have mines " +
  "in Mt Darwin and Bindura; the Midlands province, where we operate mines in Mberengwa and " +
  "Darwin; and Masvingo, where we have a unit situated in Gutu district.";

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
      "higher-grade ore and material with lower heap-leach recovery. Ruia's claims holding totals " +
      "1,223 hectares, comprising 20 precious metal blocks and 10 base metal blocks.",
    descriptionParagraphs: [
      "Ruia Mine currently produces gold through heap leaching. Crushed ore is stacked on lined " +
        "leach pads and irrigated with a cyanide solution. The resulting gold-bearing solution " +
        "passes through activated carbon, which captures the dissolved gold for recovery. Our " +
        "current focus areas include improving crushing throughput, product size, heap " +
        "permeability, and solution distribution to maximise gold recovery. Ruia's claims holding " +
        "totals 1,223 hectares, comprising 20 precious metal blocks and 10 base metal blocks.",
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
    reportPath: "/operations/ruia-mine-h1-2026/",
  },
  {
    name: "Shashi Gold Prospect",
    location: "Mountain View Farm, approximately 12km north of Bindura, Mashonaland Central Province",
    commodity: "Gold",
    status: "Exploration and mine development",
    description:
      "Shashi Gold Prospect is under exploration and mine development. It sits over a granitoid " +
      "intrusion and on the contact with greenstones — a favourable setting for massive gold " +
      "mineralisation — giving it potential to become one of the largest gold producers in " +
      "Zimbabwe. The presence of several large gold producers in this area is an indication of " +
      "the great potential locked at Shashi. The claims holding totals 364 hectares, comprising " +
      "12 gold blocks, 5 base metal blocks and 2 Special Grants.",
    image: "gallery/operations-shashi-mine.png",
    imageIsFinal: true,
  },
  {
    name: "Felixburg Mine (Welcome Mine)",
    location: "Near Mvuma, Masvingo Mining District — about 180km south of Harare",
    commodity: "Gold",
    status: "In production",
    description:
      "The mine was successfully dewatered in 2021, paving the way for production in the same " +
      "year. Following a six-month trial run of the 5 tonnes-per-hour plant, Felixburg is carrying " +
      "out underground development and a plant expansion to 10 tonnes per hour, for a planned " +
      "throughput of 10,400 tonnes per month. Meanwhile, the mine is heap leaching its large " +
      "stocks of profitable dump material. Felixburg's claims holding totals 197 hectares, " +
      "comprising 12 gold blocks and 5 base metal blocks.",
    descriptionParagraphs: [
      "The mine was successfully dewatered in 2021, paving the way for production in the same " +
        "year — a culmination of our efforts to develop the mine. Dewatering of the underground " +
        "workings extended to six levels below surface. The mine boasts fantastic grades and is " +
        "on the agenda to ascertain the full extent of the resource beneath its soils, as we " +
        "target raising additional capital to ramp up production.",
      "Following a six-month trial run of the 5 tonnes-per-hour plant, Felixburg is carrying out " +
        "underground development and a plant expansion to 10 tonnes per hour, for a planned " +
        "throughput of 10,400 tonnes per month. The upgrade includes seven new CIP tanks, now at " +
        "an advanced stage, a ball mill upgrade and associated conveyors and crushers. Meanwhile, " +
        "the mine is heap leaching its large stocks of profitable dump material, and a new leach " +
        "pad completed in November 2025 is already in operation.",
      "Felixburg's claims holding totals 197 hectares, comprising 12 gold blocks and 5 base " +
        "metal blocks.",
    ],
    image: "gallery/DSCN0273.webp",
    imageIsFinal: true,
  },
  {
    // Company profile 2026, p.3: one of the four mineral properties GRM owns 100%.
    // Location read from the profile's project map (Figure 1); no photo supplied yet.
    name: "Phoebe Gold Prospect",
    location: "Near Kadoma, Mashonaland West Province",
    commodity: "Gold",
    description:
      "Phoebe Gold Prospect is one of the four gold properties wholly owned by Golden Reef " +
      "Mining. Like the rest of our portfolio, it lies in an area where favourable geological " +
      "and structural settings exist to host large mineralised systems.",
  },
  {
    name: "Nyangiti Vanadium",
    location: "Mashonaland Central Province",
    commodity: "Polymetallic Project",
    reportPath: "/operations/nyangiti-vanadium-polymetallic-project/",
    description:
      "Nyangiti Resources P/L, a subsidiary of GRM, wholly owns the polymetallic deposit in " +
      "Zimbabwe situated in Mashonaland Central Province. The deposit occurs within the central " +
      "portion of a large basin within a deeply infolded pear-shaped outlier of meta-sediments " +
      "and meta-gabbros set in a surrounding mass of para-gneisses and schists. Within this basin " +
      "quartzite, biotite schists, amphibolites and calc-amphibolites are developed.",
    image: "gallery/operations-blacksands-resources.png",
    imageIsFinal: true,
  },
];

export const leadershipIntro =
  "Golden Reef Mining is led by its Board of Directors and management team. The company's " +
  "structure has four main business pillars — Operations, Business Development, Finance and " +
  "Human Resources — each headed by a head of department who reports directly to the Chief " +
  "Executive Officer.";

export const leaders: LeaderProfile[] = [
  {
    name: "Thomas Gono",
    role: "Chief Executive Officer",
    bio:
      "Thomas has led Golden Reef Mining as its founder and Chief Executive Officer for 18 years, " +
      "steering the business through the economic turmoil Zimbabwe has experienced over the last " +
      "15 years. He has 28 years' experience across a wide range of reputable international mining " +
      "and cement manufacturing businesses, including eight years with Anglo American and four " +
      "with Lafarge Cement. He served as Chairperson of the Gold Producers Committee and first Vice " +
      "President of the Chamber of Mines of Zimbabwe before becoming its President, and is " +
      "currently the outgoing President. Thomas holds an MSc Engineering in Geology and Mineral " +
      "Exploration from the Institute of Mining and Geology (Bulgaria), an MBA from the " +
      "University of Zimbabwe and an MSc in Global Management from Salford University " +
      "(Manchester, UK).",
    image: "leadership-thomas-gono.jpg",
    imageIsFinal: true,
  },
  {
    name: "Aubrey Kaseke",
    role: "Projects and Infrastructure Development Director",
    bio:
      "Aubrey is the Projects and Infrastructure Development Director of Golden Reef Mining and " +
      "has been with the company for 17 years. He is responsible for surface mine infrastructure " +
      "developments and projects, drawing on 26 years' experience in civil, structural and " +
      "industrial engineering projects, with particular emphasis on engineering design, planning " +
      "and construction. He holds a Master of Science degree in Civil Engineering, specialising " +
      "in structures, from the Higher Institute of Architecture, Civil Engineering and Geodesy, " +
      "Sofia, Bulgaria.",
    image: "gallery/confident-african.webp",
    imageIsFinal: true,
  },
];

export const managementTeamIntro =
  "The management team ensures that individual strengths are collectively and effectively " +
  "leveraged to achieve the organisation's goals and, ultimately, the company's vision.";

// Company profile 2026, pp.8-9.
export const managementTeam: TeamMemberProfile[] = [
  {
    name: "Kumbirai Makaure",
    role: "Chief Human Resources Officer",
    base: "Head office",
    bio:
      "Kumbirai is a renowned human resources practitioner with more than two decades of " +
      "experience in the field. He holds a BSc Honours in Psychology from the University of " +
      "Zimbabwe and a Master of Commerce Honours in Strategic Management and Corporate " +
      "Governance, and is a member of the Chartered Institute of Personnel and Development. " +
      "Since 2005 he has held senior management positions in sectors including tobacco, cotton " +
      "and mining.",
  },
  {
    name: "Isaac Marambire",
    role: "Corporate Affairs & Stakeholder Relations Manager",
    base: "Head office",
    bio:
      "Isaac brings more than 18 years' progressive experience across the human resources value " +
      "chain, gained in the manufacturing industry. He holds a BSc Honours in Politics and " +
      "Administration, an IPMZ Higher Diploma in Human Resources Management, an IPMZ Diploma in " +
      "Labour Relations and an MBA (MSU, 2014). He is also a certified Wellness Practitioner with " +
      "the Wellness Institute in Zimbabwe and a Chartered Human Resources Strategy Specialist.",
  },
  {
    name: "Godfrey Fore",
    role: "Finance Manager",
    base: "Head office",
    bio:
      "Godfrey brings 27 years of senior management experience across industries including " +
      "hospitality, gold mining and manufacturing. He holds an honours degree in Accounting from " +
      "NUST, an Honours BCompt from UNISA and the ZCTA from ICAZ, passed the ICAZ board exams in " +
      "2003, and holds an MBL from BUSE. He is responsible for budgeting, internal controls, " +
      "sourcing project funding, working capital, safeguarding company assets, performance " +
      "evaluation and financial reporting, and directs the company's financial strategy.",
  },
  {
    name: "Spiwe Kupenya",
    role: "Financial Accountant",
    base: "Head office",
    bio:
      "Spiwe holds a full CIS Diploma and a CIMA Diploma. She has more than eight years' " +
      "experience in the manufacturing and agriculture sectors, specialising in management " +
      "accounting and the presentation of financial accounts.",
  },
  {
    name: "Admire Mapurisa",
    role: "Mine Manager",
    base: "Ruia Mine",
    bio:
      "Admire is a qualified metallurgist with a degree from the University of Zimbabwe (2009). " +
      "He joined the company as a Trainee Metallurgist, demonstrating extraordinary diligence and " +
      "a strong grasp of the metallurgical processes used at the mine during his training, and " +
      "has since taken over the running of Ruia Gold Mine.",
  },
  {
    name: "Tongayi Maveneke",
    role: "Mine Manager",
    base: "Felixburg Mine",
    bio:
      "Tongayi is a qualified metallurgist with a degree in Chemical and Process Systems " +
      "Engineering from the National University of Science and Technology (2017). He joined the " +
      "company as a Graduate Trainee and rose through the ranks to Mine Manager. He was heavily " +
      "involved in developing the CIP plant at Felixburg and has handled all its operations to " +
      "date.",
  },
];
