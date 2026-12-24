/* Everything you'd normally want to edit lives in this file. */

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Stanley Nwite",
  fullName: "Stanley Ejike Nwite",
  /** Uses the Vercel production domain automatically. Replace with the final domain once there is one. */
  url: host ? `https://${host}` : "http://localhost:3000",
  description:
    "Stanley Ejike Nwite is an award-winning Nigerian hyperrealism artist. Conceptual, symbolic drawings in graphite and charcoal, collected internationally.",
  instagram: "https://www.instagram.com/nwitestanley.art/",
  instagramDm: "https://ig.me/m/nwitestanley.art",
  elsewhere: [
    { label: "Threads", url: "https://www.threads.com/@nwitestanley.art" },
    { label: "Facebook", url: "https://www.facebook.com/Nwitestanleyejike" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/stanley-nwite" },
    { label: "X", url: "https://x.com/Stanley_wings1" },
    { label: "YouTube", url: "https://youtube.com/@nwitestanley" },
  ],
  boldJourney: "https://boldjourney.com/meet-stanley-nwite/",
  handle: "@nwitestanley.art",
  /** Set to false to replace every price with "Price on request". */
  showPrices: true,
};

export type Work = {
  slug: string;
  title: string;
  medium: string;
  size?: string;
  story: string[];
  price: number;
  award?: string;
  alt: string;
  width: number;
  height: number;
  /** Drawn on white paper: blends into the page instead of sitting in a box. */
  onPaper?: boolean;
};

