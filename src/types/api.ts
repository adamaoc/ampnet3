// API-related types for external data structures

export type Website = {
  id: string;
  name: string;
  domain: string | null;
  logo: string | null;
  coverImage: string | null;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  features: WebsiteFeature[];
};

export type WebsiteFeature = {
  id: string;
  type: string;
  displayName: string;
  description: string;
  config: unknown;
};

export type ApiResponse = {
  sites: Website[];
  count: number;
  lastUpdated: string;
};

export type WorkItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  /** True when `image` is a real cover, not a logo mark. */
  hasCover?: boolean;
  /** Square mark shown beside the title when `image` is a screenshot. */
  logo?: string;
  description: string;
  excerpt?: string;
  /** One-line public credit. Cards use this; case studies may also show description. */
  summary?: string;
  /** Portfolio credit only. Do not expand into product marketing. */
  creditOnly?: boolean;
  type: 'work' | 'website';
  date: string;
  client?: string | null;
  featured?: boolean;
  technologies?: string[];
  duration?: string;
  results?: string;
  githubUrl?: string | null;
  videoUrl?: string | null;
  url?: string | null;
  createdAt: string;
  updatedAt: string;
  features?: WebsiteFeature[];
  /** App screenshots shown under the case study, in order. */
  screenshots?: WorkScreenshot[];
  /** A live demo to show above "Try it". */
  demo?: 'wink';
  /** How to run an open-source project from its code. */
  tryIt?: WorkTryIt;
};

export type WorkScreenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type WorkDownload = {
  url: string;
  label: string;
  /** What to do the first time the app is opened, in order. */
  steps: string[];
  /** Leads into the commands, for people who cannot use the download. */
  commandsIntro: string;
};

export type WorkTryIt = {
  intro: string;
  /** A ready-made app to download, shown before the commands. */
  download?: WorkDownload;
  /** Shell commands, one per line in the code block. */
  commands: string[];
  note?: string;
  repoUrl: string;
  issuesUrl?: string;
};

export type WorksApiResponse = {
  works: WorkItem[];
  count: number;
  lastUpdated: string;
};
