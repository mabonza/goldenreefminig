export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

// Genuine on-site construction and plant photography, supplied by the client.
export const onSiteGalleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/20150610_072202.webp",
    alt: "Heap leach pad under construction, lined with geotextile fabric, Zimbabwean highveld in the background",
    caption: "Heap leach pad construction",
  },
  {
    src: "/images/gallery/20160120_095105.webp",
    alt: "Pregnant leach solution ponds under construction, lined with HDPE geomembrane, site team at work",
    caption: "Pregnant solution ponds under construction",
  },
  {
    src: "/images/gallery/DSCN0273.webp",
    alt: "Gold processing plant with leach tanks, ball mill and elevated platform under a clear sky",
    caption: "Gold processing plant",
  },
  {
    src: "/images/gallery/IMG_0614.webp",
    alt: "Two site team members in full protective equipment working safely on an elevated platform between leach tanks",
    caption: "Safety first — the site team at work",
  },
  {
    src: "/images/gallery/IMG_0619.webp",
    alt: "Close view of steel leach tanks and elevated platform structure",
    caption: "Leach tank installation",
  },
  {
    src: "/images/gallery/IMG_0621.webp",
    alt: "Site team members working on scaffolding around leach tanks during construction",
    caption: "Scaffolding and tank construction",
  },
  {
    src: "/images/gallery/IMG_0647 (2).webp",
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
    alt: "Large excavator silhouetted against a dramatic sunset at a mine site",
    caption: "Excavator at sunset",
  },
  {
    src: "/images/gallery/dump-truck-pit-mine.webp",
    alt: "Haul truck carrying ore along a dirt road through an open-pit mine",
    caption: "Haul road operations",
  },
  {
    src: "/images/gallery/pit-with-lake.webp",
    alt: "Haul trucks on a road beside a turquoise pit lake, with light-coloured quarry walls",
    caption: "Open-pit operations",
  },
  {
    src: "/images/gallery/site-excavator.webp",
    alt: "Close view of an excavator bucket dumping earth against a clear blue sky",
    caption: "Excavator at work",
  },
  {
    src: "/images/gallery/site-africa.webp",
    alt: "Loaded haul truck raising dust at golden hour",
    caption: "Loading and haulage",
  },
  {
    src: "/images/gallery/construction-site.webp",
    alt: "Aerial view of excavators and haul trucks working across an open earthworks site",
    caption: "Aerial view of site operations",
  },
  {
    src: "/images/gallery/backdrop.webp",
    alt: "Close view of an excavator bucket and chains at golden hour, with a bulldozer in the background",
    caption: "Excavator bucket detail",
  },
];

export const galleryImages: GalleryImage[] = [...onSiteGalleryImages, ...editorialGalleryImages];