export const works: Work[] = [
  {
    slug: "the-oracles-priestess",
    title: "The Oracle’s Priestess",
    medium: "Graphite and charcoal on canvas",
    size: "4 × 5 ft",
    story: [
      "She came on the wind from Thebes, soft as a story half remembered. Carried over sand and sea to Dodona’s trees, where the leaves still whisper her name.",
      "Herodotus once wrote of two priestesses taken from Egypt, their voices scattered across lands, their truth reshaped into myth. One became a whisper in Greece. The other, a shadow in Libya. Both were remembered, yet never fully seen.",
      "This drawing gathers what was lost.",
    ],
    price: 6000,
    award: "Finalist, Beautiful Bizarre Art Prize 2026",
    alt: "A seated priestess, her face veiled by strings of beads, holds a small flame in her open palm before a full moon.",
    width: 1025,
    height: 1536,
  },
  {
    slug: "window-of-resilience",
    title: "Window of Resilience",
    medium: "Graphite, charcoal, pastel and coloured pencil on Strathmore 300gsm Bristol smooth paper",
    story: [
      "This piece portrays the quiet strength of an African woman. Her bright orange dress and radiant headtie contrast with the muted tones, highlighting her presence.",
      "Her gaze is a fragile balance of sorrow and defiance, capturing the perseverance that survives even when hope flickers. A testament to resilience.",
    ],
    price: 3500,
    alt: "A woman in a vivid orange top and a patterned blue and orange headscarf looks steadily at the viewer, her skin drawn in graphite.",
    width: 1080,
    height: 1620,
    onPaper: true,
  },
  {
    slug: "reformation",
    title: "Reformation",
    medium: "Charcoal pencil on Strathmore 300gsm vellum paper",
    story: [
      "Reformation explores emotional rupture and quiet transformation. A mother and her children are depicted in a moment of vulnerability, seeking comfort amid grief of cultural and civilizational decline.",
      "Rendered in monochrome, the work uses realism to convey emotional truth, as the mother embodies and imparts resilience, identity and the slow, unresolved process of inner renewal.",
    ],
    price: 2500,
    alt: "A seated woman works thread between her hands while a boy in glasses sits on the floor at her feet, threading a vessel.",
    width: 1135,
    height: 908,
  },
  {
    slug: "awakening-of-the-psyche",
    title: "Awakening of the Psyche",
    medium: "Charcoal and graphite on archival paper",
    story: [
      "Awakening of the Psyche is my exploration of inner consciousness and self-realization. Created with graphite and charcoal on paper over months of intense focus, the work reflects a moment where the mind begins to see beyond the reef.",
      "It represents awakening: when the soul starts questioning, observing itself, and transcending the knowable into the thresholds of the ever elusive.",
    ],
    price: 2000,
    alt: "A man with closed eyes raises both hands beside his head as water breaks over him against a black ground.",
    width: 1030,
    height: 1332,
  },
  {
    slug: "cry-of-a-merman",
    title: "Cry of a Merman",
    medium: "Graphite and charcoal on canvas",
    size: "5.5 × 6.5 ft",
    story: [
      "A haunting moment where a merman mourns the loss of his wife, whose life was claimed by a spear from the surface world.",
      "His grief is directed at humanity’s pollution of the seas. The piece is a lament and a warning, reflecting on loss, love and human carelessness.",
    ],
    price: 6000,
    award: "1st place, Charcoal/Graphite – Figure, American Art Awards 2023",
    alt: "A merman with long locks lifts his face to a stormy sky, his dead wife across his lap and a child on his tail behind him.",
    width: 1201,
    height: 953,
  },
  {
    slug: "introspection",
    title: "Introspection",
    medium: "Graphite, charcoal, pastel and coloured pencil on Strathmore 300gsm Bristol smooth paper",
    story: [
      "The work is an attempt to question and seek truth, exploring the threshold of science and spirituality as it relates to human ascension and transcendence.",
      "It uses gematria and natural sciences, integral parts of the quadrivium, to decode the eternal nature of creation, stating that the words “YHWH eternal within the body” are indelibly etched in our DNA.",
      "The artist invites the viewer to look within and consider the meaning of the source of existence.",
    ],
    price: 5000,
    alt: "A man pulls a floral cloth from his neck, half his face streaked with white and colour, Hebrew letters running across his chest.",
    width: 1146,
    height: 1289,
    onPaper: true,
  },
  {
    slug: "rose-out-of-concrete",
    title: "Rose out of Concrete",
    medium: "Graphite and charcoal pencil on archival paper",
    story: [
      "Rose out of Concrete is a piece inspired by the iconic rapper 2Pac, born from scanning a thousand photos before discovering the perfect musing.",
      "Over 360 hours across three weeks, I drew this intimate portrait as a symbol of hopeful persistence and rebirth: a rose emerging from struggle, echoing his legacy in every stroke.",
    ],
    price: 2000,
    alt: "A portrait of 2Pac, head bowed, tattooed arms folded around a single rose.",
    width: 1112,
    height: 1468,
  },
  {
    slug: "tranquility",
    title: "Tranquility",
    medium: "Charcoal and graphite pencil on Strathmore 300gsm Bristol smooth paper",
    story: [
      "This piece is a reflection of my personal journey. It’s raw, unapologetic and confronting, with the truth of my incomplete struggles as I navigate the waters of life.",
      "Named Tranquility because of the pause I take in times of absolute, consuming chaos to reflect on what actually matters, to focus on all through one. My journey lays bare, unabashedly!",
    ],
    price: 3000,
    alt: "A man with closed eyes, water running down his face. Below his chest the drawing stops at bare, gridded paper.",
    width: 861,
    height: 1531,
  },
];

export const getWork = (slug: string) => works.find((w) => w.slug === slug);

export const priceOf = (w: Work) =>
  site.showPrices ? `US$${w.price.toLocaleString("en-US")}` : "Price on request";

export const quote = {
  text: "I needed a way to say what words failed to convey.",
  source: "My Modern Met, January 2026",
  url: "https://mymodernmet.com/stanley-ejike-nwite-hyperrealistic-drawings-interview/",
};

export type Recognition = { when: string; title: string; detail: string; url?: string };

export const recognition: Recognition[] = [
  {
    when: "2026",
    title: "Beautiful Bizarre Art Prize",
    detail: "Finalist, with The Oracle’s Priestess",
  },
  {
    when: "August 2026",
    title: "Bold Journey",
    detail: "Interview: Meet Stanley Nwite",
    url: site.boldJourney,
  },
  {
    when: "January 2026",
    title: "My Modern Met",
    detail: "Interview: Hyperrealistic Pencil Drawings Meditate Upon Black Identity and Heritage",
    url: quote.url,
  },
  {
    when: "Dec 2025 – Apr 2026",
    title: "MEAM Hall",
    detail: "Group exhibition at the European Museum of Modern Art, Barcelona",
  },
  {
    when: "2023",
    title: "American Art Awards",
    detail: "1st place, Charcoal/Graphite – Figure, for Cry of a Merman",
  },
];
