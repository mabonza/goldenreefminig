export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  /** Smaller copy for grids and filmstrips; the full-size `src` is used in the lightbox. */
  thumb?: string;
}

// Genuine on-site construction and plant photography, supplied by the client.
export const onSiteGalleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/20150610_072202.webp",
    thumb: "/images/gallery/thumbs/20150610_072202.webp",
    alt: "Heap leach pad under construction, lined with geotextile fabric, Zimbabwean highveld in the background",
    caption: "Heap leach pad construction",
  },
  {
    src: "/images/gallery/20160120_095105.webp",
    thumb: "/images/gallery/thumbs/20160120_095105.webp",
    alt: "Pregnant leach solution ponds under construction, lined with HDPE geomembrane, site team at work",
    caption: "Pregnant solution ponds under construction",
  },
  {
    src: "/images/gallery/DSCN0273.webp",
    thumb: "/images/gallery/thumbs/DSCN0273.webp",
    alt: "Gold processing plant with leach tanks, ball mill and elevated platform under a clear sky",
    caption: "Gold processing plant",
  },
  {
    src: "/images/gallery/IMG_0614.webp",
    thumb: "/images/gallery/thumbs/IMG_0614.webp",
    alt: "Two site team members in full protective equipment working safely on an elevated platform between leach tanks",
    caption: "Safety first — the site team at work",
  },
  {
    src: "/images/gallery/IMG_0619.webp",
    thumb: "/images/gallery/thumbs/IMG_0619.webp",
    alt: "Close view of steel leach tanks and elevated platform structure",
    caption: "Leach tank installation",
  },
  {
    src: "/images/gallery/IMG_0621.webp",
    thumb: "/images/gallery/thumbs/IMG_0621.webp",
    alt: "Site team members working on scaffolding around leach tanks during construction",
    caption: "Scaffolding and tank construction",
  },
  {
    src: "/images/gallery/IMG_0647 (2).webp",
    thumb: "/images/gallery/thumbs/IMG_0647-2.webp",
    alt: "Drip irrigation lines running across a crushed ore heap leach pad, with hills in the background",
    caption: "Heap leach irrigation lines",
  },
];

// Editorial mining photography used to round out the gallery until more
// site-specific photography is supplied. Captions are deliberately generic —
// these are not claimed to depict a named Golden Reef Mining asset.
export const editorialGalleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/mining-quarry.webp",
    thumb: "/images/gallery/thumbs/mining-quarry.webp",
    alt: "Large excavator silhouetted against a dramatic sunset at a mine site",
    caption: "Excavator at sunset",
  },
  {
    src: "/images/gallery/dump-truck-pit-mine.webp",
    thumb: "/images/gallery/thumbs/dump-truck-pit-mine.webp",
    alt: "Haul truck carrying ore along a dirt road through an open-pit mine",
    caption: "Haul road operations",
  },
  {
    src: "/images/gallery/pit-with-lake.webp",
    thumb: "/images/gallery/thumbs/pit-with-lake.webp",
    alt: "Haul trucks on a road beside a turquoise pit lake, with light-coloured quarry walls",
    caption: "Open-pit operations",
  },
  {
    src: "/images/gallery/site-excavator.webp",
    thumb: "/images/gallery/thumbs/site-excavator.webp",
    alt: "Close view of an excavator bucket dumping earth against a clear blue sky",
    caption: "Excavator at work",
  },
  {
    src: "/images/gallery/site-africa.webp",
    thumb: "/images/gallery/thumbs/site-africa.webp",
    alt: "Loaded haul truck raising dust at golden hour",
    caption: "Loading and haulage",
  },
  {
    src: "/images/gallery/construction-site.webp",
    thumb: "/images/gallery/thumbs/construction-site.webp",
    alt: "Aerial view of excavators and haul trucks working across an open earthworks site",
    caption: "Aerial view of site operations",
  },
  {
    src: "/images/gallery/backdrop.webp",
    thumb: "/images/gallery/thumbs/backdrop.webp",
    alt: "Close view of an excavator bucket and chains at golden hour, with a bulldozer in the background",
    caption: "Excavator bucket detail",
  },
];

export const galleryImages: GalleryImage[] = [...onSiteGalleryImages, ...editorialGalleryImages];

// Drone photography supplied by the client (shot 17 September 2026, per the
// camera's file names). Curated from the 50-frame "Highlights" set, dropping
// near-duplicate frames. Captions describe what is visible and deliberately
// don't name the mine, as the set doesn't say which site it shows.
// Source files: DJI_20260917…_<id>_D.jpg → /images/gallery/aerial/aerial-<id>.webp
const aerial = (id: string, caption: string, alt: string): GalleryImage => ({
  src: `/images/gallery/aerial/aerial-${id}.webp`,
  thumb: `/images/gallery/aerial/aerial-${id}-400.webp`,
  caption,
  alt,
});

