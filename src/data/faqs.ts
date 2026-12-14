// Shown on the page AND used for the FAQPage structured data, so the two always match.
export const faqs: { q: string; a: string; more?: { href: string; label: string } }[] = [
  {
    q: 'How much does an in-home visit cost?',
    a: '$99 covers the first hour, which is also the minimum. Each additional hour is $59, and there is no trip charge anywhere in The Villages. If a part is needed, we tell you the price before ordering it.',
    more: { href: '/services/#prices', label: 'Compare prices' }
  },
  {
    q: 'How does help over the phone and internet work?',
    a: 'It is $75 for the first hour and $50 for each additional hour. We first check that your problem can be fixed safely this way, then connect securely to your computer while you watch.'
  },
  {
    q: 'Is it safe to let you connect to my computer?',
    a: 'Yes. We never call you out of the blue; you contact us first. You start the session, you watch everything we do, and you can end it at any time. We will never ask for your bank details or passwords.',
    more: { href: '/blog/how-to-spot-a-tech-support-scam/', label: 'How to spot a tech support scam' }
  },
  { q: 'Where do you work?', a: 'We serve residents of The Villages, Florida, in their homes and by phone and internet.',
    more: { href: '/service-area/', label: 'Our service area' }
  },
  { q: 'Do I need to be home?', a: 'Yes. Someone needs to be home to let us in and show us the problem.' },
  {
    q: 'Do you help with iPhones, iPads and smart TVs?',
    a: 'Yes: setup, settings, apps, email, Wi-Fi and streaming. We do not do screen repairs.',
    more: { href: '/services/phones-tablets/', label: 'Phone and tablet help' }
  },
  { q: 'How do I pay?', a: 'By card, tap to pay or cash.' },
  { q: 'What are your hours?', a: 'Monday to Friday, 8am to 5pm. Weekends are available by appointment or for emergencies.' },
  {
    q: 'Are you part of The Villages?',
    a: 'No. Easy Does IT is an independent business and is not affiliated with or sponsored by The Villages.'
  },
  {
    q: 'What can you help with?',
    a: 'Computer and laptop repair, Wi-Fi and router problems, printer setup, email and accounts, new computer and phone setup, data transfer, tune-ups, smart TV and streaming setup, and virus or malware removal.',
    more: { href: '/services/', label: 'All services' }
  }
];
