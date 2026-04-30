// Single source of truth for landing-page copy.
// Edit copy here — never inline strings in components.

export const PLACEHOLDER = {
  calendly: "mailto:ajinkya.kolhe@purnamedha.ai?subject=AItihasika%20%E2%80%94%20intro",
  email: "ajinkya.kolhe@purnamedha.ai",
};

export const nav = {
  brand: "aitihasika",
  connectLabel: "Connect",
  connectAnchor: "#connect",
};

export const hero = {
  kicker: "ऐतिहासिक · AItihasika",
  headlineLine1: "Step into history.",
  headlineLine2a: "Talk to it.",
  headlineLine2b: "Learn from it.",
  subhead:
    "AI mentors and immersive scenes, built for UPSC aspirants. EdTech 3.0 — replacing passive video lectures with adventure-first learning.",
  primaryCta: { label: "Talk to a founder", href: PLACEHOLDER.calendly },
  secondaryCta: { label: "or — read the bet ↓", href: "#why-now" },
};

export const whyNow = {
  sectionLabel: "§2 · Why this, why now",
  heading: "Two market corrections collided. We're built for the gap they left.",
  cards: [
    {
      kicker: "Post-hype AI",
      body:
        "Foundational models commoditize. The next decade rewards applied AI in deep verticals — not generic chatbots.",
    },
    {
      kicker: "Post-hype EdTech",
      body:
        "EdTech 2.0 collapsed because it sold logistics, not learning. The vacuum is wide open for a product built on outcomes.",
    },
  ],
  closer:
    "AItihasika is built for this moment — applied AI, deep vertical, UPSC History first.",
};

export const productGlimpse = {
  sectionLabel: "§3 · What it feels like",
  heading: "A glimpse, not a brochure. UPSC History as a place you walk into.",
  scene: {
    image: "/art/pataliputra-scene.webp",
    alt: "An ancient Indian gate scene rendered in warm sunset light.",
    caption:
      "You are at the gate of Pataliputra. The trader sees your robes and asks what you bring.",
  },
  dialogue: [
    {
      speaker: "Chanakya",
      isAi: true,
      text: "Tell me — why did Ashoka stop where Alexander could not?",
    },
    {
      speaker: "You",
      isAi: false,
      text: "Kalinga changed him.",
    },
    {
      speaker: "Chanakya",
      isAi: true,
      text: "And what changed in Kalinga that did not change in Persia?",
    },
  ],
  dialogueCaption: "AI mentor, fine-tuned on UPSC History.",
};

export const founders = {
  sectionLabel: "§4 · Who's building it",
  heading: "Two founders rebuilding history education for India.",
  list: [
    {
      name: "Ajinkya Kolhe",
      role: "CEO · Product · AI",
      bio: "15 years in industry, 5 of them as an AI/ML trainer at Google Cloud teaching hundreds of thousands of learners. 2× TEDx speaker. Currently preparing for UPSC 2026/27 — the user we're building for.",
    },
    {
      name: "Shreya Bhattacharya",
      role: "Art · Experience",
      bio: "Artist and designer. Builds the visual worlds — Harappa, Pataliputra, Vijayanagara — that turn UPSC chapters into places you can walk into.",
    },
  ],
};

export const connect = {
  sectionLabel: "§5 · Get in touch",
  heading: "If this resonates, we'd love to talk.",
  subhead:
    "Raising ₹5Cr seed. Open to advisors, partners, and coaching-institute conversations.",
  primaryCta: { label: "Book a call", href: PLACEHOLDER.calendly },
  ghostCta: { label: PLACEHOLDER.email, href: `mailto:${PLACEHOLDER.email}` },
  footer: "aitihasika · est. 2026 · made in india",
};