export const aerialHighlights: GalleryImage[] = [
  aerial("0035", "Heap leach pad and workings, with hills on the horizon",
    "Wide aerial view across a stacked heap leach pad and surrounding open workings, with hills rising on the horizon"),
  aerial("0104", "The site beneath the surrounding hills",
    "High aerial view of haul roads, workings and a cluster of site buildings, with a ridge of hills under a pale blue sky"),
  aerial("0036", "Stacked heap leach pad and collection pond",
    "Aerial view of a terraced heap leach pad with a small green pond at its base and a haul truck nearby"),
  aerial("0028", "Leach pad, pond and crushing area",
    "Heap leach pad seen from above, with a green pond, stockpiles and crushing equipment in the foreground"),
  aerial("0095", "Stacking ore on a new heap leach pad",
    "Haul truck on a new heap leach pad, with irrigation lines across the stacked surface and crushed ore in the foreground"),
  aerial("0096", "Irrigation lines across the leach pad",
    "Close aerial view of a heap leach pad covered in irrigation lines, with tipped loads of crushed ore along its edge"),
  aerial("0098", "Lined pond and pumps beside the leach pad",
    "Lined pond with pumps and hoses along its edge, at the foot of a heap leach pad"),
  aerial("0101", "Twin lined ponds with pumping equipment",
    "Two rectangular lined ponds side by side, with pumps and hoses on the bank between them"),
  aerial("0049", "Large lined pond and pump station",
    "Top-down view of a large rectangular lined pond of green water, with a pump station and pipework on one side"),
  aerial("0031", "Crushing and screening plant",
    "Top-down view of a crushing and screening plant with conveyors, stockpiles and boulders around it"),
  aerial("0033", "The crushing circuit from above",
    "Overhead view of a crusher and conveyor line, with ore stockpiles, a small shed and a haul road"),
  aerial("0066", "Excavators and trucks at work around the plant",
    "Excavators, haul trucks and a crushing plant at work, beside a lined pond and ore stockpiles"),
  aerial("0076", "Loading, hauling and crushing on site",
    "Excavator loading a haul truck near a crusher and conveyor, with stockpiles and a lined pond behind"),
  aerial("0014", "Ponds and plant buildings from above",
    "Top-down view of four rectangular ponds beside plant buildings, linked by dirt roads"),
  aerial("0017", "Pond complex, top-down",
    "Overhead view of lined ponds in a grid beside a large plant building and vehicles"),
  aerial("0077", "Pond complex and site buildings",
    "Oblique aerial view of green ponds, plant buildings and workshops connected by dirt roads"),
  aerial("0083", "The pond complex with hills beyond",
    "Aerial view of the pond complex and nearby buildings, with low hills on the hazy horizon"),
  aerial("0042", "Ponds and offices against the hills",
    "Wide aerial view of ponds, offices and workshops on open ground, with rocky hills behind"),
  aerial("0045", "Ponds, workshops and offices across the site",
    "Aerial view across the site showing ponds, a workshop shed, offices and access roads"),
  aerial("0009", "Workshop and equipment yard",
    "Aerial view of a large workshop shed and equipment yard with loaders and trucks, hills in the distance"),
  aerial("0010", "Workshop, stores and fleet yard",
    "Closer aerial view of the workshop shed, stores buildings and parked loaders and trucks"),
  aerial("0011", "Site buildings from above",
    "Top-down view of rows of site buildings with metal roofs, surrounded by curving dirt roads"),
  aerial("0102", "The site camp",
    "Aerial view of a cluster of buildings with blue and white roofs among trees, linked by dirt roads"),
  aerial("0018", "Open workings with water on the pit floor",
    "Aerial view of a long open working with water collected along its floor and haul roads on either side"),
  aerial("0052", "Haul roads and open workings",
    "Low aerial view along a haul road winding through open workings, with a small pool of water"),
  aerial("0060", "Workings and haul roads towards the hills",
    "Aerial view over open workings and haul roads, looking towards a line of hills"),
  aerial("0022", "Leach pad and haul roads, wide view",
    "Wide aerial view of a heap leach pad among haul roads and workings, with farmland stretching to the horizon"),
  aerial("0040", "Workings and haul roads below the hills",
    "Aerial view of haul roads and open workings at the foot of a large hill"),
];
