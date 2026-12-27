// Content and layout of the team section.

/** Set to true to show the team section and its nav link again. */
export const SHOW_TEAM: boolean = false;

export type TeamMember = {
  id: string;
  name: string;
  /** Partners: id of their topic circle. */
  topic?: string;
  /** Orchestration team: their role. */
  role?: string;
  /** Missing photos fall back to initials. */
  photo?: string;
  logo?: { src: string; alt: string };
};

export const TEAM_HEADING_ID = "heading";
export const TEAM_HEADING = ["Now for Next", "orchestration"];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "franziska",
    name: "Franziska Schaadt",
    topic: "A",
    logo: { src: "/team/logo-awake-origins.webp", alt: "Awake Origins" },
  },
  {
    id: "tim",
    name: "Tim Meurs",
    topic: "B",
    photo: "/team/photo-tim.webp",
    logo: { src: "/team/logo-lq.webp", alt: "LQ Energise for Success" },
  },
  {
    id: "derk",
    name: "Derk Egeler",
    topic: "C",
    logo: {
      src: "/team/logo-transformatie-groep.webp",
      alt: "De Transformatie Groep",
    },
  },
  {
    id: "arjan",
    name: "Arjan Postma",
    topic: "D",
    photo: "/team/photo-arjan.webp",
    logo: { src: "/team/logo-futures-academy.webp", alt: "Futures Academy" },
  },
  {
    id: "bas",
    name: "Bas Ambachtsheer",
    topic: "E",
    logo: { src: "/team/logo-bitsing.webp", alt: "Bitsing" },
  },
  {
    id: "wim",
    name: "Wim Simon",
    topic: "E",
    logo: { src: "/team/logo-human-impact.webp", alt: "Human Impact Group" },
  },
  {
    id: "nynke",
    name: "Nynke van den Broek",
    topic: "F",
    photo: "/team/photo-nynke.webp",
    logo: { src: "/team/logo-blyde.webp", alt: "Blyde Benelux" },
  },
  {
    id: "marcos",
    name: "Marcos Meibergen",
    role: "Managing Partner",
    photo: "/team/photo-marcos.webp",
  },
  {
    id: "lianne",
    name: "Lianne Kindt",
    role: "Programme manager",
    photo: "/team/photo-lianne.webp",
  },
  {
    id: "anne",
    name: "Anne Kloosterboer",
    role: "Managing Director",
    photo: "/team/photo-anne.webp",
  },
];

/**
 * Small circles; x/y are % of the big circle's diameter. `labelAt` is where the
 * curved header sits.
 */
export const TOPIC_CIRCLES = [
  { id: "A", label: "Individual growth", x: 22.7, y: 34.25, labelAt: "top" },
  { id: "B", label: "Organisational health", x: 50, y: 18.5, labelAt: "top" },
  { id: "C", label: "Leadership development", x: 77.3, y: 34.25, labelAt: "top" },
  { id: "D", label: "Vision & business strategy", x: 77.3, y: 65.75, labelAt: "bottom" },
  { id: "E", label: "Strategy execution & innovation", x: 50, y: 81.5, labelAt: "bottom" },
  { id: "F", label: "Ecosystem mobilisation", x: 22.7, y: 65.75, labelAt: "bottom" },
];

/** Second line under a name: the topic for partners, otherwise the role. */
export const getSubtitle = ({ topic, role }: TeamMember) =>
  TOPIC_CIRCLES.find((c) => c.id === topic)?.label ?? role;

export const TEAM_LAYOUT = {
  /** Scales whole blocks: photo, text and logo. */
  blockScale: 1.1,
  /** Extra scale on the text only. */
  textScale: 1,
  /** Extra scale on the logos only. */
  logoScale: 1,
  /** Block centres, in % of the big circle's diameter. */
  positions: {
    franziska: { x: 22.8, y: 35.5 },
    tim: { x: 50.2, y: 19.4 },
    derk: { x: 77.4, y: 35.7 },
    arjan: { x: 77.3, y: 64.7 },
    bas: { x: 43, y: 77.7 },
    wim: { x: 58.3, y: 77.9 },
    nynke: { x: 22.7, y: 64.7 },
    heading: { x: 50, y: 49.8 },
    marcos: { x: 41.9, y: 58.9 },
    lianne: { x: 58.6, y: 59 },
    anne: { x: 49.4, y: 39 },
  } as Record<string, { x: number; y: number }>,
};
