export type WeddingEvent = {
  id: string;
  eyebrow: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  dressCode?: string;
  mapUrl: string;
  icon: string;
  tone: "rose" | "sage" | "gold" | "wine";
};

export type WeddingConfig = {
  couple: {
    bride: string;
    groom: string;
    initials: string;
    hashtag: string;
  };
  parents: {
    bride: string[];
    groom: string[];
  };
  invitation: {
    eyebrow: string;
    intro: string;
    blessing: string[];
    presenceTitle: string;
    presenceCopy: string[];
  };
  date: {
    iso: string;
    display: string;
    short: string;
  };
  hero: {
    image: string;
    imageAlt: string;
  };
  closing: {
    image?: string;
    line: string;
  };
  musicSrc?: string;
  events: WeddingEvent[];
  theme: {
    accent: string;
    accentDeep: string;
    ink: string;
    paper: string;
    blush: string;
    sage: string;
    gold: string;
  };
};

export const wedding: WeddingConfig = {
  couple: {
    bride: "Mira",
    groom: "Arjun",
    initials: "M & A",
    hashtag: "#MiraWedsArjun",
  },
  parents: {
    bride: ["Priya & Rohan Mehta"],
    groom: ["Anita & Vikram Rao"],
  },
  invitation: {
    eyebrow: "Together with their families",
    intro:
      "With joyful hearts, we invite you to witness the beginning of our forever and celebrate the little moments that lead us to this day.",
    blessing: [
      "May the road ahead be lined with laughter,",
      "held close by family, and made golden by love.",
    ],
    presenceTitle: "Your presence is our greatest gift",
    presenceCopy: [
      "We cannot wait to gather the people who have shaped our story.",
      "Come for the ceremonies, stay for the music, and leave with a little more joy than you arrived with.",
    ],
  },
  date: {
    iso: "2027-02-14T16:00:00+05:30",
    display: "14 February 2027",
    short: "14 · 02 · 27",
  },
  hero: {
    image: "/wedding/envelope-opener.png",
    imageAlt: "A burgundy floral wedding envelope sealed with wax",
  },
  closing: {
    line: "A new chapter, written together.",
  },
  // Add a licensed local audio file here to enable the soundtrack control.
  musicSrc: undefined,
  events: [
    {
      id: "welcome",
      eyebrow: "An evening of light",
      title: "Welcome Dinner",
      date: "Friday, 12 February",
      time: "7:00 PM onwards",
      location: "The Garden House · Panaji, Goa",
      description:
        "A relaxed first toast to the weekend, with candlelight, local flavours, and all the people we love in one place.",
      dressCode: "Dress code: festive, comfortable, and ready for a long evening.",
      mapUrl: "https://maps.google.com/?q=Panaji+Goa",
      icon: "✦",
      tone: "gold",
    },
    {
      id: "haldi",
      eyebrow: "Sunshine, laughter & marigolds",
      title: "Haldi Celebration",
      date: "Saturday, 13 February",
      time: "11:00 AM onwards",
      location: "The Courtyard · Dona Paula, Goa",
      description:
        "An easygoing morning of colour, music, flowers, and the kind of laughter that makes time disappear.",
      dressCode: "Dress code: yellow, ivory, or your happiest colour.",
      mapUrl: "https://maps.google.com/?q=Dona+Paula+Goa",
      icon: "❋",
      tone: "rose",
    },
    {
      id: "sangeet",
      eyebrow: "Glitz, groove & a little drama",
      title: "Sangeet Night",
      date: "Saturday, 13 February",
      time: "7:00 PM onwards",
      location: "The Courtyard · Dona Paula, Goa",
      description:
        "Bring your best moves and your loudest cheer. There may be a few surprises, but absolutely no pressure to stay seated.",
      dressCode: "Dress code: jewel tones, sequins, or anything that catches the light.",
      mapUrl: "https://maps.google.com/?q=Dona+Paula+Goa",
      icon: "✺",
      tone: "wine",
    },
    {
      id: "wedding",
      eyebrow: "Vows, blessings & forever",
      title: "Wedding Ceremony",
      date: "Sunday, 14 February",
      time: "Muhurat: 4:00 PM",
      location: "The Riverfront Lawn · Panaji, Goa",
      description:
        "The moment we have been waiting for: surrounded by our families, under an open sky, saying yes to every tomorrow.",
      dressCode: "Dress code: traditional or festive formal.",
      mapUrl: "https://maps.google.com/?q=Panaji+Goa",
      icon: "♡",
      tone: "sage",
    },
  ],
  theme: {
    accent: "#a52f53",
    accentDeep: "#5b1f30",
    ink: "#4b2930",
    paper: "#fff8ee",
    blush: "#f2c5bd",
    sage: "#a9b89b",
    gold: "#c89c56",
  },
};
