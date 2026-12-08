// Single source of truth for business facts. Change them here and every
// section, the footer and the structured data update together.

export const site = {
  name: 'Easy Does IT',
  parent: 'Easy Does Co.',
  email: 'help@easydoesitfast.com',
  bookingFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfsAC6eZRYhAbHW9UTUclaA-uv7ZICzt0YL2zCj8g0itMRIHA/viewform',
  /** Set to e.g. '(352) 555-0123' when the number is live. While null, Call buttons are hidden. */
  phone: '(352) 322-4315' as string | null,
  /** E.164 form for tel: links, e.g. '+13525550123'. */
  phoneE164: '+13523224315' as string | null,
  ownerName: 'Doug',
  baseTown: 'Leesburg',
  area: 'The Villages, Florida',
  hoursShort: 'Mon–Fri 8am–5pm, weekends by appointment',
  hoursLong: 'Monday to Friday, 8am to 5pm. Weekends by appointment or for emergencies.',
  payment: 'card, tap to pay or cash',
  /** Shown in the "Need help right now?" band. */
  responsePromise: 'We respond the same day.',
  /** Business profiles elsewhere: used in the structured data (sameAs). */
  sameAs: ['https://www.google.com/search?kgmid=/g/11_21_fpft', 'https://www.facebook.com/profile.php?id=61597239123224', 'https://nextdoor.com/page/easy-does-it-st-leesburg-fl/'] as string[],
  nextdoorUrl: 'https://nextdoor.com/page/easy-does-it-st-leesburg-fl/',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61597239123224',
  /** Google Business Profile share link (for "Find us on Google" / review links). */
  googleProfileUrl: 'https://share.google/U3GB3Z6dd24xuBt8c'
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
    /** Longer "what to expect" points, shown on the Services page. */
    promises: [
      'No trip charge anywhere in The Villages',
      'If a part is needed, we tell you the price before ordering it',
      'Someone needs to be home to let us in and show us the problem'
    ],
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
    /** Longer "what to expect" points, shown on the Services page. */
    promises: [
      'Before we start, we check that your problem can be fixed safely this way',
      'You start the session and watch everything we do',
      'You can end the session at any time'
    ],
    cta: 'Book phone & internet help',
    band: 'var(--sky-card)',
    icon: 'laptop' as const
  }
} satisfies Record<PlanKey, unknown>;

export const helpWithLine =
  'We help with computer and laptop repair, virus and malware removal, new computer setup, data transfer, printer setup, Wi-Fi and router problems, smart TV and streaming setup, email and accounts, and phones and tablets, for residents across The Villages, Florida.';

/** The "What we help with" grid on the Services page. Icons are names from Icon.astro. */
export const helpTopics = [
  { label: 'Computer and laptop repair', icon: 'computer' },
  { label: 'Virus and malware removal', icon: 'shield' },
  { label: 'New computer setup', icon: 'box' },
  { label: 'Data transfer', icon: 'transfer' },
  { label: 'Printer setup', icon: 'printer' },
  { label: 'Wi-Fi and router problems', icon: 'wifi' },
  { label: 'Smart TV and streaming setup', icon: 'tv' },
  { label: 'Email and accounts', icon: 'mail' },
  { label: 'Phones and tablets', icon: 'tablet' },
  { label: 'Smart device installation', icon: 'bulb' },
  { label: 'Phone data transfers', icon: 'phones' }
] as const;

/** "Devices I work with" badges. Generic icons and plain names only: no brand logos. */
export const devices = [
  { label: 'Windows PCs', icon: 'computer' },
  { label: 'Macs', icon: 'laptop' },
  { label: 'iPhone and iPad', icon: 'tablet' },
  { label: 'Android phones and tablets', icon: 'phones' },
  { label: 'Smart TVs', icon: 'tv' },
  { label: 'Ring and Nest doorbells and cameras', icon: 'bulb' },
  { label: 'Printers', icon: 'printer' },
  { label: 'Routers and Wi-Fi', icon: 'wifi' }
] as const;

/** Trust badges. Only facts that are true today.
 *  TODO(Doug): add { label: 'Licensed & insured', icon: 'shield' } once it is in place. */
export const trustFacts = [
  { label: '25 years in software', icon: 'computer' },
  { label: `Local to ${site.baseTown}`, icon: 'house' },
  { label: 'No trip charge in The Villages', icon: 'check' },
  { label: 'Plain-English help', icon: 'star' }
] as const;

export const benefits = [
  { title: 'We Come to You', text: 'Computer repair and tech help at your desk, kitchen table or lanai.', bg: 'var(--yellow)', icon: 'house' },
  { title: 'Help From Anywhere', text: 'Phone and internet help for problems we can safely fix without a visit.', bg: 'var(--sky-card)', icon: 'laptop' },
  { title: 'Technology Made Simple', text: 'Plain-English explanations, at your pace.', bg: 'var(--coral)', icon: 'star' },
  { title: 'More Time for What Matters', text: 'Back to the course, the court or the square sooner.', bg: 'var(--sage)', icon: 'clock' }
] as const;
