export const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "Personas", href: "#personas" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#" },
];

export const TESTIMONIALS = [
  {
    quote:
      'The AI asked me the exact question my lead investor asked 10 minutes later. I had practiced the answer three times.',
    author: "Arjun M.",
    role: "Series A Founder",
    stars: 5,
  },
  {
    quote:
      "I've done 200 sales calls. This is the first tool that actually reads my deck and challenges my ROI math.",
    author: "Sarah T.",
    role: "Enterprise AE, Salesforce",
    stars: 5,
  },
  {
    quote:
      "Red Team mode is brutal. My deck had three slides I couldn't defend. I fixed them before the partner meeting.",
    author: "James L.",
    role: "McKinsey Consultant",
    stars: 5,
  },
  {
    quote:
      "I used to freeze when analysts pushed back on my assumptions. After two weeks on Rehearz, I welcome it.",
    author: "Neha R.",
    role: "MBA Student, Wharton",
    stars: 5,
  },
  {
    quote:
      "My confidence score went from 61 to 89 across 8 sessions on the same pitch. I finally closed the round.",
    author: "David K.",
    role: "Seed-stage Founder",
    stars: 5,
  },
  {
    quote:
      "It found that I had no competitive landscape slide. I would have walked into that board meeting without one.",
    author: "Priya S.",
    role: "VP Product",
    stars: 5,
  },
  {
    quote:
      "Rehearz turned my practice sessions from monologues into actual interrogations. My board noticed the difference.",
    author: "Marcus W.",
    role: "CEO, Series B Startup",
    stars: 5,
  },
  {
    quote:
      "I run my entire sales team through Rehearz before QBRs. Close rates are up 18% this quarter.",
    author: "Lisa C.",
    role: "VP Sales, Datadog",
    stars: 5,
  },
];

export const FEATURES = [
  {
    icon: "Target",
    title: "Deck Scrutiny Report",
    description:
      "Before you practice, the AI scans your deck for unsupported claims, logic gaps, and missing slides — by deck type.",
  },
  {
    icon: "Drama",
    title: "Audience Persona Simulator",
    description:
      "Practice against a Skeptical VC, Hostile CFO, or Friendly Client. Each persona has distinct question styles and domain knowledge.",
  },
  {
    icon: "ShieldAlert",
    title: "Red Team Mode",
    description:
      "Maximum adversarial intensity. Every claim challenged. Every weak answer followed up. Used the night before a high-stakes pitch.",
  },
  {
    icon: "LayoutGrid",
    title: "Weakness Heatmap",
    description:
      "A visual grid of your slides colored by confidence score. Immediately see where to invest your remaining prep time.",
  },
  {
    icon: "Zap",
    title: "2-Second Question Latency",
    description:
      "Questions generated and voiced within 2 seconds of your last word. Real interrogation has no pause. Neither does Rehearz.",
  },
  {
    icon: "TrendingUp",
    title: "Per-Deck Progress Tracking",
    description:
      'Not generic "you\'re improving." Specific: "Your Series A pitch confidence score is up 23% across 7 sessions."',
  },
];

export const PRICING_PLANS = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "Try before you commit.",
    features: [
      "3 practice sessions / month",
      "PDF upload (up to 20 slides)",
      "Delivery analysis (WPM, filler words)",
      "Post-session summary",
    ],
    cta: "Get started free",
    ctaVariant: "secondary" as const,
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For founders and AEs who pitch weekly.",
    features: [
      "Unlimited sessions",
      "Google Slides + PPTX sync",
      "All 5 audience personas",
      "Deck Scrutiny Report",
      "Weakness Heatmap",
      "Red Team Mode",
      "Progress tracking across decks",
    ],
    cta: "Start Pro trial",
    ctaVariant: "primary" as const,
    popular: true,
    badge: "Most popular",
    trial: "14-day free trial",
  },
  {
    name: "Team",
    price: "$79",
    period: "/seat/month",
    description: "For sales orgs and consulting teams.",
    features: [
      "Everything in Pro",
      "Team dashboard",
      "Manager session review",
      "Custom personas",
      "Priority support",
      "SSO + SOC 2 compliance",
    ],
    cta: "Talk to sales",
    ctaVariant: "secondary" as const,
    popular: false,
  },
];

export const METRICS = [
  { value: 89, suffix: "%", label: "of users improve confidence score by session 5" },
  { value: 2000, suffix: "+", label: "founders and AEs actively rehearsing" },
  { value: 2, prefix: "< ", suffix: "s", label: "AI question latency. No awkward silences." },
  { value: 4.9, suffix: " / 5", label: "average rating across 1,200 sessions", decimals: 1 },
];

export const PERSONAS = [
  { name: "Skeptical VC", emoji: "🧐", color: "#7C3AED" },
  { name: "Friendly Client", emoji: "😊", color: "#22C55E" },
  { name: "Hostile CFO", emoji: "😤", color: "#EF4444" },
  { name: "Technical Engineer", emoji: "🔧", color: "#3B82F6" },
  { name: "Executive Sponsor", emoji: "👔", color: "#F59E0B" },
];
