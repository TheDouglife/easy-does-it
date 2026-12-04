// Single source of truth for business facts. Change them here and every
// section, the footer and the structured data update together.

export const site = {
  name: 'Easy Does IT',
  parent: 'Easy Does Co.',
  email: 'help@easydoesitfast.com',
  bookingFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfsAC6eZRYhAbHW9UTUclaA-uv7ZICzt0YL2zCj8g0itMRIHA/viewform',
  /** Set to e.g. '(352) 555-0123' when the number is live. While null, Call buttons are hidden. */
  phone: null as string | null,
  /** E.164 form for tel: links, e.g. '+13525550123'. */
  phoneE164: null as string | null,
  ownerName: '[Your name]',
  baseTown: 'Leesburg',
  area: 'The Villages, Florida',
  hoursShort: 'Mon–Fri 8am–5pm, weekends by appointment',
  hoursLong: 'Monday to Friday, 8am to 5pm. Weekends by appointment or for emergencies.',
  payment: 'card, tap to pay or cash',
  /** Add Google Business Profile, Facebook etc. when they exist. */
  sameAs: [] as string[]
};

export type PlanKey = 'home' | 'remote';

export const plans = {
  home: {
    toggleLabel: 'At Your Home',
    title: 'In-Home Help',
    first: 99,
    extra: 59,
    blurb:
      'We come to your home, with no trip charge in The Villages. Then $59 for each additional hour. If a part is needed, we tell you the price first.',
    note: 'First hour is the minimum · $59 each additional hour · no trip charge in The Villages · if a part is needed, we tell you the price first',
    items: ['Computer and laptop repair', 'Wi-Fi and routers', 'Printers and scanners', 'New device setup', 'Smart device installation'],
    cta: 'Book an in-home visit',
    band: 'var(--yellow)',
    icon: 'house' as const
  },
  remote: {
    toggleLabel: 'By Phone & Internet',
    title: 'Phone & Internet Help',
    first: 75,
    extra: 50,
    blurb: 'We connect securely to your computer while you watch. Then $50 for each additional hour. Before we start, we check that it can be fixed safely this way.',
    note: '$50 each additional hour · we connect securely while you watch, after checking it can be fixed safely this way',
    items: ['Software and updates', 'Email and accounts', 'Slow-computer tune-ups', 'Virus and malware cleanup', 'Phone data transfers'],
    cta: 'Book phone & internet help',
    band: 'var(--sky-card)',
    icon: 'laptop' as const
  }
} satisfies Record<PlanKey, unknown>;

export const helpWithLine =
  'We help with computer and laptop repair, virus and malware removal, new computer setup, data transfer, printer setup, Wi-Fi and router problems, smart TV and streaming setup, email and accounts, and phones and tablets, for residents across The Villages, Florida.';

export const benefits = [
  { title: 'We Come to You', text: 'Computer repair and tech help at your desk, kitchen table or lanai.', bg: 'var(--yellow)', icon: 'house' },
  { title: 'Help From Anywhere', text: 'Phone and internet help for problems we can safely fix without a visit.', bg: 'var(--sky-card)', icon: 'laptop' },
  { title: 'Technology Made Simple', text: 'Plain-English explanations, at your pace.', bg: 'var(--coral)', icon: 'star' },
  { title: 'More Time for What Matters', text: 'Back to the course, the court or the square sooner.', bg: 'var(--sage)', icon: 'clock' }
] as const;
