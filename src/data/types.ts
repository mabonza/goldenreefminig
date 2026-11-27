export interface ContentSection {
  heading: string;
  body?: string;
  /** When set, renders as multiple paragraphs instead of the single `body` string. */
  bodyParagraphs?: string[];
  list?: string[];
  /** Overrides the auto-generated `community-<slug>.jpg` image path when set. */
  image?: string;
  imageIsFinal?: boolean;
}

export interface MineProfile {
  name: string;
  location: string;
  commodity: string;
  status?: string;
  description: string;
  /** When set, renders as multiple paragraphs instead of the single `description` string. */
  descriptionParagraphs?: string[];
  /** Site photo; when omitted, cards show a branded map-style panel instead. */
  image?: string;
  imageIsFinal?: boolean;
  /** CSS object-position value; set when the default centered crop cuts off the subject. */
  focalPoint?: string;
  /** When set, the mine's title links to a full report page at this route. */
  reportPath?: string;
}

export interface LeaderProfile {
  name: string;
  role: string;
  bio: string;
  image: string;
  imageIsFinal?: boolean;
}

export interface TeamMemberProfile {
  name: string;
  role: string;
  /** Where the person is based, e.g. "Head office" or "Ruia Mine". */
  base: string;
  bio: string;
}

export interface MineralProfile {
  name: string;
  body: string;
}
